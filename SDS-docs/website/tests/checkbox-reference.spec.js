import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { component, copied, fenced, shown } from './component-test-utils.js';
const md5 = text => createHash('md5').update(`${text}\n`, 'utf8').digest('hex');
const MD5 = { html: 'ed86ccac80690c3ff75e768e43d55b1c', css: '4ebfc830de8ec217b29340d40dd321e7', js: 'f4c273d78e22868e42cad920f7353612' };
test('Checkbox matrix preserves all 160 variants, label geometry and source states', async ({ page }) => {
  const { frame } = await component(page, 'checkbox');
  await expect(frame.locator('[data-variant-id]')).toHaveCount(160);
  await expect(frame.locator('[data-set="primitive-checkbox"]')).toHaveCount(64);
  await expect(frame.locator('[data-set="_input-checkbox"]')).toHaveCount(96);
  await expect(frame.locator('.sa-checkbox:not(.sa-checkbox--only)')).toHaveCount(64);
  await expect(frame.locator('.sa-checkbox__description')).toHaveText(Array(64).fill('Insert description right here.'));
  for (const [size, box, radius] of [['xl', 20, '6px'], ['lg', 16, '4px'], ['md', 14, '4px'], ['sm', 12, '4px']]) {
    const selector = size === 'lg' ? '.sa-checkbox:not(.sa-checkbox--xl):not(.sa-checkbox--md):not(.sa-checkbox--sm)' : `.sa-checkbox--${size}`;
    const sample = frame.locator(`[data-set="primitive-checkbox"] ${selector} .sa-checkbox__box`).first();
    expect(await sample.evaluate(node => [node.getBoundingClientRect().width, getComputedStyle(node).borderRadius])).toEqual([box, radius]);
  }
  expect(await frame.locator('.sa-checkbox__content').first().evaluate(node => node.getBoundingClientRect().width)).toBe(300);
  expect(await frame.locator('[data-sa-preview="focus"] ~ .sa-checkbox__box').first().evaluate(node => getComputedStyle(node).boxShadow)).toBe('rgba(4, 136, 69, 0.1) 0px 0px 0px 2px');
  await expect(frame.locator('[data-variant-id]:not([inert])')).toHaveCount(0);
});
test('Checkbox fenced source stays bytewise and copy retains CSS/JS/SVG with blocked scripts', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const lang of ['html', 'css', 'js']) expect(md5(await fenced('checkbox', lang)), lang).toBe(MD5[lang]);
  const { viewer } = await component(page, 'checkbox');
  // "Copy code" gives the formatted code the tab shows; the fenced source above stays bytewise.
  expect(await copied(page, viewer, 'CSS')).toBe(shown(await fenced('checkbox', 'css'), 'css', 'checkbox'));
  expect(await copied(page, viewer, 'JavaScript')).toBe(shown(await fenced('checkbox', 'js'), 'js', 'checkbox'));
  const html = await copied(page, viewer, 'HTML');
  const flat = text => text.replace(/\s+/g, '');
  expect(flat(html)).toContain(flat((await fenced('checkbox', 'html')).match(/<svg class="sa-checkbox__check"[^>]*>[\s\S]*?<\/svg>/)[0]));
  expect(html).not.toContain('data-sa-preview');
  const doc = await viewer.locator('iframe').getAttribute('srcdoc');
  expect(doc).toContain("script-src 'none'");
  expect(doc).not.toMatch(/<script/i);
  const css = [...doc.matchAll(/<style>([\s\S]*?)<\/style>/g)][1][1];
  expect(css.replaceAll(':is(:hover, [data-sa-preview="hover"])', ':hover').replaceAll(':is(:focus-visible, [data-sa-preview="focus"])', ':focus-visible').replaceAll(':is(:indeterminate, [data-sa-indeterminate])', ':indeterminate')).toBe(await fenced('checkbox', 'css'));
});
test('Checkbox example toggles natively and shared tabs/controls remain keyboard accessible', async ({ page }) => {
  const { viewer } = await component(page, 'checkbox');
  const frame = page.locator('.sa-component-examples .sa-code-viewer').first().frameLocator('iframe');
  const boxes = frame.locator('input[type=checkbox]');
  await expect(boxes).toHaveCount(2);
  await boxes.first().focus();
  await page.keyboard.press('Space');
  await expect(boxes.first()).toBeChecked();
  await page.keyboard.press('Space');
  await expect(boxes.first()).not.toBeChecked();
  await viewer.getByRole('tab', { name: 'HTML', exact: true }).focus();
  await page.keyboard.press('End');
  await expect(viewer.getByRole('tab', { name: 'JavaScript', exact: true })).toBeFocused();
  await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('primitive-checkbox');
  await expect(viewer.getByRole('combobox', { name: 'Type', exact: true })).toBeEnabled();
});
