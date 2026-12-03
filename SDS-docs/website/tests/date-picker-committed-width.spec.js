import { test, expect } from '@playwright/test';

async function contained(trigger) {
  const value = await trigger.evaluate(button => {
    const box = button.getBoundingClientRect();
    const label = button.querySelector('span').getBoundingClientRect();
    const icon = button.querySelector('img').getBoundingClientRect();
    const border = parseFloat(getComputedStyle(button).borderRightWidth);
    return { width: box.width, left: box.left, right: box.right, labelLeft: label.left, labelRight: label.right, iconLeft: icon.left, iconRight: icon.right, border };
  });
  expect(value.width).toBeGreaterThanOrEqual(214);
  expect(value.labelLeft).toBeGreaterThanOrEqual(value.left + value.border - 0.1);
  expect(value.iconLeft).toBeGreaterThanOrEqual(value.labelRight - 0.1);
  expect(value.iconRight).toBeLessThanOrEqual(value.right - value.border + 0.1);
  return value.width;
}

for (const [index, device] of [[0, 'PC'], [1, 'Mobile']]) test(`${device}: Apply sizes the committed range; Cancel and Escape restore its label and footprint`, async ({ page }) => {
  await page.goto('/components/date-picker/');
  const frame = page.locator('.sa-component-examples > section').nth(index).frameLocator('iframe');
  await frame.locator('body').evaluate(() => document.fonts.ready);
  const trigger = frame.locator('.sa-date-picker__trigger');
  const width = () => trigger.evaluate(button => button.getBoundingClientRect().width);
  await expect(trigger).toContainText('Select dates');
  expect(await width()).toBe(142);
  await trigger.click();
  expect(await width()).toBe(143);
  await frame.locator('[data-sa-cancel]').click();
  await expect(trigger).toContainText('Select dates');
  expect(await width()).toBe(142);
  await trigger.click(); await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(await width()).toBe(142);
  await trigger.click();
  await frame.locator('[data-sa-date="2024-11-12"]').click();
  await frame.locator('[data-sa-date="2024-11-08"]').click();
  await frame.locator('[data-sa-apply]').click();
  await expect(trigger).toContainText('08/11/2024 - 12/11/2024');
  const committedWidth = await contained(trigger);
  console.log(`${device}: committed range hugs ${committedWidth}px (verified Default minimum 214px)`);
  await trigger.click();
  expect(await contained(trigger)).toBe(committedWidth);
  await frame.locator('[data-sa-date="2024-11-20"]').click();
  await frame.locator('[data-sa-cancel]').click();
  await expect(trigger).toContainText('08/11/2024 - 12/11/2024');
  expect(await contained(trigger)).toBe(committedWidth);
  await trigger.click();
  await frame.locator('[data-sa-date="2024-11-19"]').click();
  await page.keyboard.press('Escape');
  await expect(trigger).toContainText('08/11/2024 - 12/11/2024');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(await contained(trigger)).toBe(committedWidth);
});
