import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createButtonRenderer, renderButtonRecipe } from '../src/lib/button-component.js';
import { copied, shown } from './component-test-utils.js';
import { propertyLabel } from '../src/lib/figma-presentation.js';

const source = JSON.parse(await readFile(new URL('../src/data/button-source.json', import.meta.url), 'utf8'));
const recipes = JSON.parse(await readFile(new URL('../src/data/button-recipes.json', import.meta.url), 'utf8'));
const native = createButtonRenderer(source);
const sameIds = ids => [...ids].sort();
// Next's JSON serialization can change the last double bit of Figma float32
// colours (235.0000011920929 vs 235.00000119209287). Compare CSS structure at
// 14 significant digits; selectors, units, variables and asset URLs stay exact.
const cssWithoutDoubleNoise = css => css.replace(/-?\d+\.\d+(?:e[+-]?\d+)?/gi, value => Number(value).toPrecision(14));

test('Button catalog reaches all 3045 exact IDs while rendering at most 24 specimens in one matrix iframe', async ({ page }) => {
  test.setTimeout(180000);
  await page.goto('/components/button/');
  await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
  const catalog = page.locator('#button-matrix');
  await expect(catalog).toHaveAttribute('data-source-count', '3045');
  await expect(catalog.locator('iframe')).toHaveCount(1);
  const seen = [];
  for (const set of source.sets) {
    const rows = source.variants.filter(row => row.setId === set.id);
    await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.name);
    await expect(catalog).toHaveAttribute('data-result-count', String(rows.length));
    for (let offset = 0; offset < rows.length; offset += 24) {
      const frame = catalog.frameLocator('iframe');
      const samples = frame.locator('[data-variant-id]');
      await expect(samples.first()).toHaveAttribute('data-variant-id', rows[offset].id);
      await expect(samples).toHaveCount(Math.min(24, rows.length - offset));
      seen.push(...await samples.evaluateAll(elements => elements.map(element => element.dataset.variantId)));
      if (offset + 24 < rows.length) await catalog.getByRole('button', { name: 'Trang sau', exact: true }).click();
    }
    await expect(catalog.getByRole('button', { name: 'Trang sau', exact: true })).toBeDisabled();
  }
  expect(sameIds(seen)).toEqual(sameIds(source.variants.map(row => row.id)));
  expect(new Set(seen).size).toBe(3045);
  await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('');
  const query = catalog.getByRole('searchbox', { name: 'Tìm biến thể', exact: true });
  const last = source.variants.at(-1);
  await query.fill(last.id);
  await expect(catalog).toHaveAttribute('data-result-count', '1');
  await expect(catalog.frameLocator('iframe').locator('[data-variant-id]')).toHaveAttribute('data-variant-id', last.id);
  await query.fill('no-such-figma-variant');
  await expect(catalog.locator('iframe')).toHaveCount(0);
  await expect(catalog.getByText('Không có biến thể khớp bộ lọc.', { exact: true })).toBeVisible();
  await catalog.getByRole('button', { name: 'Xóa bộ lọc', exact: true }).click();
  await expect(catalog).toHaveAttribute('data-result-count', '3045');
});

test('Button controls select only real combinations, preserve Figma names and copy the canonical native source', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/button/');
  const viewer = page.locator('.sa-component-playground');
  const initial = source.variants.find(row => row.id === source.initialId);
  const expected = native.render(initial.id);
  expect(cssWithoutDoubleNoise(await copied(page, viewer, 'CSS'))).toBe(cssWithoutDoubleNoise(shown(expected.css, 'css', 'button')));
  expect(await copied(page, viewer, 'HTML')).toBe(shown(expected.html, 'html', 'button'));
  expect(expected.css).toContain('var(--sa-typography-family-display');
  expect(expected.css).toContain('@font-face');
  expect(expected.html).not.toContain('data-sa-preview-state');
  expect(expected.html).not.toContain('<svg');
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-button')).not.toHaveAttribute('data-sa-preview-state');
  await expect(frame.locator('.sa-button > .sa-button-content')).toHaveCount(1);
  const live = frame.locator('.sa-button');
  const liveWidth = (await live.boundingBox()).width;
  await live.hover();
  await page.mouse.down();
  expect((await live.boundingBox()).width).toBeCloseTo(liveWidth, 1);
  await expect(live.locator('.sa-button-content')).toHaveCount(1);
  await expect(live.locator('.sa-button-frame')).toHaveCount(0);
  await page.mouse.up();
  const properties = native.booleanProperties(initial.id);
  const property = properties.find(item => item.supported && item.value);
  await viewer.getByRole('combobox', { name: propertyLabel(property.name), exact: true }).selectOption('false');
  for (const id of property.nodeIds) await expect(frame.locator(`[data-sa-node="${id}"]`)).toHaveCount(0);
  expect(await copied(page, viewer, 'HTML')).toBe(shown(native.render(initial.id, { instanceValues: { [property.name]: false } }).html, 'html', 'button'));

  // Errror has lg/md source rows; a set-level xs option does not imply every
  // Type × Size combination exists. Pick an actual tuple from the inventory.
  const target = source.variants.find(row => row.set === 'button-state' && row.props.Type === 'Errror' && row.props.State === 'Focus');
  expect(target).toBeDefined();
  await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('button-state');
  for (const field of ['State', 'Size', 'Icon Position', 'Type']) await viewer.getByRole('combobox', { name: field, exact: true }).selectOption(target.props[field]);
  await expect(viewer.getByRole('combobox', { name: 'Size', exact: true })).not.toContainText('sm');
  expect(await copied(page, viewer, 'HTML')).toBe(shown(native.render(target.id).html, 'html', 'button'));
  expect(cssWithoutDoubleNoise(await copied(page, viewer, 'CSS'))).toBe(cssWithoutDoubleNoise(shown(native.render(target.id).css, 'css', 'button')));
});

