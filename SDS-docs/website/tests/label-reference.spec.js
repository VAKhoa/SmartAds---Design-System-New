import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createLabelModel, BADGE_NOTE, ASSET_BASE } from '../src/lib/label/model.js';

const file = path => readFileSync(new URL(`../src/lib/label/${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const inventory = JSON.parse(file('inventory.json'));
const status = JSON.parse(file('verification-status.json'));
const source = { css: file('native/label.css'), js: file('native/label.js'), avatarCss: file('native/avatar.css') };
const model = createLabelModel(source, inventory, status);
const shots = process.env.SDS_CAPTURE ? resolve('..', '..', 'SDS-workspace', 'ui-builds', '2026-12-label', 'out', 'website-check') : null;
if (shots) mkdirSync(shots, { recursive: true });

const open = page => page.goto('/components/label/');
const choose = async (viewer, values) => { for (const [name, value] of Object.entries(values)) await viewer.getByRole('combobox', { name, exact: true }).selectOption(value); };
const matches = (markup, pattern) => (markup.match(pattern) || []).length;

test('Website copy of the Label handoff is verbatim and covers 72 read variants', () => {
  const expected = {
    css: '152a36a4d3ed6269bb26819bd0b5f7ac839e4ac4007e40cb02450635b4830877',
    js: '6a83d9561eb6670c24931d8ca973bdc65d2343d89830a52c9e1037f3ec10b4f4',
    avatarCss: '3a9477813bb764a9ace34448195c62a86a89f550712f173748c48f2e33b0f188',
  };
  const raw = { css: 'label.css', js: 'label.js', avatarCss: 'avatar.css' };
  for (const [key, hash] of Object.entries(expected)) expect(createHash('sha256').update(readFileSync(new URL(`../src/lib/label/native/${raw[key]}`, import.meta.url))).digest('hex'), key).toBe(hash);
  expect(model.rows).toHaveLength(72);
  expect(inventory.sets.map(set => set.count).reduce((a, b) => a + b, 0)).toBe(72);
  expect(status.counts.read).toBe(72);
});

test('Each temporary badge and each avatar is exactly one element', () => {
  for (const row of model.rows) {
    const { html } = model.render([row]);
    const badges = matches(html, /sa-label__badge--draft(?![-\w])/g);
    expect(matches(html, /<span class="sa-label__badge /g), row.label).toBe(badges);
    if (row.set === '_content-label' && row.props.label.startsWith('Avatar')) {
      expect(matches(html, /class="sa-avatar /g), row.label).toBe(1);
      expect(html).not.toMatch(/sa-avatar-frame|data-sa-state/);
    } else expect(matches(html, /class="sa-avatar /g), row.label).toBe(0);
  }
  const badged = model.rows.find(row => row.set === '_content-label' && row.props.label === 'Title & Badge');
  expect(matches(model.render([badged], { instanceValues: { badge: true, title: false } }).html, /<span class="sa-label__badge /g)).toBe(1);
});

test('Sidebar places Label right after Input and the page shows no Figma identifiers', async ({ page }) => {
  test.setTimeout(90000);
  const errors = [];
  const failed = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && !response.url().includes('_rsc=')) failed.push(response.url()); });
  await open(page);
  await expect(page.locator('#main-content h1')).toHaveText('Label');
  const titles = await page.locator('.sa-sidebar a').evaluateAll(links => links.map(link => link.querySelector('span')?.textContent.trim() || link.textContent.trim()));
  const at = titles.findIndex(title => title.startsWith('Input'));
  expect(titles[at + 1]).toMatch(/^Label/);
  await expect(page.getByRole('heading', { level: 3, name: /^(primitive-label|_content-label|_count-character|_hint-text|_password-strength)/ })).toHaveCount(5);
  await expect(page.locator('#main-content')).toContainText('bộ nội bộ');
  await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
  const text = async () => (await Promise.all(page.frames().map(frame => frame.locator('body').innerText()))).join('\n');
  // Times such as the footer's "last update" are two digits; Figma identifiers have three or more.
  const identifier = /\d{3,}:\d+/;
  const viewer = page.locator('.sa-component-playground');
  for (const set of inventory.sets) {
    await choose(viewer, { 'Bộ component': set.setName });
    for (const tab of ['HTML', 'CSS', 'JavaScript']) {
      await viewer.getByRole('tab', { name: tab, exact: true }).click();
      expect((await text()).match(identifier)?.[0], `${set.setName} ${tab}`).toBeUndefined();
    }
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('Catalog reaches all 72 variants and labels temporary badges and internal sets', async ({ page }) => {
  test.setTimeout(90000);
  await open(page);
  const catalog = page.locator('#label-matrix');
  await expect(catalog).toHaveAttribute('data-source-count', '72');
  const seen = [];
  for (const set of inventory.sets) {
    const rows = model.rows.filter(row => row.set === set.setName);
    await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.setName);
    await expect(catalog).toHaveAttribute('data-result-count', String(rows.length));
    const samples = catalog.frameLocator('iframe').locator('[data-variant-id]');
    await expect(samples.first()).toHaveAttribute('data-variant-id', rows[0].id);
    await expect(samples).toHaveCount(Math.min(24, rows.length));
    seen.push(...await samples.evaluateAll(elements => elements.map(element => element.dataset.variantId)));
    expect(await samples.evaluateAll(elements => elements.filter(element => element.textContent.includes('Bộ nội bộ')).length)).toBe(set.setName.startsWith('_') ? Math.min(24, rows.length) : 0);
    if (set.setName === 'primitive-label') await expect(catalog.frameLocator('iframe').locator('.demo-source-tag').first()).toHaveText('Badge tạm');
  }
  expect(new Set(seen).size).toBe(72);
  const css = model.render(model.rows).css;
  const urls = new Set([...css.matchAll(/url\("(\/[^"]+)"\)/g)].map(match => match[1]));
  for (const match of model.render(model.rows).html.matchAll(new RegExp(`src="(${ASSET_BASE}[^"]+)"`, 'g'))) urls.add(match[1]);
  for (const url of urls) expect((await page.request.get(url)).status(), url).toBe(200);
});

