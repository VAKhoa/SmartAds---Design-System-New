// Isolated asset fixture. No product route, renderer or production guard is used.
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const plan = await read('../source/asset-plan.json'), slots = await read('../source/asset-slots-proof.json'), files = await read('../source/asset-downloads.json');
const contribution = await read('./paint-contribution-check.json');
const contributingColors = new Map(contribution.cases.filter(row => row.pass).map(row => [row.sourceNodeId, row.contributingColors]));
const nodeMap = new Map();
for (const family of ['main', 'state']) {
  const data = await read(`../source/decoded/${family}.json`), children = data.nodes.map(() => []);
  data.nodes.forEach((row, index) => { if (row[1] >= 0) children[row[1]].push(index); });
  const style = index => Object.fromEntries(data.styles[data.nodes[index][4]].reduce((pairs, value, i, array) => { if (!(i % 2)) pairs.push([data.fields[value], data.values[array[i + 1]]]); return pairs; }, []));
  data.nodes.forEach((row, index) => nodeMap.set(row[0], { id: row[0], style: style(index), children: children[index].map(index => data.nodes[index][0]), parent: row[1] < 0 ? null : data.nodes[row[1]][0] }));
}
function imageMapping(file) {
  if (file.imageNodeId === file.sourceNodeId) return { pass: ['exact-root-asset', 'exact-instance-glyph-export'].includes(file.mappingProof?.kind), chain: [] };
  const chain = [];
  const wrapperOwner = file.mappingProof?.kind === 'same-size-glyph-with-native-wrapper-paint' && file.mappingProof.wholeNodeEquivalent === false && file.mappingProof.wrapperPaintOwner === file.sourceNodeId ? file.sourceNodeId : null;
  let child = nodeMap.get(file.imageNodeId);
  while (child && child.id !== file.sourceNodeId) {
    const parent = nodeMap.get(child.parent);
    if (!parent) return { pass: false, issue: 'missing parent' };
    const s = parent.style, c = child.style;
    const visiblePaint = ['fills', 'strokes'].some(role => s[role]?.some(paint => paint.visible !== false && (paint.opacity ?? 1) > 0));
    if (parent.children.length !== 1 || parent.children[0] !== child.id || (visiblePaint && parent.id !== wrapperOwner) || s.effects?.some(effect => effect.visible !== false) || s.isMask || s.clipsContent || s.visible === false || (s.opacity ?? 1) !== 1 || (s.rotation ?? 0) !== 0 || s.width !== c.width || s.height !== c.height || c.x !== 0 || c.y !== 0 || JSON.stringify(c.relativeTransform) !== '[[1,0,0],[0,1,0]]') return { pass: false, issue: 'nontransparent or nonzero-offset ancestor', node: parent.id };
    chain.push(child.id); child = parent;
  }
  return { pass: child?.id === file.sourceNodeId && (file.mappingProof?.kind === 'same-size-zero-offset-sole-transparent-chain' || wrapperOwner) && JSON.stringify(chain.reverse()) === JSON.stringify(file.mappingProof.chain.map(row => row.nodeId)), chain, wrapperPaintOwner: wrapperOwner, wholeNodeEquivalent: !wrapperOwner, nativeObligation: wrapperOwner ? 'Render native wrapper paints separately and replace only imageNodeId; never skip the whole sourceNodeId.' : null };
}
const requested = process.argv.slice(2);
const evidenceDirectory = new URL('./asset-browser/', import.meta.url);
await mkdir(evidenceDirectory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 160, height: 100 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', error => errors.push(String(error)));
const results = [];
for (const file of files.filter(row => !requested.length || requested.includes(row.groupId))) {
  const group = plan.groups.find(row => row.id === file.groupId);
  if (!group) throw new Error(`Unknown asset group ${file.groupId}`);
  const bytes = await readFile(new URL(`../out/${file.file}`, import.meta.url));
  const svg = bytes.toString('utf8'), sha256 = createHash('sha256').update(bytes).digest('hex'), format = file.format === 'png' ? 'png' : 'svg';
  const attributes = format === 'svg' ? Object.fromEntries([...svg.match(/<svg\b[^>]*>/)?.[0].matchAll(/([\w:-]+)="([^"]*)"/g) || []].map(row => [row[1], row[2]])) : {};
  const width = format === 'png' ? bytes.readUInt32BE(16) : Number(attributes.width), height = format === 'png' ? bytes.readUInt32BE(20) : Number(attributes.height), viewBox = attributes.viewBox?.trim().split(/[ ,]+/).map(Number);
  const colors = [...new Set(group.slotIds.flatMap(id => contributingColors.get(id) || slots.find(row => row.nodeId === id)?.paintColors || []).map(color => JSON.stringify(color)))].map(JSON.parse);
  const checks = [];
  const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
  check('original bytes/hash/nonempty', bytes.length > 0 && sha256 === file.sha256 && bytes.length === file.sizeBytes, { sha256, bytes: bytes.length });
  check('proved group member and intrinsic geometry', group.slotIds.includes(file.sourceNodeId) && width === file.width && height === file.height && width === group.width && height === group.height && (format === 'png' ? bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' && group.mode === 'exact-image' : attributes.viewBox === file.viewBox && viewBox?.length === 4 && viewBox.every(Number.isFinite)), { format, width, height, viewBox: attributes.viewBox || null, sourceNodeId: file.sourceNodeId, canonicalRepresentativeId: group.representativeId });
  const mapping = imageMapping(file);
  check('exact image coverage and independently proved ancestor responsibility', mapping.pass, mapping);
  check('no remote SVG dependency', format === 'png' || !/(?:href|url)\s*(?:=|\()\s*["']?(?:https?:|\/\/)/i.test(svg) && !/<(?:script|foreignObject)\b/i.test(svg));
  const uri = `data:image/${format === 'png' ? 'png' : 'svg+xml'};base64,${bytes.toString('base64')}`;
  await page.setContent(`<style>html,body{margin:0;background:transparent}#original,#mask{position:absolute;left:20px;top:20px;width:${width}px;height:${height}px;display:block}#mask{left:80px;mask-image:url("${uri}");mask-mode:alpha;mask-repeat:no-repeat;mask-size:100% 100%;mask-position:0 0}</style><img id="original" src="${uri}" width="${width}" height="${height}"><div id="mask"></div>`);
  await page.locator('#original').evaluate(image => image.decode());
  const originalPNG = await page.locator('#original').screenshot({ omitBackground: true, animations: 'disabled' });
  async function pixels(png) { return page.evaluate(async base64 => {
    const image = new Image(); image.src = `data:image/png;base64,${base64}`; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
    const ctx = canvas.getContext('2d'); ctx.drawImage(image, 0, 0);
    return { width: canvas.width, height: canvas.height, pixels: [...ctx.getImageData(0, 0, canvas.width, canvas.height).data] };
  }, png.toString('base64')); }
  const original = await pixels(originalPNG);
  check('original renders nonempty at source dimensions', original.width === width && original.height === height && original.pixels.some((value, index) => index % 4 === 3 && value > 0));
  const colorTests = [];
  if (group.mode === 'mask-candidate') {
    const representative = slots.find(row => row.nodeId === file.sourceNodeId);
    const baseColor = (contributingColors.get(file.sourceNodeId) || representative.paintColors)[0];
    const baseRGB = baseColor && [baseColor.r, baseColor.g, baseColor.b].map(value => Math.round(value * 255));
    let basePaintDifference = 0, baseInteriorPixels = 0;
    for (let i = 0; i < original.pixels.length; i += 4) if (original.pixels[i + 3] >= 250) {
      baseInteriorPixels++;
      for (let c = 0; c < 3; c++) basePaintDifference = Math.max(basePaintDifference, Math.abs(original.pixels[i + c] - baseRGB[c]));
    }
    check('original representative paint matches source RGB', baseInteriorPixels > 0 && basePaintDifference <= 1, { sourceRGB: baseRGB, basePaintDifference, baseInteriorPixels });
    for (const color of colors) {
      const rgb = [color.r, color.g, color.b].map(value => Math.round(value * 255));
      const cssColor = `rgba(${rgb.join(',')},${color.a ?? 1})`;
      await page.locator('#mask').evaluate((node, color) => { node.style.backgroundColor = color; }, cssColor);
      const maskPNG = await page.locator('#mask').screenshot({ omitBackground: true, animations: 'disabled' });
      const mask = await pixels(maskPNG);
      let alphaDifference = 0, paintDifference = 0, interiorPixels = 0;
      for (let i = 0; i < mask.pixels.length; i += 4) {
        alphaDifference = Math.max(alphaDifference, Math.abs(mask.pixels[i + 3] - original.pixels[i + 3]));
        if (mask.pixels[i + 3] >= 250) {
          interiorPixels++;
          for (let c = 0; c < 3; c++) paintDifference = Math.max(paintDifference, Math.abs(mask.pixels[i + c] - rgb[c]));
        }
      }
      colorTests.push({ sourceColor: color, cssColor, alphaMaxDifference: alphaDifference, paintMaxDifference: paintDifference, interiorPixels, pass: mask.width === width && mask.height === height && alphaDifference <= 1 && paintDifference <= 1 && interiorPixels > 0 });
    }
    check('mask preserves original alpha/geometry and every source RGB', colorTests.length > 0 && colorTests.every(row => row.pass), colorTests);
  } else {
    const palette = colors.map(color => [color.r, color.g, color.b].map(value => Math.round(value * 255)));
    const present = palette.map(rgb => original.pixels.some((value, index, all) => index % 4 === 0 && all[index + 3] >= 250 && rgb.every((channel, c) => Math.abs(channel - all[index + c]) <= 1)));
    check('original preserves contributing source palette', palette.length >= 1 && present.every(Boolean), { palette, present, noncontributingRawPaintsRetained: contributingColors.has(file.sourceNodeId) });
    const corners = [0, width - 1, (height - 1) * width, width * height - 1].map(index => original.pixels[index * 4 + 3]);
    check('exact icon export retains transparent exterior', corners.every(alpha => alpha === 0) && original.pixels.some((value, index) => index % 4 === 3 && value > 0 && value < 255), { cornerAlphas: corners, minimumAlpha: Math.min(...original.pixels.filter((value, index) => index % 4 === 3)), maximumAlpha: Math.max(...original.pixels.filter((value, index) => index % 4 === 3)) });
  }
  await page.screenshot({ path: fileURLToPath(new URL(`${group.id}.png`, evidenceDirectory)), omitBackground: true });
  results.push({ groupId: group.id, status: checks.every(row => row.pass) ? 'passed' : 'failed', browserVerified: checks.every(row => row.pass), sourceProofId: group.signature, sourceProof: 'source/asset-plan.json + qa/asset-plan-check.json', sourceNodeId: file.sourceNodeId, imageNodeId: file.imageNodeId, mappingProof: file.mappingProof, nativeObligation: mapping.nativeObligation || null, format, assetSha256: sha256, ...(format === 'svg' ? { svgSha256: sha256 } : { pngSha256: sha256 }), width, height, viewBox: attributes.viewBox || null, mode: group.mode, slotIds: group.slotIds, testedSourceColors: colors, checks });
  console.log(JSON.stringify({ groupId: group.id, status: results.at(-1).status, colorCases: colorTests.length }));
}
await browser.close();
let previous = [];
try { previous = (await read('./asset-browser-certificates.json')).groups || []; } catch {}
const replaced = new Set(results.map(row => row.groupId));
const groups = [...previous.filter(row => !replaced.has(row.groupId)), ...results].sort((a, b) => Number(a.groupId.split('-')[1]) - Number(b.groupId.split('-')[1]));
const result = { checkedAt: new Date().toISOString(), sourceDate: '2026-11-27', scope: 'Isolated browser original-SVG versus mask proof only. Native Boolean/stroke/font/callsite and Button UI gates remain separate.', browser: 'Chrome headless, DPR 1', totalExpectedGroups: plan.groups.length, verifiedGroups: groups.filter(row => row.status === 'passed').length, complete: groups.length === plan.groups.length && groups.every(row => row.status === 'passed') && !errors.length, groups, errors };
await writeFile(new URL('./asset-browser-certificates.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ processed: results.length, verifiedGroups: result.verifiedGroups, complete: result.complete, failures: results.filter(row => row.status !== 'passed').map(row => row.groupId), errors }));
