import { test, expect } from '@playwright/test';
import { component, copied, fenced, shown } from './component-test-utils.js';

const sizes = [14, 16, 20, 24, 32, 40, 48, 56, 64];
test('Avatar matrix preserves 130 source combinations, photos, sizes, rings and groups', async ({ page }) => {
  const { frame } = await component(page, 'avatar');
  await expect(frame.locator('[data-variant-id]')).toHaveCount(130);
  for (const [set, count] of [['primitive-avatar', 54], ['primitive-avatar-online-indicator', 12], ['_generic-avatar', 60], ['_avatar-group', 4]]) await expect(frame.locator(`[data-set="${set}"]`)).toHaveCount(count);
  const base = frame.locator('[data-set="primitive-avatar"] .sa-avatar');
  const rows = await base.evaluateAll(nodes => nodes.map(node => ({ size: node.getBoundingClientRect().width, border: getComputedStyle(node, '::before').boxShadow, ring: getComputedStyle(node).boxShadow, disabled: node.disabled })));
  expect([...new Set(rows.map(row => row.size))].sort((a,b) => a-b)).toEqual(sizes);
  expect(rows.some(row => row.border.includes('0.5px'))).toBe(true);
  expect(rows.some(row => row.ring.includes('rgb(4, 136, 69)'))).toBe(true);
  expect(rows.filter(row => row.disabled)).toHaveLength(18);
  await expect.poll(() => frame.locator('.sa-avatar__image').evaluateAll(nodes => nodes.every(node => node.complete && node.naturalWidth === 400 && node.naturalHeight === 400 && node.getAttribute('src') === '/figma/avatar/avatar.png'))).toBe(true);
  expect(await frame.locator('[data-set="_avatar-group"] .sa-avatar-group').evaluateAll(nodes => nodes.map(node => [node.getBoundingClientRect().width, node.getBoundingClientRect().height]))).toEqual([[104, 24], [136, 32], [152, 40], [176, 48]]);
  await expect(frame.locator('[data-variant-id]:not([inert])')).toHaveCount(0);
  await expect(page.locator('.sa-guideline iframe')).toHaveCount(2);
  for (const guideline of await page.locator('.sa-guideline iframe').all()) {
    await expect.poll(() => guideline.contentFrame().locator('img').evaluateAll(nodes => nodes.length > 0 && nodes.every(node => node.complete && node.naturalWidth === 400))).toBe(true);
  }
});
test('Avatar controls and keyboard tabs copy original vanilla CSS/JS and verified SVG', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const { viewer } = await component(page, 'avatar');
  const set = viewer.getByRole('combobox', { name: 'Bộ component', exact: true });
  await set.selectOption('_generic-avatar');
  await viewer.getByRole('combobox', { name: 'Type', exact: true }).selectOption('Verify');
  const html = await copied(page, viewer, 'HTML');
  expect(html).toContain('<symbol id="sa-avatar-verified"');
  expect(html).toContain('<use href="#sa-avatar-verified"/>');
  expect(await copied(page, viewer, 'CSS')).toBe(shown(await fenced('avatar', 'css'), 'css', 'avatar'));
  expect(await copied(page, viewer, 'JavaScript')).toBe(shown(await fenced('avatar', 'js'), 'js', 'avatar'));
  await viewer.getByRole('tab', { name: 'HTML', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByRole('tab', { name: 'CSS', exact: true })).toBeFocused();
  await expect(viewer.getByRole('tab', { name: 'CSS', exact: true })).toHaveAttribute('aria-selected', 'true');
  await set.focus();
  expect(await set.evaluate(node => getComputedStyle(node).outlineStyle)).not.toBe('none');
});