test('Playground switches the five sets, offers Figma booleans, notes the temporary badge and counts characters', async ({ page }) => {
  test.setTimeout(90000);
  await open(page);
  const viewer = page.locator('.sa-component-playground');
  const frame = viewer.frameLocator('iframe');
  expect(await viewer.getByRole('combobox', { name: 'Bộ component', exact: true }).locator('option').allInnerTexts()).toEqual(['primitive-label', '_content-label', '_count-character', '_hint-text', '_password-strength']);
  await expect(viewer.locator('.sa-component-source-note')).toHaveText(BADGE_NOTE);
  await expect(frame.locator('.sa-label__badge--draft')).toHaveCount(1);
  await choose(viewer, { tag: 'false' });
  await expect(frame.locator('.sa-label__badge--draft')).toHaveCount(0);
  await choose(viewer, { 'Bộ component': '_content-label', label: 'Avatar image', Size: 'md', 'Switch Account': 'true' });
  await expect(frame.locator('.sa-avatar')).toHaveCount(1);
  expect(await frame.locator('.sa-avatar').evaluate(element => element.getBoundingClientRect().width)).toBeGreaterThan(0);
  await expect(viewer.locator('.sa-component-source-note')).toContainText('Bộ nội bộ');
  await choose(viewer, { 'Bộ component': '_password-strength', level: 'Strong' });
  await expect(frame.locator('.sa-password-strength__bar--success')).toHaveCount(3);
  expect(await frame.locator('.sa-password-strength').evaluate(element => element.getBoundingClientRect().width)).toBe(480);
  // The example with a real input counts what is typed.
  const example = page.locator('.sa-component-examples .sa-code-viewer').first().frameLocator('iframe');
  await example.locator('#campaign-name').fill('SmartAds');
  await expect(example.locator('.sa-count-character__current')).toHaveText('8');
});

test('Label stays inside the page at 1440 and 375 in both docs themes, product Light', async ({ page }) => {
  test.setTimeout(90000);
  for (const theme of ['light', 'dark']) {
    await open(page);
    await page.evaluate(value => { localStorage.setItem('sds-theme', value); }, theme);
    for (const width of [1440, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page);
      await expect(page.locator('.sa-component-playground').frameLocator('iframe').locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}/${theme} page overflow`).toBe(true);
      if (shots && [1440, 375].includes(width)) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: join(shots, `label-${width}-${theme}.png`) });
        await page.screenshot({ path: join(shots, `label-${width}-${theme}-full.png`), fullPage: true });
        for (const [name, selector] of [['playground', '.sa-component-playground'], ['matrix', '#label-matrix'], ['examples', '.sa-component-examples']]) await page.locator(selector).screenshot({ path: join(shots, `label-${width}-${theme}-${name}.png`) });
        const catalog = page.locator('#label-matrix');
        for (const set of inventory.sets) {
          await catalog.getByRole('combobox', { name: 'Bộ component', exact: true }).selectOption(set.setName);
          await page.waitForTimeout(300);
          await catalog.screenshot({ path: join(shots, `label-${width}-${theme}-matrix-${set.setName.replace('_', '')}.png`) });
        }
      }
    }
  }
});
