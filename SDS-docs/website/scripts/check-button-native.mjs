// Real-source standalone smoke. This never activates the documentation route or
// grants an asset proof. Unapproved asset groups are reported as partial scope.
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve, relative, isAbsolute, sep, extname } from 'node:path';
import { chromium } from '@playwright/test';
import { createButtonRenderer } from '../src/lib/button-component.js';

const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/check-button-native.mjs <reviewed partial or complete source.json>');
const sourcePath = resolve(input);
const sourceBytes = readFileSync(sourcePath);
const source = JSON.parse(sourceBytes);
const targetFlag = process.argv.indexOf('--target-assets');
const targetAssets = targetFlag >= 0 ? process.argv[targetFlag + 1].split(',') : null;
const nodeOwners = new Map();
for (const family of source.families) {
  const data = family.data || family;
  const rootIds = new Map(data.variants.map(item => Array.isArray(item) ? [item[2], item[0]] : [item.rootNodeIndex, item.id]));
  const owners = [];
  data.nodes.forEach((node, index) => { owners[index] = node[1] >= 0 ? owners[node[1]] : rootIds.get(index); nodeOwners.set(node[0], owners[index]); });
}
const outputDirectory = resolve(targetAssets ? 'test-results/button-native-final' : 'test-results/button-native');
mkdirSync(outputDirectory, { recursive: true });
const renderer = createButtonRenderer(source);
const sourceById = new Map(source.variants.map(variant => [variant.id, variant]));
const checked = new Set();
const eligible = [];
const requiredFilePaths = new Set();
const pending = [];
const unexpected = [];
for (const variant of source.variants) {
  if (checked.has(variant.id)) continue;
  const peers = renderer.statePeers(variant.id);
  peers.forEach(peer => checked.add(peer.id));
  try {
    const result = renderer.render(variant.id);
    [...result.assets, ...result.fonts].forEach(file => requiredFilePaths.add(file.publicPath));
    eligible.push(variant);
  }
  catch (error) {
    const item = { id: variant.id, error: error.message, variants: peers.length };
    if (/^(Exact asset slot missing|Incomplete exact asset slot|Unapproved exact asset drawing group|Unapproved asset mask group|Missing asset drawing boundary proof):/.test(error.message)) pending.push(item);
    else unexpected.push(item);
  }
}
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const report = {
  executedAtUTC: new Date().toISOString(),
  sourceSha256: hash(sourceBytes), sourceDate: source.sourceDate,
  rendererSha256: hash(readFileSync(new URL('../src/lib/button-component.js', import.meta.url))),
  scope: pending.length ? 'partial real-source standalone smoke; no production route activation' : 'complete-source standalone smoke',
  groups: eligible.length + pending.length + unexpected.length,
  eligibleGroups: eligible.length, eligibleVariants: eligible.reduce((sum, variant) => sum + renderer.statePeers(variant.id).length, 0),
  pending, unexpected, cases: [], requests: [], errors: [],
};
const reportPath = resolve(outputDirectory, 'report.json');
function save() { writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n'); }
save();
if (unexpected.length) throw new Error(`Unexpected native compilation errors: ${unexpected[0].error}; see ${reportPath}`);
const native = eligible.filter(variant => variant.props.State);
if (!native.length) throw new Error('No complete native state group is eligible for browser smoke');
console.log(`Native source compilation: ${eligible.length}/${report.groups} groups eligible, ${pending.length} asset groups pending, ${unexpected.length} unexpected errors.`);

const files = new Map();
for (const file of [...(source.assets || []), ...(source.fonts || [])]) {
  if (!requiredFilePaths.has(file.publicPath)) continue;
  if (!file.file || !file.publicPath || !file.sha256) continue;
  const absolute = resolve(dirname(sourcePath), file.file);
  const within = relative(dirname(sourcePath), absolute);
  if (within === '..' || within.startsWith(`..${sep}`) || isAbsolute(within)) throw new Error('Standalone dependency escapes source directory');
  const bytes = readFileSync(absolute);
  if (hash(bytes) !== file.sha256) throw new Error(`Standalone dependency hash differs: ${file.publicPath}`);
  files.set(file.publicPath, bytes);
}
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const server = createServer((request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname === '/favicon.ico') { response.writeHead(204).end(); return; }
    if (url.pathname === '/') {
      const variant = sourceById.get(url.searchParams.get('id') || native[0].id);
      if (!variant) throw new Error('Unknown real variant');
      const instanceValues = url.searchParams.has('boolean') ? { [url.searchParams.get('boolean')]: false } : {};
      const compiled = renderer.render(variant.id, { staticState: url.searchParams.get('static') === 'true', instanceValues });
      const peers = renderer.statePeers(variant.id);
      const disabled = peers.find(peer => peer.props.State === 'Disable');
      const many = url.searchParams.get('many') === 'true';
      const second = many && disabled ? renderer.render(disabled.id) : null;
      const css = compiled.css + (second ? '\n' + second.css : '');
      const body = many ? `${compiled.html}${second?.html || ''}${compiled.html}` : compiled.html;
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Native source fixture</title><style>body{margin:0;padding:32px;background:white;color:black}.fixture{display:flex;gap:24px;align-items:center;padding:16px;min-height:80px}</style><style>${css}</style></head><body><p>${escape(variant.name)}</p><div class="fixture">${body}</div></body></html>`);
      return;
    }
    const bytes = files.get(url.pathname);
    report.requests.push({ path: url.pathname, status: bytes ? 200 : 404 });
    const type = { '.svg': 'image/svg+xml', '.png': 'image/png', '.ttf': 'font/ttf', '.woff2': 'font/woff2' }[extname(url.pathname)] || 'application/octet-stream';
    response.writeHead(bytes ? 200 : 404, { 'Content-Type': type });
    response.end(bytes || 'Dependency not declared in source');
  } catch (error) { report.errors.push(error.message); response.writeHead(500).end(error.message); }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('requestfailed', request => report.errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  const samples = [];
  const seen = new Set();
  const targetVariantIds = new Set(targetAssets ? source.assetSlots.filter(slot => targetAssets.includes(slot.assetId)).map(slot => nodeOwners.get(slot.nodeId)) : []);
  const pool = targetAssets ? native.filter(variant => renderer.statePeers(variant.id).some(peer => targetVariantIds.has(peer.id))) : [...native];
  const axes = variant => [variant.set && `set:${variant.set}`, ...['Size', 'Icon Position', 'Type'].map(field => variant.props[field] && `${field}:${variant.props[field]}`)].filter(Boolean);
  while (pool.length && samples.length < (targetAssets ? Infinity : 12)) {
    let chosen = 0, score = -1;
    for (let index = 0; index < pool.length; index++) {
      const next = axes(pool[index]).filter(value => !seen.has(value)).length;
      if (next > score) { chosen = index; score = next; }
    }
    const [variant] = pool.splice(chosen, 1);
    axes(variant).forEach(value => seen.add(value)); samples.push(variant);
  }
  for (const helper of eligible.filter(variant => !variant.props.State)) if (!samples.includes(helper)) samples.push(helper);
  for (const variant of samples) {
    const peers = variant.props.State ? renderer.statePeers(variant.id) : [variant];
    for (const peer of peers) {
      const url = new URL('/', origin); url.searchParams.set('id', peer.id); url.searchParams.set('static', 'true');
      await page.goto(url.href); await page.evaluate(() => document.fonts.ready); await page.waitForLoadState('networkidle');
      const sample = page.locator(peer.props.State ? '.sa-button-content > [data-sa-node]' : '.sa-button-art > [data-sa-node]').first();
      const geometry = await sample.boundingBox();
      if (!geometry) throw new Error(`Missing visible source root: ${peer.id}`);
      const delta = [Math.abs(geometry.width - peer.width), Math.abs(geometry.height - peer.height)];
      const fontsReady = await page.evaluate(() => document.fonts.check('600 16px "Public Sans"'));
      report.cases.push({ id: peer.id, kind: 'static source geometry', expected: [peer.width, peer.height], actual: [geometry.width, geometry.height], delta, fontsReady });
      if (delta.some(value => value > 0.1) || !fontsReady) throw new Error(`Native source footprint/font mismatch: ${peer.id} ${JSON.stringify(delta)}`);
    }
  }
  const chosen = native.find(variant => renderer.booleanProperties(variant.id).some(property => property.supported && property.value)) || native[0];
  const url = new URL('/', origin); url.searchParams.set('id', chosen.id); url.searchParams.set('many', 'true');
  await page.goto(url.href); await page.evaluate(() => document.fonts.ready);
  const buttons = page.locator('.sa-button');
  if (await buttons.count() !== 3 || !await buttons.nth(1).isDisabled()) throw new Error('Native multi-instance/disabled fixture differs');
  await buttons.first().focus(); await page.keyboard.press('Tab');
  if (!await buttons.nth(2).evaluate(element => element === document.activeElement)) throw new Error('Tab did not skip native disabled instance');
  await page.evaluate(() => { window.nativeClicks = 0; document.querySelector('.sa-button').addEventListener('click', () => window.nativeClicks++); });
  await buttons.first().focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Space');
  if (await page.evaluate(() => window.nativeClicks) !== 2) throw new Error('Native Enter/Space click behavior differs');
  report.cases.push({ id: chosen.id, kind: 'multiple instances, disabled Tab skip, Enter/Space', passed: true });
  const property = renderer.booleanProperties(chosen.id).find(item => item.supported && item.value);
  if (property) {
    url.searchParams.delete('many'); url.searchParams.set('boolean', property.name);
    await page.goto(url.href); await page.evaluate(() => document.fonts.ready);
    for (const id of property.nodeIds) if (await page.locator(`[data-sa-node="${id}"]`).count()) throw new Error(`Boolean-bound node remained: ${id}`);
    report.cases.push({ id: chosen.id, kind: 'real Boolean binding removed only mapped nodes', property: property.name, passed: true });
  }
  await page.screenshot({ path: resolve(outputDirectory, 'standalone.png'), fullPage: true });
  if (report.requests.some(request => request.status !== 200) || report.errors.length) throw new Error('Standalone native font/asset/page errors occurred');
  report.status = 'passed'; save();
  console.log(`Native standalone ${report.scope}: ${report.eligibleGroups}/${report.groups} groups eligible; ${report.cases.length} checks passed. ${reportPath}`);
} catch (error) { report.status = 'failed'; report.errors.push(error.message); save(); throw error; }
finally { if (browser) await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
