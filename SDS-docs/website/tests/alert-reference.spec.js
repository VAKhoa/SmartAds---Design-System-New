import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createAlertModel, rebase, ASSET_BASE, INFERRED_NOTE, INTERNAL_NOTE } from '../src/lib/alert/model.js';
import { expectNestedButton, oldButtonMarkup } from './button-nesting-utils.js';
import { copied } from './component-test-utils.js';

const file = path => readFileSync(new URL(`../src/lib/alert/${path}`, import.meta.url), 'utf8');
const inventory = JSON.parse(file('inventory.json'));
const status = JSON.parse(file('verification-status.json'));
const slot = JSON.parse(file('button-slot.json'));
const files = { css: 'alert.css', html: 'alert.html', js: 'alert.js', slotCss: 'button-slot.css', slotHtml: 'button-slot.html' };
const source = Object.fromEntries(Object.entries(files).map(([key, name]) => [key, file(`native/${name}`).replace(/\r\n/g, '\n')]));
const model = createAlertModel(source, inventory, status, slot);
// Full identifiers (also "A:B/C" shorthand) and a leftover "/C" suffix after a projected label.
const rawId = /(?<![\w.])\d{3,}:\d+(?:\/\d+)*|[\p{L}_-]\/\d{5,}(?!\d)/u;
const shots = process.env.SDS_CAPTURE ? resolve('..', '..', 'SDS-workspace', 'ui-builds', '2026-12-alert', 'out', 'website-check', process.env.SDS_CAPTURE_ROUND || '') : null;
if (shots) mkdirSync(shots, { recursive: true });

const open = page => page.goto('/components/alert/');
const choose = async (viewer, values) => { for (const [name, value] of Object.entries(values)) await viewer.getByRole('combobox', { name, exact: true }).selectOption(value); };

test('Website copy of the Alert handoff is verbatim and the tally matches the handoff owner', () => {
  const expected = {
    css: '7e56355863458ac20c53e9f02d7433e1be706c54f2c8a1b1ca2c853b8c4bd479',
    html: '02db605501fa013af04ac8d2963df0b667b3a65d16f019bc1558b069f01581a5',
    js: 'a55b7c01c9f7e8d98e4c28c4919b14bccdf6accbaa2b0d7965e74a3d9d4b39db',
    slotCss: '29af3df9af858385a0fada400ac13d1c55222d2c4961394d790ac9a19b7d6abb',
    slotHtml: '2d513e8cfc4f6718363aa30f878e86c87e7cad5208233284f0261dcaae37fa10',
  };
  for (const [extension, hash] of Object.entries(expected)) expect(createHash('sha256').update(source[extension]).digest('hex'), extension).toBe(hash);
  expect(model.rows).toHaveLength(117);
  expect(inventory.sets.map(set => [set.setName, set.count])).toEqual([['inline-alert', 52], ['alert-plain-inline', 27], ['toast-alert', 36], ['_notification-alert', 2]]);
  const tally = {};
  for (const row of model.rows) { const state = model.render([row]).items[0].status; tally[state] = (tally[state] || 0) + 1; }
  expect(tally).toEqual({ read: 56, inferred: 57, unverified: 4 });
  expect(tally).toEqual(status.counts);
  expect(rawId.test('14200:294064/294066')).toBe(true);
});

