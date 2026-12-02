// Independent computed geometry/font audit against raw Figma values, outside docs.
import { createServer } from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createButtonRenderer } from '../../../../SDS-docs/website/src/lib/button-component.js';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const outRoot = fileURLToPath(new URL('../out/', import.meta.url));
const sourceBytes = await readFile(resolve(outRoot, 'button-source.json')), source = JSON.parse(sourceBytes);
const renderer = createButtonRenderer(source), expected = {}, variants = source.variants;
for (const family of source.families) {
 const owners = [];
 for (let index = 0; index < family.nodes.length; index++) {
  const row = family.nodes[index]; owners[index] = row[1] < 0 ? row[0] : owners[row[1]];
  const pairs = family.styles[row[4]], style = Object.fromEntries(pairs.reduce((result, field, index) => { if (!(index % 2)) result.push([family.fields[field], family.values[pairs[index + 1]]]); return result; }, []));
  expected[row[0]] = { owner: owners[index], parent: row[1] < 0 ? null : family.nodes[row[1]][0], type: family.values[row[2]], style: Object.fromEntries(['width', 'height', 'x', 'y', 'fontName', 'fontWeight', 'fontSize', 'characters', 'opacity'].map(field => [field, style[field]])), fill: style.fills?.find(fill => fill.visible !== false) };
 }
}
const batches = Array.from({ length: Math.ceil(variants.length / 60) }, (_, index) => variants.slice(index * 60, (index + 1) * 60));
const requestFailures = [], errors = [], summaries = [], mismatches = [];
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname === '/favicon.ico') { response.writeHead(204).end(); return; }
    if (url.pathname === '/batch') {
      const rows = batches[Number(url.searchParams.get('index'))], compiled = renderer.render(rows.map(row => row.id), { staticState: true });
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:white;font:31px/3 serif}main{display:flex;flex-wrap:wrap;align-items:start;gap:20px}</style><style>${compiled.css}</style></head><body><main>${compiled.html}</main></body></html>`);
      return;
    }
    const path = resolve(outRoot, `.${decodeURIComponent(url.pathname)}`, url.pathname.endsWith('/') ? 'index.html' : '');
    const within = relative(outRoot, path);
    if (within === '..' || within.startsWith(`..${sep}`) || within.startsWith(sep)) throw new Error('Invalid fixture path');
    const bytes = await readFile(path);
    response.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.js': 'text/javascript' }[extname(path)] || 'application/octet-stream' }).end(bytes);
  } catch (error) { requestFailures.push({ path: request.url, error: error.message }); response.writeHead(404).end('Missing declared standalone dependency'); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(`${origin}/native/`);
  await page.evaluate(async () => { await document.fonts.ready; });
  const handoff = await page.evaluate(() => ({ buttons: document.querySelectorAll('button.sa-button').length, artifacts: document.querySelectorAll('.sa-button-art').length, fontFaces: [...document.fonts].map(face => ({ family: face.family, weight: face.weight, status: face.status })), overflow: document.documentElement.scrollWidth > innerWidth }));
  for (let index = 0; index < batches.length; index++) {
    await page.goto(`${origin}/batch?index=${index}`);
    await page.evaluate(async () => { await document.fonts.ready; });
    const result = await page.evaluate(({ rows, expected }) => {
      const failures = [], counts = { roots: 0, nodes: 0, text: 0, paints: 0 }, max = { width: 0, height: 0, x: 0, y: 0 };
      const computedRGBA = value => {
        const channels = value.match(/[+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?/gi)?.map(Number);
        if (!channels || channels.length < 3) throw new Error(`Unsupported computed color ${value}`);
        return [...channels.slice(0, 3).map(channel => Math.round(channel * (value.startsWith('color(srgb') ? 255 : 1))), Math.round((channels[3] ?? 1) * 255)];
      };
      const compare = (id, property, actual, source) => { const difference = Math.abs(actual - source); max[property] = Math.max(max[property], difference); if (difference > 1) failures.push({ id, property, actual, source, difference }); };
      for (const row of rows) {
        const button = document.querySelector(`[data-sa-variant="${row.id}"]`), helper = document.querySelector(`.sa-button-art[data-sa-source="${row.id}"]`);
        const scene = button?.querySelector(`.sa-button-frame[data-sa-source="${row.id}"]`) || helper;
        if (!scene || !scene.getBoundingClientRect().width) { failures.push({ id: row.id, issue: 'missing visible actual source scene' }); continue; }
        const root = scene.querySelector(`[data-sa-node="${row.id}"]`), rootBox = root.getBoundingClientRect();
        counts.roots++; compare(row.id, 'width', rootBox.width, row.width); compare(row.id, 'height', rootBox.height, row.height);
        for (const node of scene.querySelectorAll('[data-sa-node]')) {
          const id = node.dataset.saNode, source = expected[id];
          if (!source) { failures.push({ id, issue: 'invented node' }); continue; }
          const box = node.getBoundingClientRect(), css = getComputedStyle(node), s = source.style;
          counts.nodes++;
          compare(id, 'width', box.width, s.width); compare(id, 'height', box.height, s.height);
          if (source.parent) {
            const parent = scene.querySelector(`[data-sa-node="${source.parent}"]`);
            if (parent) { const parentBox = parent.getBoundingClientRect(); compare(id, 'x', box.left - parentBox.left, s.x); compare(id, 'y', box.top - parentBox.top, s.y); }
          }
          if (source.type === 'TEXT') {
            counts.text++;
            if (!css.fontFamily.startsWith('"Public Sans"') && !css.fontFamily.startsWith('Public Sans')) failures.push({ id, property: 'font-family', actual: css.fontFamily, source: s.fontName.family });
            if (Number(css.fontWeight) !== s.fontWeight || Number.parseFloat(css.fontSize) !== s.fontSize) failures.push({ id, property: 'font-weight/size', actual: [css.fontWeight, css.fontSize], source: [s.fontWeight, s.fontSize] });
            if (node.textContent !== s.characters) failures.push({ id, property: 'source text', actual: node.textContent, source: s.characters });
          }
          if (source.fill?.type === 'SOLID') {
            counts.paints++;
            const actual = computedRGBA(source.type === 'TEXT' ? css.color : css.backgroundColor), paint = source.fill;
            const rgba = [paint.color.r, paint.color.g, paint.color.b, (paint.opacity ?? 1) * (paint.color.a ?? 1)].map(value => Math.round(value * 255));
            if (actual.some((value, channel) => value !== rgba[channel])) failures.push({ id, property: 'source paint', actual, source: rgba });
          }
        }
      }
      return { counts, max, failures, fontFaces: [...document.fonts].map(face => ({ family: face.family, weight: face.weight, status: face.status })) };
    }, { rows: batches[index], expected: Object.fromEntries(Object.entries(expected).filter(([, node]) => batches[index].some(row => row.id === node.owner))) });
    summaries.push({ batch: index, ...result, failures: undefined }); mismatches.push(...result.failures);
    if (!(index % 10) || index === batches.length - 1) console.log(JSON.stringify({ batch: index + 1, totalBatches: batches.length, roots: result.counts.roots, failures: result.failures.length }));
  }
  const result = { checkedAt: new Date().toISOString(), sourceSha256: createHash('sha256').update(sourceBytes).digest('hex'), rendererSha256: createHash('sha256').update(await readFile(new URL('../../../../SDS-docs/website/src/lib/button-component.js', import.meta.url))).digest('hex'), scope: 'All static source scenes and delivered standalone dependencies outside docs; native dynamic states/Boolean/keyboard and docs UI are separate gates', handoff, counts: summaries.reduce((sum, row) => ({ roots: sum.roots + row.counts.roots, nodes: sum.nodes + row.counts.nodes, text: sum.text + row.counts.text, paints: sum.paints + row.counts.paints }), { roots: 0, nodes: 0, text: 0, paints: 0 }), mismatches, requestFailures, errors, batches: summaries };
  result.verdict = result.counts.roots === 3045 && !mismatches.length && !requestFailures.length && !errors.length && handoff.fontFaces.some(face => face.family.replaceAll('"', '') === 'Public Sans' && face.weight === '600' && face.status === 'loaded') ? 'PASS' : 'FAIL';
  await writeFile(new URL('./native-all-computed.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ verdict: result.verdict, counts: result.counts, mismatches: mismatches.length, sample: mismatches.slice(0, 12), requestFailures, errors }, null, 2));
} finally { await browser?.close(); await new Promise(done => server.close(done)); }
