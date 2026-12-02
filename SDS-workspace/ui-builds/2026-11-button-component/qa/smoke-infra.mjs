import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', error => errors.push(String(error)));
const routes = [];
for (const slug of ['button', 'avatar', 'checkbox', 'radio-button']) {
  const response = await page.goto(`http://127.0.0.1:4321/components/${slug}/`);
  await page.evaluate(async () => { await document.fonts.ready; });
  const actual = await page.evaluate(() => ({
    title: document.querySelector('h1')?.textContent.trim(),
    mainLabel: document.querySelector('#main-content')?.getAttribute('aria-label'),
    mainText: document.querySelector('#main-content')?.textContent.trim().slice(0, 400),
    sourceHref: document.querySelector('#main-content > .sa-ai-files .sa-ai-file-card')?.getAttribute('href') || null,
    sourceCount: document.querySelectorAll('#main-content > .sa-ai-files').length,
    sourceOrder: !!document.querySelector('.sa-title-block')?.nextElementSibling?.classList.contains('sa-ai-files'),
    playgrounds: document.querySelectorAll('.sa-component-playground').length,
    matrices: document.querySelectorAll('.sa-component-matrix').length,
    iframeCount: document.querySelectorAll('#main-content iframe').length,
    overflow: document.documentElement.scrollWidth > innerWidth,
  }));
  const markdown = slug === 'button' ? null : await (await page.request.get(`http://127.0.0.1:4321/source/docs/components/${slug}.md`)).text();
  const expected = slug === 'button'
    ? !actual.sourceCount && !actual.playgrounds && !actual.matrices && actual.mainLabel === 'Button' && actual.mainText === ''
    : actual.sourceCount === 1 && actual.sourceOrder && actual.playgrounds === 1 && actual.matrices === 1 && actual.sourceHref === `/source/docs/components/${slug}.md` && markdown?.includes('sds-playground');
  routes.push({ slug, status: response.status(), ...actual, pass: response.ok() && !actual.overflow && !!expected });
}
await browser.close();
const result = { checkedAt: new Date().toISOString(), scope: 'Lightweight infrastructure smoke; Button product UI absent, no Button visual/state/token verification', verdict: routes.every(row => row.pass) && !errors.length ? 'PASS' : 'FAIL', routes, errors };
await writeFile(new URL('./infra-smoke.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
