import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parseDate, moveDate, moveMonth } from '../src/lib/date-picker/native/date-picker.js';
import { createDatePickerModel } from '../src/lib/date-picker/model.js';
import { copied, shown } from './component-test-utils.js';

const read = name => readFileSync(new URL(`../src/lib/date-picker/${name}`, import.meta.url), 'utf8');
const source = { css: read('native/date-picker.css'), js: read('native/date-picker.js') };
const inventory = JSON.parse(read('inventory.json'));
const model = createDatePickerModel(source, inventory);
const rawId = /(?<![\w.])\d{3,}:\d+(?:\/\d+)*|VariableID:|node-\d{3,}_\d+/;

test('calendar arithmetic validates real dates, leap days and month/year boundaries', () => {
  expect(parseDate('2024-02-29')).not.toBeNull();
  expect(parseDate('2023-02-29')).toBeNull();
  expect(parseDate('2024-02-31')).toBeNull();
  expect(moveDate('2024-02-28', 1)).toBe('2024-02-29');
  expect(moveDate('2024-12-31', 1)).toBe('2025-01-01');
  expect(moveMonth('2024-01-31', 1)).toBe('2024-02-29');
  expect(moveMonth('2024-02-29', 12)).toBe('2025-02-28');
  expect(model.rows).toHaveLength(35);
  expect(model.rows.reduce((groups, row) => ({ ...groups, [row.set]: (groups[row.set] || 0) + 1 }), {})).toEqual({ '_date-picker': 11, 'primitive-data-picker': 10, 'primitive-calendar-cell': 14 });
  expect(model.render(model.rows).html + source.css + source.js).not.toMatch(rawId);
  const approved = new Set(JSON.parse(read('token-contract.json')).tokens.filter(token => token.use === 'approved-token').map(token => token.snapshot.css));
  for (const match of source.css.matchAll(/var\((--sa-[\w-]+)/g)) expect(approved.has(match[1]), match[1]).toBe(true);
  const assets = { 'chevron-plain.svg': '0162e3dbec7641843a78b344a9986f30731a2e5ad44a4fc5e0bcac11dffbd7c7', 'chevron-outlined.svg': 'e1b1cccf062ef07f7e47dab913b1d6b11239c7be9788aaab276304534da27035', 'arrow-right.svg': 'ab529d7208706f87d9221d7f212136cb3e3a39d838ac77b9245ca63314f0aca9', 'calendar.svg': 'd15bd8d9e083954a16a97b57df3eea4d19e890f11070678c6a68de56993ef739', 'calendar-green.svg': 'dea627aae3b72cb23d164d0894428b3c3faadda66299fe4cc6da5cd9a2188e1f' };
  for (const [file, hash] of Object.entries(assets)) expect(createHash('sha256').update(readFileSync(new URL(`../public/date-picker/assets/${file}`, import.meta.url))).digest('hex'), file).toBe(hash);
});

test('panel inputs reject invalid dates and reversed ranges; month chooser preserves native focus', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/components/date-picker/');
  const viewer = page.locator('.sa-component-playground');
  await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('primitive-data-picker');
  const frame = viewer.frameLocator('iframe');
  await viewer.getByRole('combobox', { name: 'Type', exact: true }).selectOption('Input Months');
  const start = frame.locator('[data-sa-range-start]');
  await start.fill('31/02/2024'); await start.press('Tab');
  await expect(start).toHaveAttribute('aria-invalid', 'true');
  await frame.locator('[data-sa-apply]').click();
  await expect(start).toBeFocused();
  await frame.locator('[data-sa-cancel]').click();
  await expect(start).toHaveValue('26/10/2024');
  await expect(start).not.toHaveAttribute('aria-invalid', 'true');
  await start.fill('01/11/2024'); await start.press('Tab');
  await expect(start).not.toHaveAttribute('aria-invalid', 'true');
  const end = frame.locator('[data-sa-range-end]');
  await end.fill('31/10/2024'); await end.press('Tab');
  await expect(end).toHaveAttribute('aria-invalid', 'true');
  await end.fill('05/11/2024'); await end.press('Tab');
  await expect(end).not.toHaveAttribute('aria-invalid', 'true');
  await viewer.getByRole('combobox', { name: 'Type', exact: true }).selectOption('Year');
  await expect(frame.locator('[data-sa-select-month="11"]')).toHaveAttribute('aria-pressed', 'true');
  await frame.locator('[data-sa-nav="1"]').click();
  await expect(frame.locator('.sa-calendar-panel__heading')).toHaveText('2025');
  await frame.locator('[data-sa-select-month="2"]').click();
  await expect(frame.locator('[data-sa-select-month="2"]')).toHaveClass(/month-selected/);
  await expect(frame.locator('[data-sa-select-month="2"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(frame.locator('[data-sa-select-month="11"]')).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});

test('Date Picker route, source link, sidebar and all 35 catalog records use the shared workbench', async ({ page }) => {
  await page.goto('/components/date-picker/');
  await expect(page.locator('#main-content h1')).toHaveText('Date Picker');
  await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/date-picker.md');
  await expect(page.getByRole('link', { name: 'Date Picker', exact: true }).first()).toBeVisible();
  for (const [set, count, id] of [['_date-picker', 11, 'date-picker-matrix'], ['primitive-data-picker', 10, 'date-picker-panels-matrix'], ['primitive-calendar-cell', 14, 'date-picker-cells-matrix']]) {
    const catalog = page.locator(`#${id}`);
    await expect(catalog).toHaveAttribute('data-source-count', String(count));
    await expect(catalog.frameLocator('iframe').locator('[data-variant-id]')).toHaveCount(count);
    if (set === '_date-picker') {
      const measurements = await catalog.frameLocator('iframe').locator('[data-variant-id]').evaluateAll(elements => elements.map(element => ({ id: element.dataset.variantId, width: element.querySelector('.sa-date-picker__trigger').getBoundingClientRect().width })));
      for (const actual of measurements) expect(actual.width).toBe(model.rows.find(row => row.id === actual.id).width);
    }
    if (set === 'primitive-data-picker') {
      const measurements = await catalog.frameLocator('iframe').locator('[data-variant-id]').evaluateAll(elements => elements.map(element => { const rect = element.querySelector('.sa-calendar-panel').getBoundingClientRect(); return { id: element.dataset.variantId, width: rect.width, height: rect.height }; }));
      for (const actual of measurements) {
        const expected = model.rows.find(row => row.id === actual.id);
        expect(actual.width, expected.label).toBe(expected.width);
        expect(Math.abs(actual.height - expected.height), expected.label).toBeLessThan(1);
      }
    }
  }
  await expect(page.locator('.sa-guideline-do,.sa-guideline-dont')).toHaveCount(2);
});

test('copied source equals native preview source and readable panes hide source identifiers', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/date-picker/');
  const viewer = page.locator('.sa-component-playground');
  const expected = model.render([model.initial]);
  expect(await copied(page, viewer, 'HTML')).toBe(shown(expected.html, 'html', 'date-picker'));
  expect(await copied(page, viewer, 'CSS')).toBe(shown(expected.css, 'css', 'date-picker'));
  expect(await copied(page, viewer, 'JavaScript')).toBe(shown(source.js, 'js', 'date-picker'));
  for (const tab of ['HTML', 'CSS', 'JavaScript']) {
    await viewer.getByRole('tab', { name: tab, exact: true }).click();
    expect(await viewer.locator('.sa-code-source:not([hidden]) pre').innerText()).not.toMatch(rawId);
  }
  await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
  expect(await page.locator('#main-content').innerText()).not.toMatch(rawId);
});

test('standalone native picker selects ranges, applies, cancels and returns keyboard focus', async ({ page }) => {
  await page.goto('/date-picker/');
  const picker = page.locator('[data-sa-date-picker]').first();
  const trigger = picker.locator('.sa-date-picker__trigger');
  await trigger.focus(); await page.keyboard.press('ArrowDown');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(picker.locator('[data-sa-date="2024-10-27"]')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(picker.locator('[data-sa-date="2024-10-28"]')).toBeFocused();
  await page.keyboard.press('PageDown');
  await expect(picker.locator('[data-sa-date="2024-11-28"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused(); await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.click();
  await picker.locator('[data-sa-date="2024-11-12"]').click();
  await picker.locator('[data-sa-date="2024-11-08"]').click();
  await picker.locator('[data-sa-apply]').click();
  await expect(trigger).toContainText('08/11/2024 - 12/11/2024');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await picker.locator('[data-sa-date="2024-11-20"]').click();
  await picker.locator('[data-sa-cancel]').click();
  await expect(trigger).toContainText('08/11/2024 - 12/11/2024');
  await trigger.click(); await page.locator('h1').click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[data-sa-date-picker]').nth(1).locator('.sa-date-picker__trigger')).toContainText('Select dates');
});

test('Date Picker keeps Product Light inside both docs themes and bounded responsive layouts', async ({ page }) => {
  for (const theme of ['light', 'dark']) {
    await page.goto('/components/date-picker/');
    await page.evaluate(value => localStorage.setItem('sds-theme', value), theme);
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 950 });
      await page.goto('/components/date-picker/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const frame = page.locator('.sa-component-playground').frameLocator('iframe');
      await expect(frame.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await frame.locator('.sa-date-picker__trigger').click();
      await expect(frame.locator('.sa-calendar-panel')).toBeVisible();
      const reach = await frame.locator('.demo-stage').evaluate(stage => {
        stage.scrollLeft = stage.scrollWidth;
        const panel = stage.querySelector('.sa-calendar-panel').getBoundingClientRect();
        return { panelRight: panel.right, stageRight: stage.getBoundingClientRect().right, scrollable: stage.scrollWidth > stage.clientWidth, scrolled: stage.scrollLeft };
      });
      expect(reach.panelRight).toBeLessThanOrEqual(reach.stageRight);
      if (reach.scrollable) expect(reach.scrolled).toBeGreaterThan(0);
      await frame.locator('[data-sa-apply]').click();
      await expect(frame.locator('.sa-calendar-panel')).toBeHidden();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});
