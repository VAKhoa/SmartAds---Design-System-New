import { test, expect } from '@playwright/test';

test('Header search keeps one-line text and opens by keyboard across responsive sizes', async ({ page }) => {
  for (const theme of ['light', 'dark']) {
    await page.goto('/');
    await page.evaluate(value => localStorage.setItem('sds-theme', value), theme);
    for (const width of [320, 390, 767, 768, 834, 960, 1067, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const search = page.getByRole('button', { name: 'Tìm kiếm tài liệu', exact: true });
      await expect(search).toBeVisible();
      const label = search.locator(':scope > span');
      if (width < 768) {
        await expect(label).toBeHidden();
        await expect(search.locator('kbd')).toBeHidden();
      } else {
        await expect(label).toBeVisible();
        await expect(label).toHaveCSS('white-space', 'nowrap');
        await expect(label).toHaveCSS('text-overflow', 'ellipsis');
        const geometry = await label.evaluate(element => {
          const style = getComputedStyle(element);
          return { height: element.getBoundingClientRect().height, lineHeight: parseFloat(style.lineHeight) };
        });
        expect(geometry.height, `${width}px/${theme}: label wraps`).toBeLessThanOrEqual(geometry.lineHeight + 1);
        await expect(search.locator(':scope > svg')).toHaveCSS('flex-shrink', '0');
        await expect(search.locator('kbd')).toHaveCSS('flex-shrink', '0');
      }
      expect(await page.locator('.sa-header').evaluate(element => element.scrollWidth <= element.clientWidth), `${width}px/${theme}: header overflow`).toBe(true);
      await page.keyboard.press('Control+k');
      await expect(page.getByRole('dialog', { name: 'Tìm kiếm tài liệu', exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog', { name: 'Tìm kiếm tài liệu', exact: true })).toBeHidden();
    }
  }
});
