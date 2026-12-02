import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createButtonRenderer, renderButtonRecipe } from '../src/lib/button-component.js';

const source = JSON.parse(await readFile(new URL('../src/data/button-source.json', import.meta.url), 'utf8'));
const recipes = JSON.parse(await readFile(new URL('../src/data/button-recipes.json', import.meta.url), 'utf8'));
const renderer = createButtonRenderer(source);
const owners = new Map();
for (const family of source.families) {
  const data = family.data || family;
  const roots = new Map(data.variants.map(([id, , index]) => [index, id]));
  data.nodes.forEach((row, index) => owners.set(row[0], row[1] < 0 ? roots.get(index) : owners.get(data.nodes[row[1]][0])));
}
const rare = owners.get('12929:15964');

async function mount(page, result) {
  await page.route('**/__button-native-fixture__', route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!doctype html><html><head><meta charset="utf-8"><style>${result.css}</style></head><body style="margin:32px;font:31px serif">${result.html}</body></html>` }));
  await page.goto('/__button-native-fixture__');
  await page.evaluate(() => document.fonts.ready);
}

test('native Button uses one persistent content through overlapping mouse and keyboard states', async ({ page }) => {
  await page.setViewportSize({ width: 748, height: 900 });
  for (const id of [source.initialId, '4900:2858', rare]) {
    await page.unroute('**/__button-native-fixture__');
    await mount(page, renderer.render(id));
    const button = page.locator('.sa-button');
    const root = button.locator('.sa-button-content > .sa-button-node');
    const before = await button.evaluate(element => {
      window.originalButton = element;
      window.originalContent = element.firstElementChild;
      return { count: element.querySelectorAll('*').length, text: element.textContent, width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height };
    });
    async function invariant(stage) {
      expect(await button.evaluate(element => element === window.originalButton && element.firstElementChild === window.originalContent), `${id} ${stage} identity`).toBe(true);
      await expect(page.locator('button')).toHaveCount(1);
      await expect(button.locator(':scope > .sa-button-content')).toHaveCount(1);
      await expect(button.locator('.sa-button-frame')).toHaveCount(0);
      expect(await button.evaluate(element => element.querySelectorAll('*').length), `${id} ${stage} nodes`).toBe(before.count);
      expect(await button.textContent(), `${id} ${stage} text`).toBe(before.text);
      const bounds = await root.boundingBox();
      expect(bounds.width, `${id} ${stage} width`).toBeCloseTo(before.width, 1);
      expect(bounds.height, `${id} ${stage} height`).toBeCloseTo(before.height, 1);
    }
    await button.hover(); await invariant('hover');
    await page.mouse.down(); await invariant('pointer held');
    await page.mouse.up(); await invariant('pointer up');
    await page.mouse.move(700, 850); await invariant('leave');
    await button.focus(); await invariant('focus');
    await button.hover(); await invariant('focus hover');
    await page.keyboard.down('Space'); await invariant('focus hover Space held');
    await page.keyboard.up('Space'); await invariant('Space up');
    await page.keyboard.press('Enter'); await invariant('Enter');
    await button.evaluate(element => element.blur()); await invariant('blur');
    await button.evaluate(element => { window.clicks = 0; element.addEventListener('click', () => window.clicks++); element.disabled = true; });
    await button.hover({ force: true }); await invariant('disabled hover');
    await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    expect(await page.evaluate(() => window.clicks)).toBe(0);
  }
});

test('replacement labels hug text while keeping measured Figma padding and source matrix exact', async ({ page }) => {
  await mount(page, renderButtonRecipe(renderer, [...recipes.examples[0].items, ...recipes.guidelines.do, ...recipes.guidelines.dont]));
  for (const name of ['Lưu', 'Hủy', 'Lưu thay đổi', 'OK']) {
    const button = page.getByRole('button', { name, exact: true });
    const metrics = await button.evaluate(element => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const text = walker.nextNode();
      const range = document.createRange(); range.selectNodeContents(text);
      const glyph = range.getBoundingClientRect(); const box = element.getBoundingClientRect();
      const slot = text.parentElement.getBoundingClientRect();
      const wrapper = getComputedStyle(text.parentElement.parentElement);
      const root = getComputedStyle(element.querySelector('.sa-button-content > .sa-button-node'));
      return { left: glyph.left - box.left, right: box.right - glyph.right, slot: slot.width, glyph: glyph.width, rootPadding: [root.paddingLeft, root.paddingRight], labelPadding: [wrapper.paddingLeft, wrapper.paddingRight] };
    });
    expect(metrics.left).toBeCloseTo(20, 1);
    expect(metrics.right).toBeCloseTo(20, 1);
    expect(metrics.slot).toBeCloseTo(metrics.glyph, 1);
    expect(metrics.rootPadding).toEqual(['12px', '12px']);
    expect(metrics.labelPadding).toEqual(['8px', '8px']);
  }
  await page.unroute('**/__button-native-fixture__');
  const hover = renderer.statePeers(source.initialId).find(peer => peer.props.State === 'Hover');
  await mount(page, renderer.render(hover.id, { staticState: true }));
  const specimen = page.locator('.sa-button');
  const initial = await specimen.evaluate(element => element.outerHTML);
  await specimen.hover(); await page.mouse.down();
  expect(await specimen.evaluate(element => element.outerHTML)).toBe(initial);
  expect((await specimen.boundingBox()).width).toBeCloseTo(hover.width, 1);
  await page.mouse.up();
});

test('all real native groups compile single content; source data and helper counts remain intact', () => {
  expect(renderer.render(source.initialId, { instanceValues: {}, textSlots: {} })).toEqual(renderer.render(source.initialId));
  const item = recipes.examples[0].items[0];
  expect(renderer.render(item.id, item)).toEqual(renderer.render(item.id, { ...item, instanceValues: Object.fromEntries(Object.entries(item.instanceValues).reverse()) }));
  const seen = new Set(); let native = 0, helpers = 0;
  for (const variant of source.variants) {
    const peers = renderer.statePeers(variant.id);
    if (seen.has(peers[0].id)) continue;
    seen.add(peers[0].id);
    const output = renderer.render(variant.id);
    expect(output.html).not.toContain('sa-button-frame');
    if (variant.props.State) {
      native++;
      expect(output.html.match(/<button\b/g)).toHaveLength(1);
      expect(output.html.match(/class="sa-button-content"/g)).toHaveLength(1);
      expect(output.html).not.toContain('data-sa-preview-state');
    } else { helpers++; expect(output.html).not.toContain('<button'); }
  }
  expect(source.variants).toHaveLength(3045);
  expect(native).toBe(608); expect(helpers).toBe(5);
});
