import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const inventory = JSON.parse(readFileSync(new URL('../src/lib/date-picker/inventory.json', import.meta.url), 'utf8'));
async function circle(cell, connector = true) {
  const geometry = await cell.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const shape = getComputedStyle(element, '::after');
    const tail = getComputedStyle(element, '::before');
    const transform = new DOMMatrix(shape.transform);
    const tailTransform = new DOMMatrix(tail.transform === 'none' ? undefined : tail.transform);
    return { cellHeight: rect.height, w: parseFloat(shape.width), h: parseFloat(shape.height), radius: parseFloat(shape.borderRadius), cx: parseFloat(shape.left) + transform.e + parseFloat(shape.width) / 2, cy: parseFloat(shape.top) + transform.f + parseFloat(shape.height) / 2, expectedX: rect.width / 2, expectedY: rect.height / 2, from: element.classList.contains('sa-calendar-cell--from'), tail: { display: tail.display, w: parseFloat(tail.width), h: parseFloat(tail.height), left: parseFloat(tail.left), cy: parseFloat(tail.top) + tailTransform.f + parseFloat(tail.height) / 2 } };
  });
  expect(geometry.w).toBe(40); expect(geometry.h).toBe(40);
  expect(geometry.radius).toBe(999);
  expect(Math.abs(geometry.cx - geometry.expectedX)).toBeLessThan(0.02);
  expect(Math.abs(geometry.cy - geometry.expectedY)).toBeLessThan(0.02);
  if (connector) {
    expect(geometry.tail.display).not.toBe('none');
    expect(geometry.tail.w).toBe(20); expect(geometry.tail.h).toBe(40);
    expect(geometry.tail.left).toBe(geometry.from ? 20 : 0);
    expect(Math.abs(geometry.tail.cy - geometry.expectedY)).toBeLessThan(0.02);
  } else expect(geometry.tail.display).toBe('none');
  return geometry;
}

test('all 35 variants are visible once in three explicit groups; source endpoints remain 40px circles in compact rows', async ({ page }) => {
  await page.goto('/components/date-picker/');
  await expect(page.getByRole('heading', { level: 3, name: /^Primitive — panel lịch/ })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: /^Primitive — calendar cell/ })).toBeVisible();
  const seen = [];
  let compact = false;
  for (const [id, group, count] of [['date-picker-matrix', '_date-picker', 11], ['date-picker-panels-matrix', 'primitive-data-picker', 10], ['date-picker-cells-matrix', 'primitive-calendar-cell', 14]]) {
    const catalog = page.locator(`#${id}`);
    await expect(catalog).toHaveAttribute('data-source-count', String(count));
    await expect(catalog.getByRole('combobox', { name: 'Bộ component', exact: true })).toHaveCount(0);
    const frame = catalog.frameLocator('iframe');
    const cells = frame.locator('[data-variant-id]');
    await expect(cells).toHaveCount(count);
    const ids = await cells.evaluateAll(elements => elements.map(element => element.dataset.variantId));
    expect(ids).toEqual(inventory.variants.filter(variant => variant.group === group).map(variant => variant.id));
    seen.push(...ids);
    const endpoints = frame.locator('.sa-calendar-cell--from:visible,.sa-calendar-cell--to:visible');
    for (const endpoint of await endpoints.all()) { const measured = await circle(endpoint); compact ||= measured.cellHeight < 39; }
  }
  expect(seen).toHaveLength(35); expect(new Set(seen).size).toBe(35);
  expect(compact, 'actual compact row endpoints measured').toBe(true);
});

for (const [index, device] of [[0, 'PC'], [1, 'Mobile']]) test(`${device}: same-day, week-boundary and outside-month ranges keep circular endpoints and correct connectors`, async ({ page }) => {
  await page.setViewportSize({ width: device === 'PC' ? 1440 : 390, height: 950 });
  await page.goto('/components/date-picker/');
  const frame = page.locator('.sa-component-examples > section').nth(index).frameLocator('iframe');
  const trigger = frame.locator('.sa-date-picker__trigger');
  await trigger.click();
  const november = frame.locator('[data-sa-month="2024-11"]');
  const date = value => november.locator(`[data-sa-date="${value}"]`);
  await date('2024-11-12').click();
  await circle(date('2024-11-12'), false);
  await date('2024-11-12').click();
  await circle(date('2024-11-12'), false);
  await frame.locator('[data-sa-apply]').click();
  await expect(trigger).toContainText('12/11/2024 - 12/11/2024');
  await trigger.click();
  await date('2024-11-09').click(); await date('2024-11-11').click();
  await circle(date('2024-11-09'), false);
  await circle(date('2024-11-11'));
  await expect(date('2024-11-10')).toHaveClass(/range-start/);
  await frame.locator('[data-sa-cancel]').click();
  await expect(trigger).toContainText('12/11/2024 - 12/11/2024');
  await trigger.click();
  await date('2024-10-30').click(); await date('2024-11-05').click();
  await circle(date('2024-10-30')); await circle(date('2024-11-05'));
  await expect(date('2024-10-31')).toHaveClass(/range-outside/);
  await expect(date('2024-11-02')).toHaveClass(/range-end/);
  await expect(date('2024-11-03')).toHaveClass(/range-start/);
  await frame.locator('[data-sa-apply]').click();
  await expect(trigger).toContainText('30/10/2024 - 05/11/2024');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});
