// Independent read-only browser collector. Run only after maker BUILD READY.
import { createRequire } from 'node:module';
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const output = new URL('./browser/', import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage();
const errors = [], requests = [], measurements = [];
page.on('pageerror', error => errors.push(String(error)));
page.on('requestfailed', request => requests.push({ url: request.url(), failure: request.failure() }));
const base = process.argv[2] || process.env.BUTTON_QA_URL || 'http://127.0.0.1:4322/components/button/';
for (const width of [320, 390, 768, 1440, 1920]) for (const theme of ['light', 'dark']) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto(base);
  if (await page.locator('html').getAttribute('data-theme') !== theme) {
    await page.getByRole('button', { name: theme === 'dark' ? 'Chuyển giao diện tối' : 'Chuyển giao diện sáng', exact: true }).click();
    await page.waitForFunction(value => document.documentElement.dataset.theme === value, theme);
  }
  await page.evaluate(async () => { await document.fonts.ready; });
  for (const frame of page.frames().filter(frame => frame !== page.mainFrame())) await frame.evaluate(async () => { await document.fonts.ready; });
  const result = await page.evaluate(() => {
    const box = node => { const r = node.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right }; };
    const main = document.querySelector('#main-content');
    return {
      documentWidth: document.documentElement.scrollWidth,
      viewport: innerWidth,
      theme: document.documentElement.dataset.theme,
      fontLoaded: document.fonts.check('400 16px "Public Sans"'),
      sourceCount: document.querySelectorAll('#main-content > .sa-ai-files').length,
      sourceHref: document.querySelector('#main-content > .sa-ai-files a')?.getAttribute('href'),
      sourceOrder: document.querySelector('.sa-title-block')?.nextElementSibling?.classList.contains('sa-ai-files'),
      headings: [...main.querySelectorAll('h1,h2,h3')].map(node => ({ level: node.tagName, text: node.textContent.trim() })),
      playground: box(document.querySelector('.sa-component-playground')),
      controls: box(document.querySelector('.sa-component-controls')),
      main: box(main),
      toc: (() => { const node = document.querySelector('.sa-page-toc'); return node ? { ...box(node), visible: !!node.getClientRects().length && getComputedStyle(node).display !== 'none', position: getComputedStyle(node).position, bodyToc: !!node.closest('#main-content') } : null; })(),
      search: (() => { const node = document.querySelector('.sa-search-trigger'), label = node?.querySelector('span'); if (!label) return null; const css = getComputedStyle(label); return { button: box(node), label: box(label), display: css.display, whiteSpace: css.whiteSpace, lineHeight: css.lineHeight }; })(),
      catalogSourceCount: document.querySelector('#button-matrix')?.dataset.sourceCount,
      invalidControlIDs: [...document.querySelectorAll('.sa-component-page [id]')].filter(node => /\s/.test(node.id)).map(node => node.id),
      overflow: [...main.querySelectorAll('*')].filter(node => {
        const r = node.getBoundingClientRect(), s = getComputedStyle(node);
        return r.width && (r.right > innerWidth + 1 || r.left < -1) && s.position !== 'fixed' && !node.closest('pre,table,[hidden]');
      }).slice(0, 20).map(node => ({ tag: node.tagName, className: node.className, ...box(node) })),
      frames: [...main.querySelectorAll('iframe')].map(frame => {
        const doc = frame.contentDocument;
        return { title: frame.title, ...box(frame), productBackground: doc && getComputedStyle(doc.body).backgroundColor, productScheme: doc && getComputedStyle(doc.documentElement).colorScheme, sourceRows: doc?.querySelectorAll('[data-variant-id]').length,
          scrollRegions: doc ? [...doc.querySelectorAll('[role="region"]')].map(node => ({ label: node.getAttribute('aria-label'), tabIndex: node.tabIndex, clientWidth: node.clientWidth, scrollWidth: node.scrollWidth, scrollLeft: node.scrollLeft })) : [] };
      }),
      forbiddenUI: [...main.querySelectorAll('h2,h3')].map(node => node.textContent.trim()).filter(text => /^(API|Trên trang này)$/.test(text)),
    };
  });
  measurements.push({ width, theme, ...result });
  if ([320, 1440].includes(width)) {
    await page.locator('.sa-component-playground').scrollIntoViewIfNeeded();
    await page.screenshot({ path: fileURLToPath(new URL(`playground-${width}-${theme}.png`, output)) });
    await page.locator('#button-matrix').scrollIntoViewIfNeeded();
    await page.screenshot({ path: fileURLToPath(new URL(`matrix-${width}-${theme}.png`, output)) });
  }
}
const cases = measurements.map(row => ({ width: row.width, theme: row.theme, pass: row.documentWidth <= row.viewport && row.sourceCount === 1 && row.sourceOrder && row.sourceHref === '/source/docs/components/button.md' && row.catalogSourceCount === '3045' && !row.invalidControlIDs.length && !!row.toc?.visible === (row.width >= 1280) && !row.toc?.bodyToc && row.frames.every(frame => frame.productBackground === 'rgb(255, 255, 255)' && frame.productScheme === 'light') && row.forbiddenUI.length === 0 }));
await writeFile(new URL('measurements.json', output), JSON.stringify({ base, measuredAt: new Date().toISOString(), verdict: cases.every(row => row.pass) && !errors.length && !requests.length ? 'PASS' : 'FAIL', cases, measurements, errors, failedRequests: requests }, null, 2) + '\n');
await browser.close();
console.log(JSON.stringify({ cases, overflowCases: measurements.filter(row => row.documentWidth > row.viewport), errors, failedRequests: requests }, null, 2));
