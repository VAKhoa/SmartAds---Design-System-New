import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createFigmaPresentation, propertyLabel } from '../src/lib/figma-presentation.js';
import { mergePresentationLabels, assertRequiredPresentationLabels } from '../src/lib/presentation-labels.js';

const registry = JSON.parse(await readFile(new URL('../src/data/figma-identifiers.generated.json', import.meta.url), 'utf8'));
const commentScopes = JSON.parse(await readFile(new URL('../src/data/figma-code-comments.generated.json', import.meta.url), 'utf8'));
const display = createFigmaPresentation(registry, commentScopes);
const radio = JSON.parse(await readFile(new URL('../src/data/radio-figma.json', import.meta.url), 'utf8'));
const actualLabels = JSON.parse(await readFile(new URL('../src/data/figma-presentation-labels.json', import.meta.url), 'utf8'));
const requiredLabels = JSON.parse(await readFile(new URL('../src/data/figma-presentation-required.json', import.meta.url), 'utf8'));

test('Figma text projection preserves ratios, times, colors, measures and unknown colon pairs', () => {
  const canary = '1:1 · 3:1 · 4.5:1 · 16:9 · 12:30 · 1920:1080 · 1488:99999 · #048845 · #12345678 · 12px · 0.75rem · 50%';
  expect(display.text(canary)).toBe(canary);
  expect(display.text('khớp Figma 1:1')).toBe('khớp Figma 1:1');
  expect(display.html('<p>Figma: tỷ lệ <code>1:1</code>, tương phản <code>3:1</code>, giờ <code>12:30</code>.</p>')).toBe('<p>Figma: tỷ lệ <code>1:1</code>, tương phản <code>3:1</code>, giờ <code>12:30</code>.</p>');
  expect(display.text('VariableID:939:388')).toBe('typography/size/fs-sm');
  expect(propertyLabel('Icon right ->#4876:6')).toBe('Icon right ->');
  expect(propertyLabel('color/primary/500')).toBe('color/primary/500');
  const checksums = 'SHA-1 0123456789abcdef0123456789abcdef01234567 · SHA-256 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
  expect(display.text(checksums)).toBe(checksums);
  expect(display.text('SHA-1 85d4b947ec9772d4555bb13547f15687c74caa79')).toBe('SHA-1 85d4b947ec9772d4555bb13547f15687c74caa79');
});

test('presentation overlay merges additively, rejects conflicts and prevents required mapping loss', () => {
  const required = ['node-a', 'node-b'];
  const existing = { 'node-a': 'A', 'node-b': 'B' };
  expect(mergePresentationLabels(existing, { 'node-a': 'A', 'node-c': 'C' })).toEqual({ ...existing, 'node-c': 'C' });
  expect(() => mergePresentationLabels(existing, { 'node-a': 'Different' })).toThrow(/Conflicting/);
  expect(() => assertRequiredPresentationLabels({ 'node-a': 'A' }, required)).toThrow(/lost 1 required/);
  expect(() => assertRequiredPresentationLabels(actualLabels, requiredLabels.keys)).not.toThrow();
});