test('Button examples use the same native markup and keep descriptive accessible names', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/button/');
  const examples = page.locator('.sa-component-examples .sa-code-viewer');
  await expect(examples).toHaveCount(2);
  const frame = examples.first().frameLocator('iframe');
  await expect(frame.getByRole('button', { name: 'Lưu', exact: true })).toHaveCount(1);
  await expect(frame.getByRole('button', { name: 'Hủy', exact: true })).toHaveCount(1);
  const html = await copied(page, examples.first(), 'HTML');
  expect(await frame.locator('body > div').last().evaluate(element => element.outerHTML)).toBe(html);
  const cssCopy = examples.first().getByRole('button', { name: 'Sao chép CSS', exact: true });
  await cssCopy.focus();
  await page.keyboard.press('Enter');
  await expect(examples.first().locator('.sa-code-viewer-notice')).toContainText('Copied! CSS');
  const css = await page.evaluate(() => navigator.clipboard.readText());
  const recipe = renderButtonRecipe(native, recipes.examples[0].items);
  expect(cssWithoutDoubleNoise(css.replace(/\r\n/g, '\n'))).toBe(cssWithoutDoubleNoise(recipe.css));
  expect(css).toContain('@font-face');
  for (const item of recipes.examples[0].items) expect(html).toContain(`data-sa-variant="${item.id}"`);
  await expect(examples.nth(1).frameLocator('iframe').getByRole('button', { name: 'Quay lại (ví dụ minh họa)', exact: true })).toHaveCount(1);
  await expect(page.locator('.sa-guideline-do, .sa-guideline-dont')).toHaveCount(2);
});

test('Button preserves product Light, source links, right PageToc and responsive page bounds in both docs themes', async ({ page }) => {
  for (const theme of ['light', 'dark']) {
    await page.goto('/components/button/');
    await page.evaluate(value => { localStorage.setItem('sds-theme', value); document.documentElement.dataset.theme = value; }, theme);
    for (const width of [1920, 1440, 1280, 960, 768, 748, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/button.md');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}/${theme} page overflow`).toBe(true);
      const body = page.locator('.sa-component-playground').frameLocator('iframe').locator('body');
      await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      const toc = page.getByRole('navigation', { name: 'On this page', exact: true });
      if (width >= 1280) await expect(toc).toBeVisible(); else await expect(toc).toBeHidden();
      await expect(page.locator('.sa-mobile-toc, .sa-toc, .sa-component-metadata')).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Tìm kiếm tài liệu', exact: true })).toBeVisible();
      if (width === 320) {
        const viewers = page.locator('.sa-component-examples .sa-code-viewer');
        for (let index = 0; index < await viewers.count(); index++) {
          const viewer = viewers.nth(index);
          await viewer.getByRole('tab', { name: 'HTML', exact: true }).click();
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${theme} expanded HTML ${index}`).toBe(true);
          const code = viewer.locator('.sa-code-source:not([hidden]) pre');
          expect(await code.evaluate(element => element.scrollWidth > element.clientWidth), `${theme} code keeps its own horizontal scroll`).toBe(true);
          const copy = viewer.getByRole('button', { name: 'Sao chép CSS', exact: true });
          const bounds = await copy.boundingBox();
          expect(bounds.x, `${theme} CSS copy left`).toBeGreaterThanOrEqual(0);
          expect(bounds.x + bounds.width, `${theme} CSS copy right`).toBeLessThanOrEqual(width);
        }
      }
      if ([1440, 390].includes(width)) await page.screenshot({ path: `test-results/button-${width}-${theme}.png` });
    }
  }
});
