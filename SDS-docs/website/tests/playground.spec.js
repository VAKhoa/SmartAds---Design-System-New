import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { formatHtml } from '../src/lib/code-format.js';

// One Playground layout for every component page (website-ui-rules, "Playground").
// A new component page must be added to this list.
const PAGES = ['button', 'button-group', 'alert', 'avatar', 'checkbox', 'radio-button', 'date-picker', 'label'];
const shots = process.env.SDS_CAPTURE ? resolve('..', '..', 'SDS-workspace', 'ui-builds', '2026-12-playground-layout', 'out') : null;
if (shots) mkdirSync(shots, { recursive: true });

const shownLines = box => box.locator('.sa-code-source:not([hidden]) .sa-code-line > span:last-child').evaluateAll(lines => lines.map(line => line.textContent === ' ' ? '' : line.textContent).join('\n'));

for (const slug of PAGES) {
  test(`${slug}: Playground box holds preview, properties and 240px formatted code`, async ({ page, context }) => {
    test.setTimeout(90000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(`/components/${slug}/`);
    const playground = page.locator('.sa-component-playground');
    const box = playground.locator('.sa-playground-box');
    await expect(box).toHaveCount(1);
    await expect(box.locator('.sa-playground-main .sa-component-controls')).toHaveCount(1);
    await expect(box.locator('.sa-playground-main iframe')).toHaveCount(1);
    await expect(box.locator('.sa-playground-code')).toHaveCount(1);
    expect(await box.getByRole('tab').allInnerTexts()).toEqual(['HTML', 'CSS', 'JavaScript']);
    await expect(box.getByRole('button', { name: /Xem song song|Xem từng tab|^Sao chép/ })).toHaveCount(0);
    await expect(box.getByRole('button', { name: 'Copy code', exact: true })).toHaveCount(1);
    // Every select keeps a label.
    for (const select of await box.getByRole('combobox').all()) expect((await select.evaluate(element => element.labels[0]?.textContent || '')).trim()).not.toBe('');
    for (const tab of ['HTML', 'CSS', 'JavaScript']) {
      await box.getByRole('tab', { name: tab, exact: true }).click();
      const panel = box.locator('.sa-code-source:not([hidden])');
      await expect(panel).toHaveCount(1);
      expect((await panel.boundingBox()).height, tab).toBe(240);
      const text = await shownLines(box);
      expect(text, tab).not.toMatch(/(?<![\w.])\d{3,}:\d+/);
      if (tab !== 'JavaScript') {
        expect(text.split('\n').length, tab).toBeGreaterThan(2);
        expect(text, `${tab} indentation`).toMatch(/\n {2}\S/);
        if (tab === 'CSS') expect(text.split('\n').filter(line => /;\s*[\w-]+\s*:[^;]+;/.test(line) && !/url\(|\/\*/.test(line)), 'one declaration per line').toEqual([]);
      }
      await box.getByRole('button', { name: 'Copy code', exact: true }).click();
      await expect(box.locator('.sa-code-viewer-notice')).toContainText(`Copied! ${tab}`);
      expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n'), `${tab} copy`).toBe(text);
    }
    // Keyboard moves between code tabs.
    await box.getByRole('tab', { name: 'HTML', exact: true }).click();
    await page.keyboard.press('ArrowRight');
    await expect(box.getByRole('tab', { name: 'CSS', exact: true })).toBeFocused();
    // Formatting the specimen markup does not move anything in the preview.
    const stage = box.frameLocator('iframe').locator('.demo-stage');
    const measure = () => stage.evaluate(element => [...element.querySelectorAll('*')].map(node => { const rect = node.getBoundingClientRect(); return [node.nodeName, Math.round(rect.x), Math.round(rect.y), Math.round(rect.width), Math.round(rect.height)].join(' '); }));
    await page.evaluate(() => document.fonts.ready);
    const markup = await stage.evaluate(element => element.innerHTML);
    await stage.evaluate((element, html) => { element.innerHTML = html; }, markup);
    const before = await measure();
    await stage.evaluate((element, html) => { element.innerHTML = html; }, formatHtml(markup));
    expect(await measure(), 'formatted markup keeps geometry').toEqual(before);
  });

  test(`${slug}: Playground fits the column at 1440, 768 and 375 in both docs themes`, async ({ page }) => {
    test.setTimeout(90000);
    for (const theme of ['light', 'dark']) {
      await page.goto(`/components/${slug}/`);
      await page.evaluate(value => { localStorage.setItem('sds-theme', value); }, theme);
      for (const width of [1440, 768, 375]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/components/${slug}/`);
        const box = page.locator('.sa-playground-box');
        await expect(box.locator('iframe')).toBeVisible();
        const [outer, parent, preview, controls, code] = await Promise.all([box, page.locator('.sa-component-playground'), box.locator('.sa-playground-preview'), box.locator('.sa-component-controls'), box.locator('.sa-playground-code')].map(locator => locator.boundingBox()));
        expect(Math.abs(outer.width - parent.width), 'full column width').toBeLessThanOrEqual(1);
        if (width > 768) { expect(controls.x).toBeGreaterThanOrEqual(preview.x + preview.width - 1); expect(Math.abs(controls.y - preview.y)).toBeLessThanOrEqual(1); }
        else expect(controls.y).toBeGreaterThanOrEqual(preview.y + preview.height - 1);
        expect(code.y).toBeGreaterThanOrEqual(Math.max(controls.y + controls.height, preview.y + preview.height) - 1);
        expect((await box.locator('.sa-code-source:not([hidden])').boundingBox()).height).toBe(240);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}/${theme} page overflow`).toBe(true);
        if (shots && width !== 768) {
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(150);
          await page.locator('.sa-component-playground').screenshot({ path: join(shots, `${slug}-${width}-${theme}.png`) });
        }
      }
    }
  });
}
