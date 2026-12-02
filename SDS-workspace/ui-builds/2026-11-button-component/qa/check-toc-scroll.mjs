import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium, expect } = require('@playwright/test');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const cases = [];
try {
  for (const theme of ['light', 'dark']) {
    await page.goto('http://127.0.0.1:4321/components/button/');
    if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByRole('button', { name: theme === 'dark' ? 'Chuyển giao diện tối' : 'Chuyển giao diện sáng', exact: true }).click();
    const toc = page.getByRole('navigation', { name: 'On this page', exact: true });
    await expect(toc).toBeVisible();
    await page.locator('#bien-the').evaluate(node => window.scrollTo({ top: scrollY + node.getBoundingClientRect().top - 88, behavior: 'instant' }));
    await expect(toc.getByRole('link', { name: 'Biến thể', exact: true })).toHaveAttribute('aria-current', 'location');
    const group = page.locator('[data-toc-group="bien-the"]'), indicator = page.locator('.sa-page-toc-indicator');
    await expect.poll(async () => Math.abs((await group.boundingBox()).height - (await indicator.boundingBox()).height)).toBeLessThanOrEqual(1);
    const actual = await page.evaluate(() => ({ active: document.querySelector('.sa-page-toc a[aria-current]')?.textContent, groupHeight: document.querySelector('[data-toc-group="bien-the"]').getBoundingClientRect().height, indicatorHeight: document.querySelector('.sa-page-toc-indicator').getBoundingClientRect().height }));
    cases.push({ theme, pass: true, ...actual });
    if (theme === 'dark') await page.screenshot({ path: fileURLToPath(new URL('./browser/toc-active-bien-the-dark.png', import.meta.url)) });
  }
} catch (error) { cases.push({ pass: false, error: error.message }); }
await browser.close();
const result = { checkedAt: new Date().toISOString(), verdict: cases.every(row => row.pass) ? 'PASS' : 'FAIL', cases, scope: 'Automatic scroll-spy and group-covering rail on the Button route, after layout settles' };
await writeFile(new URL('./toc-scroll.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
