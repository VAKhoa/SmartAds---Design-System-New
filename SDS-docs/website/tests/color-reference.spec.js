import { test, expect } from '@playwright/test';

test('Colors places every SmartAds Primitive in ascending visual strips', async ({ page }) => {
  await page.goto('/foundation/colors/');
  await expect(page.locator('.sa-color-count')).toContainText('454');
  await expect(page.locator('.sa-color-status')).toContainText('Dark · ngoài phạm vi sản phẩm');
  await expect(page.locator('.sa-color-mode')).toHaveCount(1);
  await expect(page.locator('.sa-color-scale-tile')).toHaveCount(161);
  await expect(page.locator('.sa-color-scale')).toHaveCount(20);
  await expect(page.locator('.sa-color-table')).toHaveCount(0);
  await expect(page.locator('#danh-muc-mau-goc')).toBeVisible();

  const primary = page.getByRole('region', { name: 'Dãy màu color/primary, cuộn ngang để xem đủ màu' });
  await expect(primary.locator('.sa-color-scale-step')).toHaveText(['50', '100', '200', '300', '400', '500', '600', '700', '800', '900']);
  await expect(primary.locator('.sa-color-scale-hex').first()).toHaveText('#E6F3EC');
  await expect(primary.locator('.sa-color-scale-hex').nth(5)).toHaveText('#048845');
  await expect(primary.locator('.sa-color-scale-tile').first()).toHaveAttribute('title', 'color/primary/50 · #E6F3EC');
  await expect(primary.locator('.sa-color-scale-tile').first().locator(':scope > *')).toHaveCount(2);
  await expect(page.locator('.sa-color-scale-heading').filter({ hasText: 'color/secondary dark' })).toContainText('DEPRECATED');

  await page.locator('.sa-foundation-source > summary').click();
  const aliasTables = page.locator('.sa-color-alias-catalog table');
  await expect(aliasTables).toHaveCount(9);
  const aliasGeometry = await aliasTables.evaluateAll(tables => tables.map(table => ({
    width: table.getBoundingClientRect().width,
    columns: [...table.rows[0].cells].map(cell => cell.getBoundingClientRect().width),
  })));
  expect(new Set(aliasGeometry.map(table => Math.round(table.width))).size).toBe(1);
  for (const table of aliasGeometry.slice(1)) {
    expect(table.columns.map(Math.round)).toEqual(aliasGeometry[0].columns.map(Math.round));
  }
  await expect(page.locator('.sa-color-alias-catalog .sa-table-scroll')).toHaveCount(9);
  await expect(page.locator('.sa-color-alias-catalog .sa-table-scroll').first()).toHaveAttribute('tabindex', '0');
  const sourceTable = page.locator('.sa-prose table').filter({ has: page.locator('.sa-source-details') });
  await expect(sourceTable.locator('thead')).not.toContainText('ID / ghi chú');
  await expect(sourceTable.locator('thead')).toContainText('Nguồn');
  await expect(sourceTable.locator('.sa-source-details')).toHaveCount(7);
  const colorSource = sourceTable.locator('.sa-source-details').first();
  await expect(colorSource).not.toHaveAttribute('open', '');
  await colorSource.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(colorSource).toContainText('VariableID:6:28');
  await page.locator('.sa-color-alias-catalog .sa-table-scroll').first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/sds-color-alias-desktop.png', fullPage: false });

  const neutral = page.getByRole('region', { name: 'Dãy màu color/neutral, cuộn ngang để xem đủ màu' });
  await expect(neutral.locator('.sa-color-scale-step')).toHaveText(['50', '100', '200', '300', '350', '400', '500', '600', '650', '700', '800', '900', '950']);
  const alpha = page.getByRole('region', { name: 'Dãy màu color/opacity/primary, cuộn ngang để xem đủ màu' });
  await expect(alpha.locator('.sa-color-scale-hex').first()).toHaveText(/^#[0-9A-F]{8}$/);
  const gray85 = page.locator('.sa-color-scale-tile[title^="color/opacity/gray/85"]');
  await expect(gray85).toHaveCSS('color', 'rgb(0, 0, 0)');
  await page.getByRole('button', { name: 'Tìm kiếm tài liệu', exact: true }).click();
  const search = page.getByRole('dialog', { name: 'Tìm kiếm tài liệu', exact: true });
  await search.getByRole('searchbox').fill('--sa-color-primary-50');
  await expect(search.locator('.sa-search-result').filter({ hasText: 'Colors' })).toBeVisible();
  await search.getByRole('button', { name: 'Đóng tìm kiếm' }).click();
  await expect(search).not.toBeVisible();
  await primary.scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/sds-color-desktop.png', fullPage: false });
});

test('Color strips scroll by keyboard without overflowing the page in both docs themes', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/foundation/colors/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.sa-color-scale-tile')).toHaveCount(161);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/foundation/colors/');
  await page.getByRole('button', { name: 'Chuyển giao diện tối' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const gray85 = page.locator('.sa-color-scale-tile[title^="color/opacity/gray/85"]');
  await expect(gray85).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.locator('.sa-color-scale-heading').first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/sds-color-mobile-dark.png', fullPage: false });
  const primary = page.getByRole('region', { name: 'Dãy màu color/primary, cuộn ngang để xem đủ màu' });
  await expect(primary).toHaveAttribute('tabindex', '0');
  await primary.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => primary.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await page.locator('.sa-foundation-source > summary').click();
  const aliasTableRegion = page.locator('.sa-color-alias-catalog .sa-table-scroll').first();
  await aliasTableRegion.scrollIntoViewIfNeeded();
  await aliasTableRegion.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => aliasTableRegion.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await aliasTableRegion.evaluate(element => { element.scrollLeft = 0; });
  await page.screenshot({ path: 'test-results/sds-color-alias-mobile-dark.png', fullPage: false });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
