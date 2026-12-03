import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createButtonGroupModel, rebase, ASSET_BASE, INFERRED_NOTE } from '../src/lib/button-group/model.js';
import { expectNestedButton, oldButtonMarkup } from './button-nesting-utils.js';
import { copied, shown } from './component-test-utils.js';

const file = path => readFileSync(new URL(`../src/lib/button-group/${path}`, import.meta.url), 'utf8');
const inventory = JSON.parse(file('inventory.json'));
const status = JSON.parse(file('verification-status.json'));
const files = { css: 'button-group.css', html: 'button-group.html', js: 'button-group.js', slotCss: 'button-slot.css', slotHtml: 'button-slot.html' };
const source = Object.fromEntries(Object.entries(files).map(([key, name]) => [key, file(`native/${name}`).replace(/\r\n/g, '\n')]));
const model = createButtonGroupModel(source, inventory, status);
// Full identifiers (also "A:B/C" shorthand) and a leftover "/C" suffix after a projected label.
// The suffix needs five digits so that dates such as "dd/mm/2026" do not match.
const rawId = /(?<![\w.])\d{3,}:\d+(?:\/\d+)*|[\p{L}_-]\/\d{5,}(?!\d)/u;
const shots = process.env.SDS_CAPTURE ? resolve('..', '..', 'SDS-workspace', 'ui-builds', '2026-12-button-group', 'out', 'website-check', process.env.SDS_CAPTURE_ROUND || '') : null;
if (shots) mkdirSync(shots, { recursive: true });

