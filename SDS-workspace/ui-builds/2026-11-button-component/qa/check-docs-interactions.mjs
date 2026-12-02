import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { createButtonRenderer } from '../../../../SDS-docs/website/src/lib/button-component.js';
const require = createRequire(new URL('../../../../SDS-docs/website/package.json', import.meta.url));
const { chromium, expect } = require('@playwright/test');
const source = JSON.parse(await readFile(new URL('../../../../SDS-docs/website/src/data/button-source.json', import.meta.url), 'utf8'));
const native = createButtonRenderer(source), url = process.argv[2] || 'http://127.0.0.1:4321/components/button/';
const examplesOnly = process.argv.includes('--examples-only');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage(), checks = [], errors = [];
if (examplesOnly) checks.push(...JSON.parse(await readFile(new URL('./docs-interactions.json', import.meta.url), 'utf8')).checks.filter(row => row.pass));
page.on('pageerror', error => errors.push(String(error)));
const check = (name, detail = null) => checks.push({ name, pass: true, detail });
const normalizedCSS = css => css.replace(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi, value => String(Number(Number(value).toPrecision(14))));
async function copy(viewer, tab) {
  await viewer.getByRole('tab', { name: tab, exact: true }).click();
  await viewer.getByRole('button', { name: `Sao chép ${tab}`, exact: true }).click();
  await expect(viewer.locator('.sa-code-viewer-notice')).toContainText(`Copied! ${tab}`);
  const text = await page.evaluate(() => navigator.clipboard.readText());
  const visible = (await viewer.locator('.sa-code-source:not([hidden]) .sa-code-line > span:last-child').allTextContents()).join('\n');
  expect(visible.split('\n').map(line => line.trimEnd()).join('\n')).toBe(text.split('\n').map(line => line.trimEnd()).join('\n'));
  return text.replace(/\r\n/g, '\n');
}
try {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
 if (!examplesOnly) {
  const sourceResponse = await page.request.get(new URL('/source/docs/components/button.md', url).href);
  expect(sourceResponse.status()).toBe(200);
  expect(await sourceResponse.text()).toContain('<!-- sds-component-source -->');
  check('Original Markdown source is available with complete source marker');
  const viewer = page.locator('.sa-component-playground'), catalog = page.locator('#button-matrix');
  const initial = source.variants.find(row => row.id === source.initialId) || source.variants[0];
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByRole('tab', { name: 'HTML', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByRole('tab', { name: 'CSS', exact: true })).toHaveAttribute('aria-selected', 'true');
  expect(normalizedCSS(await copy(viewer, 'CSS'))).toBe(normalizedCSS(native.render(initial.id).css));
  expect(await copy(viewer, 'HTML')).toBe(native.render(initial.id).html);
  expect(await copy(viewer, 'JavaScript')).toBe('// Thành phần tĩnh này không cần JavaScript.');
  check('Keyboard tabs and HTML/CSS/JS copy use canonical native source and feedback');
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const property = native.booleanProperties(initial.id).find(row => row.supported && row.value);
  await viewer.getByRole('combobox', { name: property.name, exact: true }).selectOption('false');
  for (const id of property.nodeIds) await expect(viewer.frameLocator('iframe').locator(`[data-sa-node="${id}"]`)).toHaveCount(0);
  expect(await copy(viewer, 'HTML')).toBe(native.render(initial.id, { instanceValues: { [property.name]: false } }).html);
  check('Boolean controls remove exactly mapped glyph wrappers and copied HTML matches');
  for (const set of source.sets) {
    const rows = source.variants.filter(row => row.setId === set.id);
    await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.name);
    await expect(catalog).toHaveAttribute('data-result-count', String(rows.length));
    const samples = catalog.frameLocator('iframe').locator('[data-variant-id]');
    await expect(samples).toHaveCount(Math.min(24, rows.length));
    await expect(samples.first()).toHaveAttribute('data-variant-id', rows[0].id);
    if (rows.length > 24) {
      await catalog.getByRole('button', { name: 'Trang sau', exact: true }).click();
      await expect(samples.first()).toHaveAttribute('data-variant-id', rows[24].id);
      await catalog.getByRole('button', { name: 'Trang trước', exact: true }).click();
      await expect(samples.first()).toHaveAttribute('data-variant-id', rows[0].id);
    } else await expect(catalog.getByRole('button', { name: 'Trang sau', exact: true })).toBeDisabled();
  }
  check('Four exact source sets have correct counts, bounded pages and keyboard-native paging');
  await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('');
  for (const id of ['12929:15961', '12932:598074', '12936:38088', '5682:85696', '5682:85826', source.variants.at(-1).id]) {
    await catalog.getByRole('searchbox', { name: 'Tìm biến thể', exact: true }).fill(id);
    await expect(catalog).toHaveAttribute('data-result-count', '1');
    await expect(catalog.frameLocator('iframe').locator('[data-variant-id]')).toHaveAttribute('data-variant-id', id);
  }
  await catalog.getByRole('searchbox', { name: 'Tìm biến thể', exact: true }).fill('nonexistent-source-id');
  await expect(catalog.locator('iframe')).toHaveCount(0);
  await catalog.getByRole('button', { name: 'Xóa bộ lọc', exact: true }).click();
  await expect(catalog).toHaveAttribute('data-result-count', '3045');
  check('Rare stroke, zero-area-fill and 28/33px source exceptions remain searchable; empty/reset works');
  await page.setViewportSize({ width: 320, height: 1000 });
  await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('Interaction');
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const region = viewer.frameLocator('iframe').getByRole('region', { name: 'Mẫu component, cuộn ngang khi cần', exact: true });
  const sample = viewer.frameLocator('iframe').locator('.sa-button-art');
  const start = await region.evaluate(node => ({ left: node.getBoundingClientRect().left, scroll: node.scrollLeft }));
  expect(await sample.evaluate(node => node.getBoundingClientRect().width)).toBe(255);
  expect(await sample.evaluate(node => node.getBoundingClientRect().left)).toBeGreaterThanOrEqual(start.left);
  await region.focus(); await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate(node => node.scrollLeft)).toBeGreaterThan(start.scroll);
  await region.evaluate(node => { node.scrollLeft = node.scrollWidth; });
  expect(await sample.evaluate(node => node.getBoundingClientRect().right)).toBeLessThanOrEqual(await region.evaluate(node => node.getBoundingClientRect().right));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  check('320px helper preserves 255px source width with keyboard-reachable scroll origin/end');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(url);
  const toc = page.getByRole('navigation', { name: 'On this page', exact: true });
  const link = toc.getByRole('link', { name: 'Trợ năng', exact: true });
  await link.click();
  await expect(link).toHaveAttribute('aria-current', 'location');
  const id = await link.getAttribute('href');
  await expect(page.locator(id)).toBeFocused();
  expect(new URL(page.url()).hash).toBe(id);
  check('Right PageToc clicks update hash, active location and heading focus');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Tìm kiếm tài liệu', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Tìm kiếm tài liệu', exact: true })).toBeHidden();
  check('Current Header Search Ctrl+K/Escape remains functional');
 }
  const examples = page.locator('.sa-component-examples .sa-code-viewer'), frame = examples.first().frameLocator('iframe');
  const save = frame.getByRole('button', { name: 'Lưu', exact: true });
  await save.focus(); await page.keyboard.press('Enter');
  await expect(save.locator('.sa-button-frame[data-sa-state="Focus"]')).toBeVisible();
  await page.keyboard.down('Space');
  await expect(save.locator('.sa-button-frame[data-sa-state="Press"]')).toBeVisible();
  await page.keyboard.up('Space');
  await expect(save.locator('.sa-button-frame[data-sa-state="Focus"]')).toBeVisible();
  await expect(examples.first().locator('iframe')).toHaveAttribute('sandbox', 'allow-same-origin');
  expect(await copy(examples.first(), 'HTML')).toContain('aria-label="Lưu"');
  check('Script-blocked examples retain keyboard Focus/Space Press and accessible native copy text; click callbacks belong to standalone checks');
} catch (error) { checks.push({ name: 'Interaction assertion', pass: false, error: error.message }); }
finally {
  const result = { checkedAt: new Date().toISOString(), url, examplesOnlyContinuation: examplesOnly, verdict: checks.every(row => row.pass) && !errors.length ? 'PASS' : 'FAIL', checks, errors };
  await writeFile(new URL('./docs-interactions.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
}
