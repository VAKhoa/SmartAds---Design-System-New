import { test, expect } from '@playwright/test';

const PAGES = ['button', 'button-group', 'alert', 'avatar', 'checkbox', 'radio-button', 'date-picker', 'label'];

async function centeredOrReachable(stage, context) {
  await expect(stage.locator(':scope > .demo-specimen')).toHaveCount(1);
  const metrics = await stage.evaluate(element => {
    element.scrollLeft = 0; element.scrollTop = 0;
    const specimen = element.querySelector(':scope > .demo-specimen');
    const area = element.getBoundingClientRect();
    const rect = specimen.getBoundingClientRect();
    const style = getComputedStyle(element);
    const left = area.left + parseFloat(style.paddingLeft);
    const top = area.top + parseFloat(style.paddingTop);
    const width = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const height = element.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const start = { x: rect.left - left, y: rect.top - top, w: rect.width, h: rect.height, width, height };
    element.scrollLeft = element.scrollWidth; element.scrollTop = element.scrollHeight;
    const end = specimen.getBoundingClientRect();
    return { start, end: { right: end.right, bottom: end.bottom, areaRight: area.left + element.clientWidth, areaBottom: area.top + element.clientHeight }, scrollX: element.scrollLeft, scrollY: element.scrollTop };
  });
  const { start, end } = metrics;
  if (start.w <= start.width + 1) expect(Math.abs(start.x - (start.width - start.w) / 2), `${context} center x`).toBeLessThanOrEqual(1);
  else { expect(start.x, `${context} left reachable`).toBeGreaterThanOrEqual(-1); expect(end.right, `${context} right reachable`).toBeLessThanOrEqual(end.areaRight + 1); }
  if (start.h <= start.height + 1) expect(Math.abs(start.y - (start.height - start.h) / 2), `${context} center y`).toBeLessThanOrEqual(1);
  else { expect(start.y, `${context} top reachable`).toBeGreaterThanOrEqual(-1); expect(end.bottom, `${context} bottom reachable`).toBeLessThanOrEqual(end.areaBottom + 1); }
}

for (const slug of PAGES) test(`${slug}: shared preview centers fitting outer specimens and safely scrolls larger ones`, async ({ page }) => {
  test.setTimeout(90000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [width, theme] of [[1440, 'light'], [390, 'dark']]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto(`/components/${slug}/`);
    await page.evaluate(value => localStorage.setItem('sds-theme', value), theme);
    await page.reload();
    const box = page.locator('.sa-playground-box');
    const main = box.frameLocator('iframe');
    await main.locator('body').evaluate(() => document.fonts.ready);
    await centeredOrReachable(main.locator('.demo-stage'), `${slug}/${width}/playground`);
    // The approved properties and formatted-code layout is retained.
    await expect(box.locator('.sa-playground-main > .sa-component-controls')).toHaveCount(1);
    expect((await box.locator('.sa-code-source:not([hidden])').boundingBox()).height).toBe(240);
    await expect(box.getByRole('button', { name: 'Copy code', exact: true })).toHaveCount(1);
    await expect(box.getByRole('button', { name: /Xem song song|Xem từng tab/ })).toHaveCount(0);
    const example = page.locator('.sa-component-examples iframe').first().contentFrame();
    await example.locator('body').evaluate(() => document.fonts.ready);
    await centeredOrReachable(example.locator('.demo-stage'), `${slug}/${width}/example`);
    const matrix = page.locator('.sa-component-matrix iframe').first().contentFrame();
    await matrix.locator('body').evaluate(() => document.fonts.ready);
    await centeredOrReachable(matrix.locator('.demo-stage').first(), `${slug}/${width}/matrix`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${slug}/${width} page overflow`).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('Date Picker keeps its icon right through live/static states and its source panel right-aligned', async ({ page }) => {
  await page.goto('/components/date-picker/');
  const box = page.locator('.sa-playground-box');
  const frame = box.frameLocator('iframe');
  const trigger = frame.locator('.sa-date-picker__trigger');
  const iconRight = button => button.evaluate(element => { const label = element.querySelector('span').getBoundingClientRect(); const icon = element.querySelector('img').getBoundingClientRect(); return { labelRight: label.right, iconLeft: icon.left, width: element.getBoundingClientRect().width }; });
  await trigger.hover(); expect((await iconRight(trigger)).iconLeft).toBeGreaterThanOrEqual((await iconRight(trigger)).labelRight - 1);
  await trigger.focus(); expect((await iconRight(trigger)).iconLeft).toBeGreaterThanOrEqual((await iconRight(trigger)).labelRight - 1);
  await trigger.click();
  await centeredOrReachable(frame.locator('.demo-stage'), 'Date Picker expanded composite');
  const alignment = await frame.locator('.sa-date-picker').evaluate(element => ({ trigger: element.querySelector('button').getBoundingClientRect().right, panel: element.querySelector('.sa-calendar-panel').getBoundingClientRect().right }));
  expect(Math.abs(alignment.trigger - alignment.panel)).toBeLessThan(1);
  await frame.locator('[data-sa-apply]').click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  const catalog = page.locator('#date-picker-matrix').frameLocator('iframe');
  for (const state of ['Hover', 'Focus', 'Press']) {
    const cell = catalog.locator(`[data-sa-static-state="${state}"] .sa-date-picker__trigger`);
    const metric = await iconRight(cell);
    expect(metric.iconLeft, state).toBeGreaterThanOrEqual(metric.labelRight - 1);
    expect(metric.width, state).toBe(214);
  }
});