const open = page => page.goto('/components/button-group/');
// Empty same-origin document, so the docs app cannot re-render over a fixture.
const blank = async page => { await page.route('**/__blank', route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><html lang="vi"><head></head><body></body></html>' })); await page.goto('/__blank'); };
const choose = async (viewer, values) => { for (const [name, value] of Object.entries(values)) await viewer.getByRole('combobox', { name, exact: true }).selectOption(value); };

test('Website copy of the Button Group handoff is verbatim', () => {
  const expected = {
    css: '4ecfa24cbd406d6e87013495ae9ef16454e43efd5f370335c66dc640a24106fc',
    html: '619c80f18160e038065d14e0a4cbe1bee495b5746e1b454843fcb1ac4b3bf695',
    js: '5cb1dd10447af937c181713f1d624561bb6e2ab4c4a7a175d9e7e19bf24825de',
    slotCss: '885d8078c856b1371fcdd517e21d2723f3c7a051f8d8ba9001661ef6baea55e6',
    slotHtml: 'b04d4a1d062a4ff3fb1faa80df1cdded775bd110761f51d7ce5992721bc3e3d5',
  };
  for (const [extension, hash] of Object.entries(expected)) expect(createHash('sha256').update(source[extension]).digest('hex'), extension).toBe(hash);
  expect(model.rows).toHaveLength(257);
  expect(inventory.sets).toHaveLength(9);
  const tally = {};
  for (const row of model.rows) tally[model.render([row]).items[0].status] = (tally[model.render([row]).items[0].status] || 0) + 1;
  expect(tally).toEqual({ read: 60, inferred: 106, unverified: 88, helper: 3 });
  expect(tally).toEqual(status.counts);
  // Shorthand identifiers are projected completely in the readable code pane.
  expect(rawId.test('14200:294064/294066')).toBe(true);
  expect(rawId.test('mẫu nguồn/294066')).toBe(true);
});

test('Button Group catalog reaches all 257 source variants in nine sets', async ({ page }) => {
  test.setTimeout(120000);
  const errors = [];
  const failed = [];
  // Next.js route prefetches (?_rsc=) 404 on every route of the static preview
  // server; they are unrelated to this page and listed responses cover the rest.
  page.on('console', message => { if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) errors.push(message.text()); });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && !response.url().includes('_rsc=')) failed.push(response.url()); });
  await open(page);
  await expect(page.locator('#main-content h1')).toHaveText('Button Group');
  const catalog = page.locator('#button-group-matrix');
  await expect(catalog).toHaveAttribute('data-source-count', '257');
  await expect(catalog.locator('iframe')).toHaveCount(1);
  const seen = [];
  let inferred = 0;
  for (const set of inventory.sets) {
    const rows = model.rows.filter(row => row.set === set.setName);
    await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.setName);
    await expect(catalog).toHaveAttribute('data-result-count', String(rows.length));
    for (let offset = 0; offset < rows.length; offset += 24) {
      const samples = catalog.frameLocator('iframe').locator('[data-variant-id]');
      await expect(samples.first()).toHaveAttribute('data-variant-id', rows[offset].id);
      await expect(samples).toHaveCount(Math.min(24, rows.length - offset));
      // Every cell holds a native specimen or an explicit source note.
      expect(await samples.evaluateAll(elements => elements.every(element => element.querySelector('.sa-button-group__item, .demo-note')))).toBe(true);
      const expected = rows.slice(offset, offset + 24).filter(row => status.variants[row.id].status === 'inferred').map(row => row.id);
      const tags = catalog.frameLocator('iframe').locator('.demo-source-tag');
      await expect(tags).toHaveCount(expected.length);
      if (expected.length) { await expect(tags.first()).toBeVisible(); await expect(tags.first()).toHaveText(INFERRED_NOTE); }
      expect(await samples.evaluateAll(elements => elements.filter(element => element.querySelector('.demo-source-tag')).map(element => element.dataset.variantId))).toEqual(expected);
      inferred += expected.length;
      seen.push(...await samples.evaluateAll(elements => elements.map(element => element.dataset.variantId)));
      if (offset + 24 < rows.length) await catalog.getByRole('button', { name: 'Trang sau', exact: true }).click();
    }
  }
  expect(new Set(seen).size).toBe(257);
  expect(inferred).toBe(106);
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('Rendered widths follow source metadata and assets load over HTTP', async ({ page }) => {
  const verified = model.rows.filter(row => {
    const item = model.render([row]).items[0];
    return !item.unverified && !item.helper && !(row.set === '_segmented-button-group' && row.props.Slots === 'true') && !(row.set === '_actions Button Group' && row.props.Size === '2xs');
  });
  const rendered = model.render(verified, { staticState: true });
  await blank(page);
  const result = await page.evaluate(async ({ items, css }) => {
    document.body.innerHTML = `<style>${css}</style>${items.map(item => `<div data-row="${item.id}" style="width:max-content">${item.html}</div>`).join('')}`;
    await document.fonts.ready;
    const urls = [...new Set([...css.matchAll(/url\("(\/button-group\/[^"]+)"\)/g)].map(match => match[1]))];
    const statuses = await Promise.all(urls.map(async url => (await fetch(url)).status));
    return { statuses, sizes: [...document.querySelectorAll('[data-row]')].map(node => { const box = node.firstElementChild.getBoundingClientRect(); return [node.dataset.row, box.width, box.height]; }) };
  }, rendered);
  expect(result.statuses.every(status => status === 200)).toBe(true);
  const off = result.sizes.map(([id, width, height]) => { const row = verified.find(item => item.id === id); return { id, set: row.set, name: row.label, width: Math.round(width * 10) / 10, source: row.width, height, sourceHeight: row.height }; })
    .filter(item => Math.abs(item.height - item.sourceHeight) > 0.6 || Math.abs(item.width - item.source) > 1.5);
  test.info().annotations.push({ type: 'size-differences', description: JSON.stringify(off) });
  console.log(`size check: ${verified.length} specimens, differences ${JSON.stringify(off)}`);
  // Browser text rendering stays under 0.6px per cell (up to 2px over three
  // text cells). One source variant differs more and is reported to the handoff
  // owner: the open lg Filter split is 120px in metadata, 123px when closed.
  const toolbars = result.sizes.filter(([id]) => /Type=Group/.test(verified.find(row => row.id === id).label) && verified.find(row => row.id === id).set === '_split-button-group');
  expect(toolbars).toHaveLength(2);
  for (const [, width] of toolbars) expect(Math.abs(width - 286)).toBeLessThanOrEqual(2.5);
  expect(off.filter(item => Math.abs(item.height - item.sourceHeight) > 0.6 || Math.abs(item.width - item.source) > 2).map(item => item.name)).toEqual(['Size=lg, Open=true, Type=Filter']);
});

test('Playground selects real combinations and copies the same standalone source as the preview', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  const expected = model.render([model.initial]);
  expect(await copied(page, viewer, 'HTML')).toBe(shown(expected.html, 'html', 'button-group'));
  expect(await copied(page, viewer, 'CSS')).toBe(shown(expected.css, 'css', 'button-group'));
  expect(await copied(page, viewer, 'JavaScript')).toBe(shown(source.js, 'js', 'button-group'));
  expect(expected.css).toContain(`url("${ASSET_BASE}grid-20.svg")`);
  const delivered = expected.css + expected.html;
  expect(/url\("\.\.\/|src="\.\.\/|data-preview|data-figma-node/.test(delivered)).toBe(false);
  // No Button component selectors or markup: Button Group is standalone.
  expect(/\.sa-button(?![\w-])|\.sa-button-content|class="sa-button[ "]/.test(delivered)).toBe(false);
  await choose(viewer, { 'Bộ component': '_actions Button Group', State: 'Disable', Size: 'sm' });
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-button-group__item')).toBeDisabled();
  await expect(frame.locator('.sa-button-group__item')).toHaveCSS('height', '32px');
  await expect(viewer.getByRole('combobox', { name: 'Size', exact: true })).not.toContainText('xl');
  await choose(viewer, { State: 'Default', 'Icon Position': 'Icon left' });
  const item = frame.locator('.sa-button-group__item');
  await expect(item).toHaveClass(/--icon-start/);
  await item.hover();
  await expect(item).toHaveCSS('background-color', 'rgb(247, 247, 248)');
  await page.mouse.down();
  await expect(item).toHaveCSS('color', 'rgb(4, 136, 69)');
  await page.mouse.up();
});

test('Keyboard focus, expanded toggle and Escape work in preview and in the copied code', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page);
  const example = page.locator('.sa-component-examples .sa-code-viewer').nth(1);
  const frame = example.frameLocator('iframe');
  const main = frame.getByRole('button', { name: 'Archive', exact: true });
  const more = frame.getByRole('button', { name: 'Thêm tùy chọn lưu trữ', exact: true });
  await main.focus();
  await page.keyboard.press('Tab');
  await expect(more).toBeFocused();
  expect(await more.evaluate(element => getComputedStyle(element, '::after').borderTopColor)).toBe('rgb(140, 200, 169)');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await expect(more).toBeFocused();
  await page.keyboard.press('Space');
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'false');

  // The copied HTML + CSS + JavaScript run on a bare page of the same server.
  const html = await copied(page, example, 'HTML');
  await example.getByRole('button', { name: 'Sao chép CSS', exact: true }).click();
  const css = (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
  await example.getByRole('button', { name: 'Sao chép JavaScript', exact: true }).click();
  const js = (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
  expect(js).toBe(source.js);
  await blank(page);
  await page.evaluate(async ({ html, css, js }) => {
    document.head.innerHTML = `<style>${css}</style>`;
    document.body.innerHTML = html;
    const url = URL.createObjectURL(new Blob([js], { type: 'text/javascript' }));
    const module = await import(url);
    module.initButtonGroups(document);
    module.initButtonGroups(document);
  }, { html, css, js });
  const alone = page.getByRole('button', { name: 'Thêm tùy chọn lưu trữ', exact: true });
  await alone.click();
  await expect(alone).toHaveAttribute('aria-expanded', 'true');
  await alone.press('Escape');
  await expect(alone).toHaveAttribute('aria-expanded', 'false');
  expect(await page.locator('.sa-button-group__icon--save').evaluate(element => getComputedStyle(element).maskImage)).toContain(`${ASSET_BASE}save-20.svg`);
});

test('Round 1 fixes: busy and pressed borders, open toggle fill and flipped chevrons', async ({ page }) => {
  await blank(page);
  const find = (set, props) => model.rows.find(row => row.set === set && Object.entries(props).every(([key, value]) => row.props[key] === value));
  const rows = {
    busy: find('_button-group-sync-fetch', { Type: 'Full', State: 'Fetch Loading', Open: 'false' }),
    press: find('_actions Button Group', { Type: 'Action Single', State: 'Press', Size: 'lg' }),
    focus: find('_actions Button Group', { Type: 'Action Single', State: 'Focus', Size: 'lg' }),
    primary: find('_split-button-group-primary', { Type: 'Add Product', Dropdown: 'true' }),
    filter: find('_split-button-group', { Type: 'Filter', Open: 'true', Size: 'lg' }),
  };
  const rendered = model.render(Object.values(rows), { staticState: true });
  await page.evaluate(({ css, cells }) => {
    document.head.innerHTML = '';
    document.body.innerHTML = `<style>${css}</style>${cells.map(([name, html]) => `<div id="${name}" style="width:max-content;margin:16px">${html}</div>`).join('')}`;
  }, { css: rendered.css, cells: Object.keys(rows).map((name, index) => [name, rendered.items[index].html]) });
  const style = (selector, property, pseudo) => page.locator(selector).evaluate((element, [name, part]) => getComputedStyle(element, part)[name], [property, pseudo || null]);
  const busy = '#busy [aria-busy="true"]';
  // C1: the busy cell sits above the group outline and draws all four edges.
  expect(await style(busy, 'zIndex')).toBe('3');
  for (const edge of ['Top', 'Right', 'Bottom', 'Left']) {
    expect(await style(busy, `border${edge}Color`, '::before')).toBe('rgb(4, 136, 69)');
    expect(await style(busy, `border${edge}Width`, '::before')).not.toBe('0px');
  }
  // C2 and the Action Single focus ring.
  const pressed = page.locator('#press .sa-button-group__item');
  await pressed.evaluate(element => element.removeAttribute('data-preview-active'));
  await pressed.hover();
  await page.mouse.down();
  await expect(pressed).toHaveCSS('box-shadow', 'rgb(4, 136, 69) 0px 0px 0px 1px inset');
  await page.mouse.up();
  for (const edge of ['top', 'right', 'bottom', 'left']) expect(await style('#focus .sa-button-group__item', edge, '::after')).toBe('-3px');
  // C4: a real hover on the open toggle keeps the surface-hover fill without overlay.
  const toggle = page.locator('#primary .sa-button-group__item--primary-toggle');
  await toggle.hover();
  await expect(toggle).toHaveCSS('background-color', 'rgb(4, 124, 63)');
  await expect(toggle).toHaveCSS('background-image', 'none');
  // M1: every open toggle flips its image chevron.
  for (const name of ['primary', 'filter']) expect(await style(`#${name} [aria-expanded="true"] > .sa-button-group__img`, 'transform')).toBe('matrix(1, 0, 0, -1, 0, 0)');
});

test('Hover keeps the loading fill and leaves delete and split primary hover fills unchanged', async ({ page }) => {
  await blank(page);
  const find = (set, props) => model.rows.find(row => row.set.trim() === set && Object.entries(props).every(([key, value]) => row.props[key] === value));
  const busyRow = find('_button-group-sync-fetch', { Type: 'Full', State: 'Fetch Loading', Open: 'false' });
  const deleteRow = find('_primitives-single-button-delete', { State: 'Default', Size: 'lg', backgroud: 'false', Nuance: 'Strong' });
  const primaryRow = find('_split-button-group-primary', { State: 'Enable', Type: 'Add Product', Dropdown: 'false' });
  // Native (non static) markup and CSS, so every hover below is a real pointer hover.
  const rendered = model.render([busyRow, deleteRow, primaryRow]);
  await page.evaluate(({ css, cells }) => {
    document.body.innerHTML = `<style>${css} *{transition:none!important}</style>${cells.map((html, index) => `<div id="cell-${index}" style="width:max-content;margin:16px">${html}</div>`).join('')}`;
  }, { css: rendered.css, cells: rendered.items.map(item => item.html) });
  const busy = page.locator('#cell-0 [aria-busy="true"]');
  await busy.hover();
  expect(await busy.evaluate(element => element.matches(':hover'))).toBe(true);
  await expect(busy).toHaveCSS('background-color', 'rgb(244, 255, 244)');
  await expect(busy).toHaveCSS('color', 'rgb(4, 136, 69)');
  expect(await busy.evaluate(element => getComputedStyle(element, '::before').borderTopColor)).toBe('rgb(4, 136, 69)');
  const remove = page.locator('#cell-1 .sa-button-group__item--delete');
  await remove.hover();
  await expect(remove).toHaveCSS('background-color', 'rgba(255, 0, 0, 0.06)');
  const main = page.locator('#cell-2 .sa-button-group__item--primary-main');
  await main.hover();
  await expect(main).toHaveCSS('background-color', 'rgb(4, 124, 63)');
  const toggle = page.locator('#cell-2 .sa-button-group__item--primary-toggle');
  await toggle.hover();
  await expect(toggle).toHaveCSS('background-color', 'rgb(4, 136, 69)');
  await expect(toggle).toHaveCSS('background-image', 'linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1)), none');
});

test('Split Type=Group inserts the delivered Button, stays about 286px wide and copies standalone', async ({ page, context }) => {
  test.setTimeout(60000);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  await choose(viewer, { 'Bộ component': '_split-button-group', Size: 'sm', Type: 'Group' });
  await expect(viewer.locator('.sa-component-source-note')).toHaveCount(0);
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-button')).toBeVisible();
  await expectNestedButton(page, frame.locator('.sa-button'));
  for (const tab of ['HTML', 'CSS']) {
    await viewer.getByRole('tab', { name: tab, exact: true }).click();
    expect(await viewer.locator('.sa-code-source:not([hidden]) pre').innerText(), tab).not.toMatch(oldButtonMarkup);
  }
  const html = await copied(page, viewer, 'HTML');
  const css = await copied(page, viewer, 'CSS');
  expect(html + css).not.toMatch(oldButtonMarkup);
  // The toolbar indents and formats the inserted markup, so whitespace is ignored.
  const flat = text => text.replace(/\s+/g, '');
  expect(flat(html)).toContain(flat(shown(source.slotHtml.trim(), 'html', 'button-group')));
  expect(css.replace(/\s+/g, '')).toContain(shown(rebase(source.slotCss), 'css', 'button-group').replace(/\s+/g, ''));
  const failed = [];
  page.on('response', response => { if (response.status() >= 400 && !response.url().includes('_rsc=')) failed.push(response.url()); });
  await blank(page);
  const result = await page.evaluate(async ({ html, css }) => {
    document.head.innerHTML = `<style>${css}</style>`;
    document.body.innerHTML = html;
    await document.fonts.ready;
    const urls = [...new Set([...css.matchAll(/url\("(\/figma\/button\/[^"]+)"\)/g)].map(match => match[1]))];
    const box = element => { const rect = element.getBoundingClientRect(); return [rect.width, rect.height]; };
    return { urls, statuses: await Promise.all(urls.map(async url => (await fetch(url)).status)), toolbar: box(document.querySelector('.sa-button-group-toolbar')), button: box(document.querySelector('.sa-button')) };
  }, { html, css });
  expect(result.urls.sort()).toEqual([10, 14, 23].map(n => `/figma/button/asset-${n}.svg`));
  expect(result.statuses).toEqual([200, 200, 200]);
  expect(result.button).toEqual([32, 32]);
  expect(Math.abs(result.toolbar[0] - 286)).toBeLessThanOrEqual(2.5);
  expect(result.toolbar[1]).toBe(32);
  expect(failed).toEqual([]);
  // Other combinations do not carry the Button stylesheet; inferred ones are labelled.
  expect(model.render([model.initial]).css).not.toContain('.sa-button--ghost-border');
  await open(page);
  await choose(viewer, { 'Bộ component': '_orientation-button-group', Size: 'md' });
  await expect(viewer.locator('.sa-component-source-note')).toHaveText(INFERRED_NOTE);
  expect(await copied(page, viewer, 'HTML')).not.toContain(INFERRED_NOTE);
});

test('Button Group page follows the approved component structure without raw Figma identifiers', async ({ page }) => {
  await open(page);
  expect(await page.locator('.sa-component-page h2').allInnerTexts()).toEqual(['Playground', 'Biến thể', 'Cấu tạo & token', 'Hướng dẫn dùng', 'Trợ năng'].map(name => expect.stringContaining(name)));
  await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/button-group.md');
  await expect(page.locator('.sa-component-examples .sa-code-viewer')).toHaveCount(3);
  await expect(page.locator('.sa-guideline-do, .sa-guideline-dont')).toHaveCount(2);
  await expect(page.getByRole('heading', { name: /Thuộc tính Figma/ })).toBeVisible();
  await expect(page.locator('.sa-component-metadata, .sa-toc, .sa-mobile-toc')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'On this page', exact: true })).toBeVisible();
  await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
  for (const tab of ['HTML', 'CSS', 'JavaScript']) {
    for (const button of await page.getByRole('tab', { name: tab, exact: true }).all()) await button.click();
    expect((await page.locator('#main-content').innerText()).match(rawId)?.[0], tab).toBeUndefined();
  }
  // Same check with the Split Group source (Button markup and CSS) in the Playground panes.
  const playground = page.locator('.sa-component-playground');
  await choose(playground, { 'Bộ component': '_split-button-group', Size: 'sm', Type: 'Group' });
  for (const tab of ['HTML', 'CSS']) {
    await playground.getByRole('tab', { name: tab, exact: true }).click();
    expect(await playground.locator('.sa-code-source:not([hidden]) pre').innerText(), `group ${tab}`).not.toMatch(rawId);
  }
  for (const frame of page.frames().slice(1)) expect(await frame.locator('body').innerText()).not.toMatch(rawId);
});

test('Button Group stays inside the page at 1440 and 390 in both docs themes, product Light', async ({ page }) => {
  test.setTimeout(90000);
  for (const theme of ['light', 'dark']) {
    await open(page);
    await page.evaluate(value => { localStorage.setItem('sds-theme', value); }, theme);
    for (const width of [1920, 1440, 1280, 960, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('.sa-component-playground').frameLocator('iframe').locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(page.locator('#button-group-matrix iframe')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}/${theme} page overflow`).toBe(true);
      if (shots && [1440, 390].includes(width)) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: join(shots, `button-group-${width}-${theme}.png`) });
        await page.screenshot({ path: join(shots, `button-group-${width}-${theme}-full.png`), fullPage: true });
        for (const [name, selector] of [['playground', '.sa-component-playground'], ['matrix', '#button-group-matrix'], ['examples', '.sa-component-examples'], ['guidelines', '.sa-guideline-grid']]) await page.locator(selector).screenshot({ path: join(shots, `button-group-${width}-${theme}-${name}.png`) });
      }
    }
  }
});