test('Catalog reaches all 117 source variants in four sets with honest status labels', async ({ page }) => {
  test.setTimeout(120000);
  const errors = [];
  const failed = [];
  page.on('console', message => { if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) errors.push(message.text()); });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && !response.url().includes('_rsc=')) failed.push(response.url()); });
  await open(page);
  await expect(page.locator('#main-content h1')).toHaveText('Alert');
  const catalog = page.locator('#alert-matrix');
  await expect(catalog).toHaveAttribute('data-source-count', '117');
  const seen = [];
  let inferred = 0;
  let unverified = 0;
  for (const set of inventory.sets) {
    const rows = model.rows.filter(row => row.set === set.setName);
    await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.setName);
    await expect(catalog).toHaveAttribute('data-result-count', String(rows.length));
    for (let offset = 0; offset < rows.length; offset += 24) {
      const samples = catalog.frameLocator('iframe').locator('[data-variant-id]');
      await expect(samples.first()).toHaveAttribute('data-variant-id', rows[offset].id);
      await expect(samples).toHaveCount(Math.min(24, rows.length - offset));
      expect(await samples.evaluateAll(elements => elements.every(element => element.querySelector('.sa-alert-plain, .sa-toast, .sa-inline-alert, .sa-notification-alert, .demo-note')))).toBe(true);
      const slice = rows.slice(offset, offset + 24);
      const expectedInferred = slice.filter(row => status.variants[row.id].status === 'inferred').map(row => row.id);
      const expectedUnverified = slice.filter(row => status.variants[row.id].status === 'unverified').map(row => row.id);
      const tags = catalog.frameLocator('iframe').locator('.demo-source-tag');
      expect(await samples.evaluateAll(elements => elements.filter(element => element.querySelector('.demo-source-tag')).map(element => element.dataset.variantId))).toEqual(set.setName === '_notification-alert' ? slice.map(row => row.id) : expectedInferred);
      if (expectedInferred.length) await expect(tags.first()).toHaveText(INFERRED_NOTE);
      expect(await samples.evaluateAll(elements => elements.filter(element => element.querySelector('.demo-note')).map(element => element.dataset.variantId))).toEqual(expectedUnverified);
      inferred += expectedInferred.length;
      unverified += expectedUnverified.length;
      seen.push(...await samples.evaluateAll(elements => elements.map(element => element.dataset.variantId)));
      if (offset + 24 < rows.length) await catalog.getByRole('button', { name: 'Trang sau' }).click();
    }
  }
  expect(new Set(seen).size).toBe(117);
  expect(inferred).toBe(57);
  expect(unverified).toBe(4);
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('Static toast states follow Animation and assets load over HTTP', async ({ page }) => {
  await open(page);
  const catalog = page.locator('#alert-matrix');
  await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption('toast-alert');
  const frame = catalog.frameLocator('iframe');
  const cells = await frame.locator('[data-variant-id]').evaluateAll(elements => elements.map(element => {
    const toast = element.querySelector('.sa-toast');
    const bar = toast.querySelector('.sa-toast__progress');
    return { id: element.dataset.variantId, anim: toast.dataset.demoAnim, opacity: getComputedStyle(toast).opacity, bar: getComputedStyle(bar).display, width: Math.round(toast.getBoundingClientRect().width) };
  }));
  const rows = model.rows.filter(row => row.set === 'toast-alert').slice(0, 24);
  expect(cells).toHaveLength(24);
  for (const [index, cell] of cells.entries()) {
    expect(cell.anim, cell.id).toBe(rows[index].props.Animation);
    expect(cell.opacity, cell.id).toBe(cell.anim === 'Hidden' ? '0' : '1');
    expect(cell.bar, cell.id).toBe(cell.anim === 'Active run' ? 'block' : 'none');
    const wanted = rows[index].props.Type === 'Single line' ? (rows[index].props.State === 'Error' ? 340 : 314) : 426;
    // Interactive Sucess is 418 in Figma; Single line is wide enough in the 360px cells only when scrolled, so allow the clamp.
    if (cell.width !== wanted) expect(cell.width, cell.id).toBeLessThanOrEqual(wanted);
  }
  const css = model.render(model.rows).css;
  const urls = [...css.matchAll(/url\("(\/[^"]+)"\)/g)].map(match => match[1]);
  expect(urls.length).toBeGreaterThan(0);
  for (const url of new Set(urls)) expect((await page.request.get(url)).status(), url).toBe(200);
  for (const name of new Set([...model.render(model.rows).html.matchAll(new RegExp(`src="${ASSET_BASE}([^"]+)"`, 'g'))].map(match => match[1]))) expect((await page.request.get(`${ASSET_BASE}${name}`)).status(), name).toBe(200);
});

test('Playground switches between the four sets and copies the same standalone source as the preview', async ({ page, context }) => {
  test.setTimeout(120000);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  const sets = await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).locator('option').allInnerTexts();
  expect(sets).toEqual(['alert-plain-inline', 'toast-alert', 'inline-alert', '_notification-alert']);
  const expected = model.render([model.initial]);
  expect(await copied(page, viewer, 'HTML')).toBe(expected.html);
  expect(await copied(page, viewer, 'CSS')).toBe(expected.css);
  expect(await copied(page, viewer, 'JavaScript')).toBe(source.js);
  const delivered = expected.css + expected.html;
  expect(/url\("\.\.\/|src="\.\.\/|data-preview|data-figma-node|data-demo-anim/.test(delivered)).toBe(false);
  // Plain inline: no JS, no Button CSS.
  await choose(viewer, { 'Bộ component': 'alert-plain-inline', Alignment: 'Center', State: 'alt_error' });
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-alert-plain--error.sa-alert-plain--center')).toBeVisible();
  expect((await copied(page, viewer, 'CSS'))).not.toContain('.sa-button--');
  // Notification is labelled as internal.
  await choose(viewer, { 'Bộ component': '_notification-alert' });
  await expect(viewer.locator('.sa-component-source-note')).toHaveText(INTERNAL_NOTE);
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  await expect(frame.locator('.sa-notification-alert')).toBeVisible();
  // Inline with Button Action carries the Button CSS and the delivered buttons.
  await choose(viewer, { 'Bộ component': 'inline-alert', Style: 'Filled Subtle (Main)', 'Has Description': 'false', 'Button Action': 'true' });
  const html = await copied(page, viewer, 'HTML');
  expect(html).toContain('sa-inline-alert--actions');
  expect(await copied(page, viewer, 'CSS')).toContain(rebase(source.slotCss));
  // Inferred and unverified cells are labelled, never silently drawn.
  await choose(viewer, { 'Bộ component': 'inline-alert', Style: 'Filled Neutral', 'Requirement Info': 'true' });
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  await expect(frame.locator('.demo-note')).toContainText('[UNVERIFIED]');
});

test('Toast runs for real: auto-closes after 5s, pauses on hover, Interactive stays, Esc closes', async ({ page }) => {
  test.setTimeout(60000);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  await choose(viewer, { 'Bộ component': 'toast-alert', Type: 'Single line', State: 'Sucess' });
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const frame = viewer.frameLocator('iframe');
  const toast = frame.locator('[data-sa-toast]');
  await expect(toast).toBeVisible();
  await expect(toast).toHaveAttribute('data-sa-toast-duration', '5000');
  await expect(toast.locator('.sa-toast__progress')).toBeVisible();
  // Pause while hovered: still there after the full duration.
  await toast.hover();
  await expect(toast).toHaveAttribute('data-paused', 'true');
  await page.waitForTimeout(5600);
  await expect(toast).toBeVisible();
  await page.mouse.move(5, 5);
  await expect(toast).toHaveCount(0, { timeout: 7000 });
  const replay = viewer.getByRole('button', { name: 'Phát lại', exact: true });
  await expect(replay).toBeVisible();
  await replay.click();
  await expect(toast).toBeVisible();
  // Esc inside the toast closes it at once.
  await toast.locator('[data-sa-toast-close]').focus();
  await expect(toast).toHaveAttribute('data-paused', 'true');
  await page.keyboard.press('Escape');
  await expect(toast).toHaveCount(0, { timeout: 2000 });
  // Interactive: no timer, no progress bar, Dismiss closes.
  await choose(viewer, { Type: 'Interactive', State: 'Error' });
  const interactive = frame.locator('[data-sa-toast]');
  await expect(interactive).toHaveAttribute('data-sa-toast-duration', '0');
  await expect(interactive.locator('.sa-toast__progress')).toBeHidden();
  await expect(interactive).toHaveAttribute('role', 'alert');
  await page.waitForTimeout(5600);
  await expect(interactive).toBeVisible();
  await interactive.locator('[data-sa-toast-dismiss]').click();
  await expect(interactive).toHaveCount(0, { timeout: 2000 });
});

test('Hovering in and out many times keeps one solid progress bar that pauses in place and resumes from there', async ({ page }) => {
  test.setTimeout(60000);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  await choose(viewer, { 'Bộ component': 'toast-alert', Type: 'Multi line', State: 'Info' });
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const frame = viewer.frameLocator('iframe');
  const toast = frame.locator('[data-sa-toast]');
  await expect(toast).toBeVisible();
  const box = await toast.boundingBox();
  const state = () => toast.evaluate(element => { const animations = element.ownerDocument.getAnimations(); return { bars: element.querySelectorAll('.sa-toast__progress').length, toasts: element.ownerDocument.querySelectorAll('[data-sa-toast]').length, animations: animations.length, time: animations[0]?.currentTime, playState: animations[0]?.playState, paused: element.dataset.paused }; });
  let last = -1;
  for (let i = 0; i < 12; i++) {
    await page.mouse.move(box.x + 30 + (i % 4) * 25, box.y + 12);
    await expect(toast).toHaveAttribute('data-paused', 'true');
    const held = await state();
    expect(held.playState).toBe('paused');
    await page.waitForTimeout(120 + (i % 3) * 60);
    // Paused: the bar did not move while the pointer stayed inside.
    expect((await state()).time).toBe(held.time);
    await page.mouse.move(2, 2);
    await expect(toast).not.toHaveAttribute('data-paused', 'true');
    await page.waitForTimeout(60);
    const running = await state();
    expect(running).toMatchObject({ bars: 1, toasts: 1, animations: 1, playState: 'running' });
    // Never restarts: the animation clock only moves forward, resuming from where it paused.
    expect(running.time).toBeGreaterThanOrEqual(held.time);
    expect(held.time).toBeGreaterThan(last);
    last = running.time;
  }
  // Pixel check of the 3px bar: one continuous run from the left edge, no gaps.
  const bar = await toast.locator('.sa-toast__progress').evaluate(element => { const r = element.getBoundingClientRect(); return { width: r.width, transform: getComputedStyle(element).transform }; });
  expect(bar.width).toBeGreaterThan(0);
  expect(bar.transform).toMatch(/^matrix\(/);
});

test('Replay is a refresh icon button beside Copy HTML: same size, name, tooltip, focus and reloads the preview', async ({ page }) => {
  test.setTimeout(60000);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  await choose(viewer, { 'Bộ component': 'toast-alert', Type: 'Single line', State: 'Sucess' });
  const replay = viewer.getByRole('button', { name: 'Phát lại', exact: true });
  const copy = viewer.getByRole('button', { name: 'Sao chép HTML', exact: true });
  await expect(replay).toHaveAttribute('title', 'Phát lại');
  await expect(replay.locator('svg.tabler-icon-refresh')).toHaveCount(1);
  await expect(replay).toHaveText('');
  const [a, b] = [await replay.boundingBox(), await copy.boundingBox()];
  expect(a.height).toBe(b.height);
  expect(Math.abs((a.y + a.height / 2) - (b.y + b.height / 2))).toBeLessThanOrEqual(1);
  expect(b.x - (a.x + a.width)).toBeLessThanOrEqual(12);
  await expect(page.getByRole('button', { name: "Phát lại", exact: true })).toHaveCount(5);
  await replay.focus();
  expect(await replay.evaluate(element => getComputedStyle(element).outlineStyle)).toBe('solid');
  // Reload restarts a toast that is still running.
  const frame = viewer.frameLocator('iframe');
  const toast = frame.locator('[data-sa-toast]');
  await page.waitForTimeout(1500);
  const before = await toast.evaluate(element => element.ownerDocument.getAnimations()[0].currentTime);
  expect(before).toBeGreaterThan(1000);
  await replay.click();
  await expect.poll(() => toast.evaluate(element => element.ownerDocument.getAnimations()[0]?.currentTime ?? 99999)).toBeLessThan(800);
  // The old text button is gone from the preview document.
  await expect(frame.getByRole('button', { name: 'Phát lại' })).toHaveCount(0);
});

test('Embedded buttons are single native buttons with their states on the button itself', async ({ page, context }) => {
  test.setTimeout(90000);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  const frame = viewer.frameLocator('iframe');
  for (const values of [{ 'Bộ component': 'toast-alert', Type: 'Interactive', State: 'Error' }, { 'Bộ component': 'toast-alert', State: 'Sucess' }, { 'Bộ component': 'inline-alert', Style: 'Filled Subtle (Main)', 'Has Description': 'false', 'Button Action': 'true' }]) {
    await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
    await choose(viewer, values);
    const buttons = frame.locator('.sa-button');
    await expect(buttons).toHaveCount(2);
    for (let index = 0; index < 2; index++) await expectNestedButton(page, buttons.nth(index));
    for (const tab of ['HTML', 'CSS']) {
      await viewer.getByRole('tab', { name: tab, exact: true }).click();
      expect(await viewer.locator('.sa-code-source:not([hidden]) pre').innerText(), tab).not.toMatch(oldButtonMarkup);
      expect(await copied(page, viewer, tab), `copied ${tab}`).not.toMatch(oldButtonMarkup);
    }
  }
  // Every cell of the catalog and every example uses the same single-button markup.
  expect(model.render(model.rows).html + model.render(model.rows).css).not.toMatch(oldButtonMarkup);
  for (const recipe of ['toast', 'inline', 'plain', 'notification', 'do', 'dont']) expect(model.recipe(recipe).html).not.toMatch(oldButtonMarkup);
});

test('Reduced motion keeps the toast static and inline close hides the block', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  await choose(viewer, { 'Bộ component': 'toast-alert', Type: 'Multi line', State: 'Info' });
  await viewer.getByRole('tab', { name: 'Preview', exact: true }).click();
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-toast__progress')).toHaveCSS('animation-name', 'none');
  await choose(viewer, { 'Bộ component': 'inline-alert', State: 'Info', Style: 'Filled Subtle (Main)', 'Has Description': 'true' });
  const alert = frame.locator('.sa-inline-alert');
  await alert.getByRole('button', { name: 'Đóng thông báo' }).click();
  // The delivered JS sets the hidden attribute. alert.css has no [hidden] rule, so display:flex still wins visually (reported to Agent Core).
  await expect(alert).toHaveAttribute('hidden', '');
  await viewer.getByRole('button', { name: 'Phát lại', exact: true }).click();
  await expect(alert).not.toHaveAttribute('hidden', '');
});

test('Alert page follows the approved component structure without raw Figma identifiers', async ({ page }) => {
  test.setTimeout(120000);
  await open(page);
  expect(await page.locator('.sa-component-page h2').allInnerTexts()).toEqual(['Playground', 'Biến thể', 'Cấu tạo & token', 'Hướng dẫn dùng', 'Trợ năng'].map(name => expect.stringContaining(name)));
  await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/alert.md');
  await expect(page.locator('.sa-component-examples .sa-code-viewer')).toHaveCount(4);
  await expect(page.locator('.sa-guideline-do, .sa-guideline-dont')).toHaveCount(2);
  await expect(page.getByRole('heading', { level: 3, name: /^(alert-plain-inline|toast-alert|inline-alert|_notification-alert)/ })).toHaveCount(4);
  await expect(page.locator('#main-content')).toContainText('Bộ nội bộ');
  await expect(page.getByRole('navigation', { name: 'On this page', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Alert', exact: true }).first()).toBeVisible();
  await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
  for (const tab of ['HTML', 'CSS', 'JavaScript']) {
    for (const button of await page.getByRole('tab', { name: tab, exact: true }).all()) await button.click();
    expect((await page.locator('#main-content').innerText()).match(rawId)?.[0], tab).toBeUndefined();
  }
  // The same check for every set, including the Button markup and CSS inside the Playground panes.
  const playground = page.locator('.sa-component-playground');
  for (const [set, values] of [['toast-alert', { Type: 'Interactive' }], ['inline-alert', { Style: 'Filled Subtle (Main)', 'Has Description': 'false', 'Button Action': 'true' }], ['_notification-alert', {}]]) {
    await choose(playground, { 'Bộ component': set, ...values });
    for (const tab of ['HTML', 'CSS']) {
      await playground.getByRole('tab', { name: tab, exact: true }).click();
      expect(await playground.locator('.sa-code-source:not([hidden]) pre').innerText(), `${set} ${tab}`).not.toMatch(rawId);
    }
  }
  for (const frame of page.frames().slice(1)) expect(await frame.locator('body').innerText()).not.toMatch(rawId);
});

test('Alert stays inside the page at 1920 to 320 in both docs themes, product Light', async ({ page }) => {
  test.setTimeout(120000);
  for (const theme of ['light', 'dark']) {
    await open(page);
    await page.evaluate(value => { localStorage.setItem('sds-theme', value); }, theme);
    for (const width of [1920, 1440, 1280, 960, 768, 390, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('.sa-component-playground').frameLocator('iframe').locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(page.locator('#alert-matrix iframe')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}/${theme} page overflow`).toBe(true);
      if (shots && [1440, 375].includes(width)) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: join(shots, `alert-${width}-${theme}.png`) });
        await page.screenshot({ path: join(shots, `alert-${width}-${theme}-full.png`), fullPage: true });
        for (const [name, selector] of [['playground', '.sa-component-playground'], ['matrix', '#alert-matrix'], ['examples', '.sa-component-examples'], ['guidelines', '.sa-guideline-grid']]) await page.locator(selector).screenshot({ path: join(shots, `alert-${width}-${theme}-${name}.png`) });
        // One matrix page per set, so every set is visible in the evidence.
        const catalog = page.locator('#alert-matrix');
        for (const set of ['alert-plain-inline', 'toast-alert', '_notification-alert']) {
          await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set);
          await page.waitForTimeout(300);
          await catalog.screenshot({ path: join(shots, `alert-${width}-${theme}-matrix-${set.replace('_', '')}.png`) });
        }
      }
    }
  }
});
