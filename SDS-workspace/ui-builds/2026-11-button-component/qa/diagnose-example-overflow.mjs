import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 1000 } });
await page.goto('http://127.0.0.1:4321/components/button/');
const rows = [];
async function record(name) {
  rows.push({ name, ...await page.evaluate(() => ({ viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, overflow: [...document.querySelectorAll('.sa-component-examples .sa-code-viewer, .sa-component-examples .sa-code-viewer *')].filter(node => { const r = node.getBoundingClientRect(); return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1); }).slice(0, 12).map(node => { const r = node.getBoundingClientRect(), s = getComputedStyle(node); return { tag: node.tagName, className: node.className, left: r.left, width: r.width, right: r.right, overflowX: s.overflowX, minWidth: s.minWidth, parentClass: node.parentElement?.className }; }) })) });
}
await record('fresh preview');
await page.locator('.sa-component-examples .sa-code-viewer').first().getByRole('tab', { name: 'HTML', exact: true }).click();
await record('first example HTML');
await page.locator('.sa-component-examples .sa-code-viewer').nth(1).getByRole('tab', { name: 'HTML', exact: true }).click();
await record('both examples HTML');
await browser.close();
await writeFile(new URL('./example-overflow-diagnosis.json', import.meta.url), JSON.stringify(rows, null, 2) + '\n');
console.log(JSON.stringify(rows, null, 2));