test('actual Group native CSS audit comments have scoped display labels while raw source and ratio comments stay intact', async () => {
  const css = (await readFile(new URL('../src/lib/button-group/native/button-group.css', import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
  const pane = display.code(css, 'css', 'button-group');
  const comments = [...pane.matchAll(/\/\*[\s\S]*?\*\//g)].map(match => match[0]).join('\n');
  expect(comments).not.toMatch(/\b\d{3,}:\d+/);
  // The handoff no longer carries node identifiers (02/12/2026).
  expect(css).not.toMatch(/\b\d{3,}:\d+/);
  const ratio = '/* 1:1 · 3:1 · 4.5:1 · 16:9 · 12:30 · #048845 · SHA-1 0123456789abcdef0123456789abcdef01234567 */';
  expect(display.code(ratio, 'css', 'button-group')).toBe(ratio);
});

test('actual Avatar and Checkbox prose keeps Figma one-to-one ratios, and Group audit references stay readable', async ({ page }) => {
  for (const slug of ['avatar', 'checkbox']) {
    await page.goto(`/components/${slug}/`);
    await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
    await expect(page.locator('#main-content')).toContainText('khớp Figma 1:1');
  }
  for (const theme of ['light', 'dark']) {
    await page.goto('/components/button-group/');
    await page.evaluate(value => { document.documentElement.dataset.theme = value; localStorage.setItem('sds-theme', value); }, theme);
    await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
    const text = await page.locator('#main-content').textContent();
    for (const id of ['6836:5133', '6837:5135', '15767:361523', '6879:6113', '6879:6279']) expect(text).not.toContain(id);
    await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/button-group.md');
    const viewer = page.locator('.sa-component-playground');
    await viewer.getByRole('tab', { name: 'CSS', exact: true }).click();
    const cssPane = await viewer.locator('.sa-code-source:not([hidden])').textContent();
    expect(cssPane).not.toMatch(/\b\d{3,}:\d+/);
  }
});

test('Avatar hides the exact typed imageHash in both themes while original Markdown and image stay available', async ({ page, request }) => {
  const imageHash = '85d4b947ec9772d4555bb13547f15687c74caa79';
  expect(display.reference(imageHash)).not.toBe(imageHash);
  for (const theme of ['light', 'dark']) {
    await page.goto('/components/avatar/');
    await page.evaluate(value => { document.documentElement.dataset.theme = value; localStorage.setItem('sds-theme', value); }, theme);
    await page.locator('details').evaluateAll(elements => elements.forEach(element => { element.open = true; }));
    await expect(page.locator('#main-content')).not.toContainText(imageHash);
    await expect(page.locator('.sa-ai-file-card').first()).toHaveAttribute('href', '/source/docs/components/avatar.md');
  }
  const markdown = await request.get('/source/docs/components/avatar.md');
  expect(markdown.ok()).toBe(true);
  expect(await markdown.text()).toContain(imageHash);
  const image = await request.get('/figma/avatar/avatar.png');
  expect(image.ok()).toBe(true);
});

test('presentation keeps hrefs and legitimate HTML IDs while code panes project diagnostics only', () => {
  const projection = createFigmaPresentation({ '123:497': 'Logo SmartAds', 'I123:497;3:15': 'Icon nguồn', 'S:hash-uuid,': 'Brand/Body-md', 'Icon right ->#4876:6': 'Icon right ->' });
  expect(projection.text('I123:497;3:15 · S:hash-uuid,')).toBe('Icon nguồn · Brand/Body-md');
  expect(projection.text('123:4970')).toBe('123:4970');
  expect(projection.text('Icon right ->#4876:6')).toBe('Icon right ->');
  const href = 'https://www.figma.com/design/file/Design?node-id=123-497';
  const html = `<button id="123:497" class="sa-product" data-sa-node="123:497" aria-controls="123:497">Label</button>`;
  expect(projection.code(html, 'html')).toBe('<button id="123:497" class="sa-product" aria-controls="123:497">Label</button>');
  expect(html).toContain('data-sa-node="123:497"');
  expect(projection.html(`<a href="${href}" data-figma-node="123:497" title="123:497">123:497</a>`)).toBe(`<a href="${href}" data-figma-node="123:497" title="Logo SmartAds">Logo SmartAds</a>`);
  expect(projection.html(`<pre><code>${html.replaceAll('<', '&lt;')}</code></pre>`)).toContain('id="123:497"');
  const hookHtml = projection.code('<label data-sa-source="123:497"></label>', 'html');
  const hookCss = projection.code('[data-sa-source="123:497"]{color:#048845}', 'css');
  const alias = hookHtml.match(/data-sa-source="([^"]+)"/)[1];
  expect(alias).toBe('logo-smartads');
  expect(hookCss).toBe(`[data-sa-source="${alias}"]{color:#048845}`);
});

test('all Radio pane source hooks and source input values have readable aliases without changing general values', () => {
  for (const variant of radio.variants) {
    const html = `<label data-sa-source="${variant.id}"><input type="radio" class="sa-radio__input" id="radio-product" name="choice" value="${variant.id}"></label>`;
    const pane = display.code(html, 'html');
    expect(pane).not.toContain(variant.id);
    expect(pane).toContain('id="radio-product" name="choice"');
    const sourceAlias = pane.match(/data-sa-source="([^"]+)"/)[1];
    expect(pane).toContain(`value="${sourceAlias}"`);
    expect(html).toContain(`value="${variant.id}"`);
  }
  expect(display.code('<input id="checkout" value="479:1596">', 'html')).toBe('<input id="checkout" value="479:1596">');
});

test('Radio Playground and examples show readable panes while copy preserves canonical variant values', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/radio-button/');
  const viewers = page.locator('.sa-component-playground .sa-code-viewer, .sa-component-examples .sa-code-viewer');
  for (let index = 0; index < await viewers.count(); index++) {
    const viewer = viewers.nth(index);
    await viewer.getByRole('tab', { name: 'HTML', exact: true }).click();
    const pane = await viewer.locator('.sa-code-source:not([hidden])').textContent();
    for (const variant of radio.variants) expect(pane).not.toContain(variant.id);
    // The Playground's "Copy code" gives exactly what is shown; example viewers still copy the canonical source.
    const playground = await viewer.getByRole('button', { name: 'Copy code', exact: true }).count();
    await viewer.getByRole('button', { name: playground ? 'Copy code' : 'Sao chép HTML', exact: true }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    if (playground) for (const variant of radio.variants) expect(copied).not.toContain(variant.id);
    else {
      expect(copied).toMatch(/data-sa-source="\d+:\d+"/);
      expect(copied).toMatch(/value="\d+:\d+"/);
    }
  }
});

test('Button readable panes omit diagnostics while clipboard and live native content retain source', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/button/');
  const viewer = page.locator('.sa-component-playground');
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('[data-sa-node]')).not.toHaveCount(0);
  const button = frame.locator('.sa-button');
  const width = (await button.boundingBox()).width;
  await button.hover(); await page.mouse.down();
  expect((await button.boundingBox()).width).toBeCloseTo(width, 1);
  await expect(button.locator('.sa-button-content')).toHaveCount(1);
  await page.mouse.up();
  expect((await viewer.locator('label').allTextContents()).join(' ')).not.toContain('#4876:');
  await viewer.getByRole('tab', { name: 'HTML', exact: true }).click();
  const pane = viewer.locator('.sa-code-source:not([hidden])');
  await expect(pane).not.toContainText('data-sa-node=');
  await expect(pane).not.toContainText('data-sa-variant=');
  await viewer.getByRole('button', { name: 'Copy code', exact: true }).click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toContain('class="sa-button ');
  expect(clipboard).not.toContain('data-sa-node=');
  expect(clipboard).not.toContain('4772:61266');
  // The live specimen keeps the source hooks.
  await expect(frame.locator('[data-sa-node="4772:61266"]')).not.toHaveCount(0);
  await expect(viewer.getByRole('link', { name: /Mở thiết kế trong Figma/ })).toHaveAttribute('href', /node-id=4772-61266/);
});
