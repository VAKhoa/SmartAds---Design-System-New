import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { component, copied, shown } from './component-test-utils.js';
const source = JSON.parse(await readFile(new URL('../src/data/radio-figma.json', import.meta.url), 'utf8'));
test('Radio matrix preserves 80 exact source IDs, sizes, SVG, typography and focus exceptions', async ({ page }) => {
  const { frame } = await component(page, 'radio', 'radio-button');
  await expect(frame.locator('[data-variant-id]')).toHaveCount(80);
  const rows = await frame.locator('.sa-radio').evaluateAll(nodes => nodes.map(node => ({ id: node.dataset.saSource, width: node.getBoundingClientRect().width, height: node.getBoundingClientRect().height })));
  const sort = rows => rows.sort((a, b) => a.id.localeCompare(b.id));
  expect(sort(rows)).toEqual(sort(source.variants.map(row => ({ id: row.id, width: row.width, height: row.height }))));
  expect(await frame.locator('body').evaluate(async body => { await body.ownerDocument.fonts.ready; return body.ownerDocument.fonts.check('500 14px "Public Sans"'); })).toBe(true);
  const uri = await frame.locator('[data-sa-source="5998:97399"] .sa-radio__art').evaluate(node => getComputedStyle(node, '::before').backgroundImage);
  expect(decodeURIComponent(uri.slice(uri.indexOf('data:image/svg+xml,') + 19, -2))).toBe(source.assets.find(asset => asset.name === 'imgStateFocusCheckedTrueSizeSm').svg);
  for (const [id, size, top] of [['479:1596', 16, 2], ['6105:107415', 20, 4]]) {
    expect(await frame.locator(`[data-sa-source="${id}"]`).evaluate(node => { const box = node.getBoundingClientRect(), control = node.querySelector('.sa-radio__control').getBoundingClientRect(); return [control.width, control.top - box.top, getComputedStyle(node.querySelector('.sa-radio__title')).color, getComputedStyle(node.querySelector('.sa-radio__description')).color]; })).toEqual([size, top, 'rgb(31, 31, 31)', 'rgb(123, 125, 128)']);
  }
  expect(await frame.locator('[data-sa-source="479:1948"]').evaluate(node => node.querySelector('.sa-radio__content').getBoundingClientRect().left < node.querySelector('.sa-radio__control').getBoundingClientRect().left)).toBe(true);
  expect(await frame.locator('[data-sa-source="6110:115709"] .sa-radio__art').evaluate(node => { const style = getComputedStyle(node, '::before'); return [style.width, style.height, style.left, style.top]; })).toEqual(['16px', '16px', '0.4px', '0.4px']);
});
test('Radio controls use known combinations and copied source matches preview', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const { viewer } = await component(page, 'radio', 'radio-button');
  await viewer.getByRole('combobox', { name: 'Flip Radio', exact: true }).selectOption('Right');
  await expect(viewer.getByRole('combobox', { name: 'Size', exact: true })).not.toContainText('sm');
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-radio--right')).toHaveCount(1);
  expect(await copied(page, viewer, 'CSS')).toBe(shown(await frame.locator('head style').last().textContent(), 'css', 'radio'));
  const html = await copied(page, viewer, 'HTML');
  expect(html).toContain('type="radio"');
  expect(html).not.toContain('data-sa-state');
});
test('Radio examples preserve native groups, arrows, disabled skip and Light theme in dark docs', async ({ page }) => {
  await component(page, 'radio', 'radio-button');
  const frame = page.locator('.sa-component-examples .sa-code-viewer').first().frameLocator('iframe');
  const radios = frame.locator('input[type=radio]');
  await expect(radios).toHaveCount(3);
  await expect(radios.nth(2)).toBeDisabled();
  await radios.first().check();
  await radios.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(radios.nth(1)).toBeChecked();
  await expect(radios.nth(1)).toBeFocused();
  await expect(radios.first()).not.toBeChecked();
  await page.keyboard.press('ArrowRight');
  await expect(radios.first()).toBeFocused();
  await page.evaluate(() => document.documentElement.dataset.theme = 'dark');
  expect(await frame.locator('body').evaluate(node => getComputedStyle(node).backgroundColor)).toBe('rgb(255, 255, 255)');
});

test('Narrow form playgrounds retain source widths with a reachable scroll origin and end', async ({ page }) => {
  for (const [kind, slug, selector] of [['radio', 'radio-button', '.sa-radio'], ['checkbox', 'checkbox', '.sa-checkbox']]) for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const { viewer } = await component(page, kind, slug);
    const frame = viewer.frameLocator('iframe');
    const region = frame.getByRole('region', { name: 'Mẫu component, cuộn ngang khi cần' });
    const sample = frame.locator(selector).first();
    expect(await sample.evaluate(node => node.getBoundingClientRect().width)).toBe(324);
    const before = await region.evaluate(node => ({ left: node.getBoundingClientRect().left, scroll: node.scrollLeft }));
    expect(await sample.evaluate(node => node.getBoundingClientRect().left), `${slug} ${width} starts visible`).toBeGreaterThanOrEqual(before.left);
    await region.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => region.evaluate(node => node.scrollLeft)).toBeGreaterThan(before.scroll);
    await region.evaluate(node => { node.scrollLeft = node.scrollWidth; });
    const right = await region.evaluate(node => node.getBoundingClientRect().right);
    expect(await sample.evaluate(node => node.getBoundingClientRect().right), `${slug} ${width} end reachable`).toBeLessThanOrEqual(right);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
