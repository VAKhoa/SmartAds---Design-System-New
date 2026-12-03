import { test, expect } from '@playwright/test';

async function completePanel(panel, context) {
  const data = await panel.evaluate(element => {
    const rect = node => { const r = node.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
    const pair = element.querySelector('.sa-calendar-panel__calendars');
    const presets = element.querySelector('.sa-calendar-panel__presets');
    const footer = element.querySelector('.sa-calendar-panel__footer');
    const input = element.classList.contains('sa-calendar-panel--input');
    const firstStyle = !element.classList.contains('sa-calendar-panel--style-2');
    return {
      root: rect(element), type: element.dataset.saType, input, firstStyle,
      overflow: element.scrollWidth - element.clientWidth, pair: rect(pair),
      presets: presets && rect(presets), separator: element.querySelector('.sa-calendar-panel__separator')?.getBoundingClientRect().width,
      calendars: [...pair.children].map(calendar => ({ root: rect(calendar), grid: rect(calendar.querySelector('.sa-calendar-panel__grid')), heading: rect(calendar.querySelector('.sa-calendar-panel__heading')), weekdays: [...calendar.querySelectorAll('.sa-calendar-panel__weekday')].map(rect), dates: [...calendar.querySelectorAll('[data-sa-date]')].map(rect) })),
      footer: footer && rect(footer),
      inputs: [...element.querySelectorAll('.sa-calendar-panel__inputs input')].map(field => { const style = getComputedStyle(field); const canvas = element.ownerDocument.createElement('canvas'); const ctx = canvas.getContext('2d'); ctx.font = style.font; return { ...rect(field), textWidth: ctx.measureText(field.value).width, available: field.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) }; }),
      actions: [...element.querySelectorAll('.sa-calendar-panel__action')].map(rect),
    };
  });
  const width = data.input && data.firstStyle ? 625 : 641;
  expect(data.pair.width, `${context} calendar allocation`).toBe(width);
  expect(data.overflow, `${context} hidden internal overflow`).toBeLessThanOrEqual(1);
  expect(data.calendars).toHaveLength(2);
  if (data.presets) {
    expect(data.presets.width, `${context} preset column`).toBe(146);
    const gap = data.type === 'Period months' ? 1 : 0;
    expect(data.pair.left - data.presets.right, `${context} leading divider`).toBe(gap);
    if (gap) expect(data.separator).toBe(1);
  }
  expect(Math.abs(data.pair.right - data.root.right), `${context} complete second calendar`).toBeLessThan(1);
  for (const [index, calendar] of data.calendars.entries()) {
    expect(calendar.root.width).toBe((data.input && data.firstStyle ? 312 : 320) + index);
    expect(calendar.grid.width).toBe(280);
    expect(calendar.weekdays).toHaveLength(7);
    expect(calendar.dates.length).toBeGreaterThanOrEqual(28);
    for (const child of [calendar.grid, calendar.heading, ...calendar.weekdays, ...calendar.dates]) {
      expect(child.left, `${context} calendar ${index} left bound`).toBeGreaterThanOrEqual(calendar.root.left - 0.1);
      expect(child.right, `${context} calendar ${index} right bound`).toBeLessThanOrEqual(calendar.root.right + 0.1);
    }
  }
  if (data.input) {
    expect(data.footer.width, `${context} footer allocation`).toBe(width);
    expect(data.footer.left).toBe(data.pair.left);
    expect(data.inputs).toHaveLength(2);
    expect(data.actions).toHaveLength(2);
    for (const child of [...data.inputs, ...data.actions]) {
      expect(child.left).toBeGreaterThanOrEqual(data.footer.left);
      expect(child.right).toBeLessThanOrEqual(data.footer.right);
      expect(child.bottom).toBeLessThanOrEqual(data.root.bottom + 0.1);
    }
    for (const field of data.inputs) expect(field.textWidth, `${context} date value fits`).toBeLessThanOrEqual(field.available);
  }
}

test('all six full source panels and both PC open variants allocate complete internal columns in catalog', async ({ page }) => {
  await page.goto('/components/date-picker/');
  const catalog = page.locator('#date-picker-panels-matrix');
  const frame = catalog.frameLocator('iframe');
  await frame.locator('body').evaluate(() => document.fonts.ready);
  const panels = frame.locator('.sa-calendar-panel--months,.sa-calendar-panel--period,.sa-calendar-panel--input');
  await expect(panels).toHaveCount(6);
  for (let index = 0; index < 6; index++) await completePanel(panels.nth(index), `catalog full ${index}`);
  const openPc = page.locator('#date-picker-matrix').frameLocator('iframe').locator('.sa-calendar-panel--input:not([hidden])');
  await expect(openPc).toHaveCount(2);
  for (let index = 0; index < 2; index++) await completePanel(openPc.nth(index), `catalog PC ${index}`);
});

test('Playground full styles and live PC examples keep inputs, calendars and footer complete on narrow viewers', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/components/date-picker/');
  const viewer = page.locator('.sa-component-playground');
  await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('primitive-data-picker');
  const frame = viewer.frameLocator('iframe');
  for (const style of ['Style 1', 'Style 2']) {
    await viewer.getByRole('combobox', { name: 'Style title', exact: true }).selectOption(style);
    for (const type of ['Months', 'Period months', style === 'Style 1' ? 'Input Months' : 'Input months']) {
      await viewer.getByRole('combobox', { name: 'Type', exact: true }).selectOption(type);
      await frame.locator('body').evaluate(() => document.fonts.ready);
      await completePanel(frame.locator('.sa-calendar-panel'), `playground ${style}/${type}`);
    }
  }
  for (const [width, theme] of [[1440, 'light'], [390, 'dark']]) {
    await page.setViewportSize({ width, height: 950 });
    await page.evaluate(value => localStorage.setItem('sds-theme', value), theme);
    await page.reload();
    const example = page.locator('.sa-component-examples > section').first().frameLocator('iframe');
    await example.locator('.sa-date-picker__trigger').click();
    await completePanel(example.locator('.sa-calendar-panel'), `live PC ${width}/${theme}`);
    // The second calendar and its date can be reached through the outer stage,
    // while internal allocation remains unchanged.
    await example.locator('[data-sa-date="2024-11-12"]').click();
    await example.locator('[data-sa-date="2024-11-14"]').click();
    await example.locator('[data-sa-apply]').click();
    await expect(example.locator('.sa-date-picker__trigger')).toContainText('12/11/2024 - 14/11/2024');
    const inputExample = page.locator('.sa-component-examples > section').nth(2).frameLocator('iframe');
    await completePanel(inputExample.locator('.sa-calendar-panel'), `input example ${width}/${theme}`);
    await inputExample.locator('[data-sa-range-end]').fill('15/11/2024');
    await inputExample.locator('[data-sa-range-end]').press('Tab');
    await inputExample.locator('[data-sa-apply]').click();
    await expect(inputExample.locator('[data-sa-range-end]')).toHaveValue('15/11/2024');
  }
});
