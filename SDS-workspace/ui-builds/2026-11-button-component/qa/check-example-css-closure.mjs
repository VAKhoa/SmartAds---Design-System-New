import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderButtonRecipe, createButtonRenderer } from '../../../../SDS-docs/website/src/lib/button-component.js';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium, expect } = require('@playwright/test');
const source = JSON.parse(await readFile(new URL('../../../../SDS-docs/website/src/data/button-source.json', import.meta.url), 'utf8'));
const renderer = createButtonRenderer(source), root = fileURLToPath(new URL('../out/', import.meta.url));
const handoffCSS = await readFile(resolve(root, 'native/button.css'), 'utf8');
const normalize = value => value.replace(/\r\n/g, '\n');
const cssEquivalent = css => normalize(css).replace(/(?<![\w-])-?\d+\.\d+(?:e[+-]?\d+)?/gi, number => String(Number(Number(number).toPrecision(14))));
const recipes = [], requests = [], checks = [], errors = [];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'], viewport: { width: 1440, height: 1000 } });
const page = await context.newPage(); page.on('pageerror', error => errors.push(String(error)));
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname === '/favicon.ico') { response.writeHead(204).end(); return; }
    if (url.pathname === '/recipe') {
      const recipe = recipes[Number(url.searchParams.get('index'))];
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(`<!doctype html><html><head><style>body{margin:0;padding:20px;font:31px/3 serif;background:white}</style><style>${url.searchParams.get('css') === 'handoff' ? handoffCSS : recipe.css}</style></head><body>${recipe.html}</body></html>`); return;
    }
    const file = resolve(root, `.${decodeURIComponent(url.pathname)}`), within = relative(root, file);
    if (within.startsWith(`..${sep}`) || within === '..') throw new Error('Invalid recipe path');
    const bytes = await readFile(file); requests.push({ path: url.pathname, status: 200 });
    response.writeHead(200, { 'Content-Type': { '.svg': 'image/svg+xml', '.ttf': 'font/ttf' }[extname(file)] || 'application/octet-stream' }).end(bytes);
  } catch (error) { requests.push({ path: request.url, status: 404, error: error.message }); response.writeHead(404).end(); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
try {
  await page.goto('http://127.0.0.1:4321/components/button/');
  const viewers = page.locator('.sa-component-examples .sa-code-viewer');
  await expect(viewers).toHaveCount(source.examples.length);
  for (let index = 0; index < source.examples.length; index++) {
    const viewer = viewers.nth(index), expected = renderButtonRecipe(renderer, source.examples[index].items);
    const cssButton = viewer.getByRole('button', { name: 'Sao chép CSS', exact: true });
    await cssButton.focus(); await page.keyboard.press('Enter');
    await expect(viewer.locator('.sa-code-viewer-notice')).toContainText('Copied! CSS');
    const css = normalize(await page.evaluate(() => navigator.clipboard.readText()));
    expect(cssEquivalent(css)).toBe(cssEquivalent(expected.css));
    expect(cssEquivalent(css)).toBe(cssEquivalent(await viewer.frameLocator('iframe').locator('head style').last().textContent()));
    await viewer.getByRole('tab', { name: 'HTML', exact: true }).click();
    await viewer.getByRole('button', { name: 'Sao chép HTML', exact: true }).click();
    await expect(viewer.locator('.sa-code-viewer-notice')).toContainText('Copied! HTML');
    const html = normalize(await page.evaluate(() => navigator.clipboard.readText()));
    expect(html).toBe(expected.html);
    recipes.push({ html, css });
    const classes = [...new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap(match => match[1].split(' ')).filter(name => /^sa-button-(?:n-|mask-)/.test(name)))];
    expect(classes.every(name => css.includes(`.${name}{`))).toBe(true);
    expect(classes.every(name => handoffCSS.includes(`.${name}{`))).toBe(true);
    checks.push({ name: `Example ${index + 1}: keyboard CSS copy, native HTML pair, preview parity and handoff class coverage`, pass: true, classes: classes.length });
  }
  for (const width of [320, 1440]) for (const theme of ['light', 'dark']) {
    await page.setViewportSize({ width, height: 1000 });
    if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByRole('button', { name: theme === 'dark' ? 'Chuyển giao diện tối' : 'Chuyển giao diện sáng', exact: true }).click();
    for (let index = 0; index < source.examples.length; index++) {
      const button = viewers.nth(index).getByRole('button', { name: 'Sao chép CSS', exact: true });
      await button.scrollIntoViewIfNeeded();
      const box = await button.boundingBox(); expect(box.x).toBeGreaterThanOrEqual(0); expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 320 && theme === 'light') await page.screenshot({ path: fileURLToPath(new URL('./browser/example-html-320-light-final.png', import.meta.url)) });
    checks.push({ name: `${width}px/${theme}: both new CSS actions remain reachable without overflow`, pass: true });
  }
  const standalone = await context.newPage(); standalone.on('pageerror', error => errors.push(String(error)));
  const standaloneBaselines = [];
  for (let index = 0; index < recipes.length; index++) for (const cssMode of ['copied', 'handoff']) {
    await standalone.goto(`http://127.0.0.1:${server.address().port}/recipe?index=${index}&css=${cssMode}`);
    await standalone.evaluate(async () => { await document.fonts.ready; });
    const actual = await standalone.evaluate(() => ({ buttons: [...document.querySelectorAll('button.sa-button')].map(button => ({ name: button.getAttribute('aria-label'), width: button.getBoundingClientRect().width, height: button.getBoundingClientRect().height })), fontLoaded: [...document.fonts].some(face => face.family.replaceAll('"', '') === 'Public Sans' && face.weight === '600' && face.status === 'loaded'), sourceClassCount: document.querySelectorAll('.sa-button-node').length, nodeAppearance: [...document.querySelectorAll('.sa-button-node')].map(node => { const rect = node.getBoundingClientRect(), style = getComputedStyle(node); return { width: rect.width, height: rect.height, background: style.backgroundColor, color: style.color, border: style.border, font: style.font, mask: style.maskImage }; }) }));
    if (source.examples[index].items.some(item => Boolean(item.label))) expect(actual.fontLoaded).toBe(true);
    expect(actual.buttons.every(button => button.width > 0 && button.height > 0)).toBe(true);
    if (cssMode === 'copied') standaloneBaselines[index] = actual;
    else expect(actual).toEqual(standaloneBaselines[index]);
    const first = standalone.locator('button.sa-button').first();
    await first.evaluate(button => { window.qaClicks = 0; button.addEventListener('click', () => window.qaClicks++); });
    await first.focus(); await standalone.keyboard.press('Enter'); await standalone.keyboard.press('Space');
    expect(await first.evaluate(() => window.qaClicks)).toBe(2);
    checks.push({ name: `Recipe ${index + 1}/${cssMode} CSS runs outside docs with real font/assets and native keyboard activation`, pass: true, actual });
  }
  expect(requests.every(row => row.status === 200)).toBe(true);
} catch (error) { checks.push({ name: 'Example CSS closure assertion', pass: false, error: error.message }); }
finally {
  await browser.close(); await new Promise(done => server.close(done));
  const result = { checkedAt: new Date().toISOString(), verdict: checks.every(row => row.pass) && !errors.length ? 'PASS' : 'FAIL', checks, requests, errors, scope: 'Targeted closure of example CSS copy and standalone dependency coverage; previous complete native/UI checks retained' };
  await writeFile(new URL('./example-css-closure.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ verdict: result.verdict, checks: checks.map(({name, pass, error, actual}) => ({name, pass, error, buttons: actual?.buttons, fontLoaded: actual?.fontLoaded})), errors, failedRequests: requests.filter(row => row.status !== 200) }, null, 2));
}
