import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { resolveSidebarTag, sidebarTagLabels, sidebarTagValues, defaultSidebarTag } from '../src/lib/sidebar-tags.js';

// 22 tab đã có bài (Getting Started 7, Resource 1, Foundation 6, Components 8). Liệt kê độc lập với navigation.js.
const TAGGED = [
  ['Overview', '/'], ['Design System?', '/introduction/design-system/'], ['Principles', '/introduction/principles/'],
  ['Getting Started', '/introduction/getting-started/'], ['AI Agents', '/introduction/ai-agents/'], ['FAQ', '/introduction/faq/'],
  ['Glossary', '/introduction/glossary/'], ['Figma file', '/resource/figma/'],
  ['Colors', '/foundation/colors/'], ['Typography', '/foundation/typography/'], ['Spacing', '/foundation/spacing/'],
  ['Layout', '/foundation/layout/'], ['Icons', '/foundation/icons/'], ['Logo', '/foundation/logo/'],
  ['Checkbox', '/components/checkbox/'], ['Radio Button', '/components/radio-button/'], ['Avatar', '/components/avatar/'],
  ['Button', '/components/button/'], ['Button Group', '/components/button-group/'], ['Alert', '/components/alert/'], ['Date Picker', '/components/date-picker/'], ['Label', '/components/label/'],
];
const UNTAGGED = ['Badge', 'Card', 'Input', 'Dialog', 'Select', 'Switch', 'Tooltips', 'Forms', 'Data Tables', 'Navigation'];

// Giá trị mong đợi chép từ snapshot variable-figma-export (02/11/2026), độc lập với CSS. Tên token ở docs/ghi chú task.
const LIGHT = {
  'in-review': { bg: [255, 247, 232], border: [253, 217, 147], text: [31, 31, 31] }, // yellow/50, yellow/200, neutral/950
  beta: { bg: [236, 239, 254], border: [166, 183, 248], text: [31, 31, 31] }, // blue/50, blue/200, neutral/950
  new: { bg: [236, 255, 234], border: [153, 209, 148], text: [31, 31, 31] }, // green/50, green/200, neutral/950
  error: { bg: [252, 236, 235], border: [242, 166, 161], text: [31, 31, 31] }, // surface/danger-muted, border/error-muted, neutral/950
};
const DARK = {
  'in-review': { bg: [250, 173, 20, 26 / 255], border: [228, 157, 18], text: [253, 230, 182] }, // opacity/yellow/10, yellow/600, yellow/100
  beta: { bg: [61, 99, 240, 26 / 255], border: [100, 130, 243], text: [195, 207, 250] }, // opacity/blue/10, blue/400, blue/100
  new: { bg: [34, 154, 22, 20 / 255], border: [34, 154, 22], text: [186, 224, 183] }, // opacity/green/8, green/500, green/100
  error: { bg: [227, 62, 50, 26 / 255], border: [227, 62, 50], text: [255, 255, 255] }, // opacity/red/10, border/error (Light = Dark), base/white
};
const LABELS = { 'in-review': 'In Review', beta: 'BETA', new: 'New', error: 'Error' };
const SIDEBAR_BG = { light: [255, 255, 255], dark: [9, 9, 10] };
const ROW_BG = { light: [244, 244, 244], dark: [31, 31, 34] }; // hover/selected

const parse = value => (value.match(/[\d.]+/g) || []).map(Number);
const near = (actual, expected) => actual.slice(0, 3).every((v, i) => Math.abs(v - expected[i]) <= 1) && Math.abs((actual[3] ?? 1) - (expected[3] ?? 1)) < 0.01;
const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = c => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const over = (fg, bg) => { const a = fg[3] ?? 1; return [0, 1, 2].map(i => fg[i] * a + bg[i] * (1 - a)); };

const shots = process.env.SDS_CAPTURE ? resolve('..', '..', 'SDS-workspace', 'ui-builds', '2026-11-sidebar-status-tags', 'out') : null;
if (shots) mkdirSync(shots, { recursive: true });
const shot = async (target, name) => { if (shots) await target.screenshot({ path: join(shots, name) }); };

async function dark(page) {
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
}

// Thêm 4 tag thử (BETA, New, Error + In Review) vào một vùng sidebar; không gắn cho bài thật.
async function addFixture(page, host) {
  await host.evaluate((element, labels) => {
    const section = document.createElement('section');
    section.className = 'sa-nav-group';
    section.dataset.fixture = 'tags';
    section.innerHTML = '<h2 class="sa-sidebar-heading">Tag fixture</h2><ul class="sa-nav-list">' +
      Object.entries(labels).map(([tag, label]) => `<li class="sa-nav-item"><a href="#fixture-${tag}">Fixture ${tag}</a><span class="sa-nav-tag" data-tag="${tag}" aria-hidden="true">${label}</span></li>`).join('') + '</ul>';
    element.append(section);
  }, LABELS);
  return host.locator('[data-fixture="tags"] .sa-nav-tag');
}

const computed = (locator) => locator.evaluate(element => {
  const style = getComputedStyle(element);
  return { bg: style.backgroundColor, border: style.borderTopColor, text: style.color, size: style.fontSize, weight: style.fontWeight, height: element.getBoundingClientRect().height, text_: element.textContent };
});

test.describe('dữ liệu tag', () => {
  test('tag hợp lệ: 4 giá trị, mặc định In Review, giá trị sai làm prepare báo lỗi', () => {
    expect(sidebarTagValues).toEqual(['in-review', 'beta', 'new', 'error']);
    expect(sidebarTagLabels).toEqual(LABELS);
    expect(defaultSidebarTag).toBe('in-review');
    expect(resolveSidebarTag(undefined, 'x.md')).toBe('in-review');
    for (const tag of sidebarTagValues) expect(resolveSidebarTag(tag, 'x.md')).toBe(tag);
    for (const bad of ['stable', 'In Review', 'New', '', null, 1, 'draft']) expect(() => resolveSidebarTag(bad, 'pages/bad.md'), String(bad)).toThrow(/Invalid tag .* in pages\/bad\.md/);
    // prepare.mjs dùng đúng hàm này nên giá trị sai trong frontmatter làm `npm run prepare:content`/build dừng.
    const prepare = readFileSync(resolve('scripts', 'prepare.mjs'), 'utf8');
    expect(prepare).toContain("import { resolveSidebarTag } from '../src/lib/sidebar-tags.js'");
    expect(prepare).toContain('resolveSidebarTag(data.tag, item.file)');
  });

  test('chỉ In Review được gắn cho bài thật; không bài nào dùng beta, new, error', () => {
    const generated = JSON.parse(readFileSync(resolve('src', 'data', 'sidebar-tags.generated.json'), 'utf8'));
    expect(Object.keys(generated)).toHaveLength(TAGGED.length);
    expect(new Set(Object.values(generated))).toEqual(new Set(['in-review']));
    const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(join(directory, entry.name)) : [join(directory, entry.name)]);
    for (const file of walk(resolve('..', 'content', 'pages')).filter(name => name.endsWith('.md'))) {
      const frontmatter = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
      const tag = frontmatter.match(/^tag:\s*(\S+)/m)?.[1];
      expect(['in-review', undefined], file).toContain(tag?.replace(/['"]/g, ''));
    }
  });
});

test.describe('sidebar desktop', () => {
  test('22 tab đã có bài có tag In Review, tab chưa có bài không có tag, tên truy cập đúng', async ({ page }) => {
    await page.goto('/components/avatar/');
    const sidebar = page.locator('.sa-sidebar');
    await expect(sidebar.locator('.sa-nav-tag')).toHaveCount(TAGGED.length);
    for (const [title, href] of TAGGED) {
      const link = sidebar.locator(`a[href="${href}"]`);
      await expect(link, title).toHaveText(title);
      await expect(link, title).toHaveAccessibleName(title);
      await expect(link, title).toHaveAccessibleDescription('In Review');
      const tag = sidebar.locator(`.sa-nav-item:has(> a[href="${href}"]) > .sa-nav-tag`);
      await expect(tag, title).toHaveText('In Review');
      await expect(tag, title).toHaveAttribute('data-tag', 'in-review');
      expect(await tag.locator('svg, img').count(), `${title}: tag không có icon`).toBe(0);
    }
    for (const title of UNTAGGED) {
      const item = sidebar.locator('.sa-nav-item', { has: page.getByRole('link', { name: title, exact: true }) });
      await expect(item, title).toHaveCount(1);
      await expect(item.locator('.sa-nav-tag'), title).toHaveCount(0);
      await expect(item.locator('a'), title).not.toHaveAccessibleDescription(/In Review|BETA|New|Error/);
    }
    // Trạng thái ở tiêu đề trang (status) giữ nguyên và độc lập với tag sidebar.
    await expect(page.locator('.sa-status')).toHaveText(/Bản nháp|Chờ duyệt|Beta|Ổn định/);
    expect(await sidebar.locator('svg').count()).toBe(0);
  });

  test('tag In Review: màu Light/Dark theo token, tương phản chữ/nền tối thiểu 4.5:1, không đổi chiều cao hàng', async ({ page }) => {
    await page.goto('/components/avatar/');
    const sidebar = page.locator('.sa-sidebar');
    const real = sidebar.locator('.sa-nav-item:has(> a[href="/introduction/faq/"]) > .sa-nav-tag');
    const facts = [];
    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') await dark(page);
      const style = await computed(real);
      const expected = (theme === 'light' ? LIGHT : DARK)['in-review'];
      expect(near(parse(style.bg), expected.bg), `${theme} bg ${style.bg}`).toBe(true);
      expect(near(parse(style.border), expected.border), `${theme} border ${style.border}`).toBe(true);
      expect(near(parse(style.text), expected.text), `${theme} text ${style.text}`).toBe(true);
      expect(style.size).toBe('11px');
      expect(Number(style.weight)).toBe(500);
      expect(style.text_).toBe('In Review');
      expect(await sidebar.locator('a[href="/introduction/faq/"]').evaluate(a => a.getBoundingClientRect().height)).toBe(32);
      for (const base of [SIDEBAR_BG[theme], ROW_BG[theme]]) {
        const c = ratio(over(parse(style.text), over(parse(style.bg), base)), over(parse(style.bg), base));
        facts.push(`${theme} nền ${base}: ${c.toFixed(2)}`);
        expect(c, `${theme} contrast on ${base}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    test.info().annotations.push({ type: 'contrast In Review', description: facts.join(' | ') });
  });

  test('4 loại tag (In Review, BETA, New, Error) render đúng chữ và màu ở Light và Dark', async ({ page }) => {
    await page.goto('/introduction/faq/');
    const sidebar = page.locator('.sa-sidebar');
    const tags = await addFixture(page, sidebar);
    await expect(tags).toHaveCount(4);
    const facts = [];
    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') await dark(page);
      for (const tag of sidebarTagValues) {
        const locator = sidebar.locator(`[data-fixture="tags"] .sa-nav-tag[data-tag="${tag}"]`);
        await expect(locator).toHaveText(LABELS[tag]);
        const style = await computed(locator);
        const expected = (theme === 'light' ? LIGHT : DARK)[tag];
        expect(near(parse(style.bg), expected.bg), `${theme} ${tag} bg ${style.bg}`).toBe(true);
        expect(near(parse(style.border), expected.border), `${theme} ${tag} border ${style.border}`).toBe(true);
        expect(near(parse(style.text), expected.text), `${theme} ${tag} text ${style.text}`).toBe(true);
        expect(style.height).toBeLessThanOrEqual(20);
        for (const base of [SIDEBAR_BG[theme], ROW_BG[theme]]) {
          const c = ratio(over(parse(style.text), over(parse(style.bg), base)), over(parse(style.bg), base));
          facts.push(`${theme} ${tag} nền ${base}: ${c.toFixed(2)}`);
          expect(c, `${theme} ${tag} contrast on ${base}`).toBeGreaterThanOrEqual(4.5);
          if (theme === 'dark') {
            // Viền Dark (trang trí) so với nền tag đã ghép alpha: giữ tối thiểu 3:1 cả trên nền hover/selected.
            const b = ratio(parse(style.border), over(parse(style.bg), base));
            facts.push(`dark ${tag} viền nền ${base}: ${b.toFixed(2)}`);
            expect(b, `dark ${tag} border contrast on ${base}`).toBeGreaterThanOrEqual(3);
          }
        }
      }
      await sidebar.locator('[data-fixture="tags"]').scrollIntoViewIfNeeded();
      await shot(sidebar, `sidebar-4-tags-${theme}-1440.png`);
    }
    test.info().annotations.push({ type: 'contrast 4 loại', description: facts.join(' | ') });
  });

  test('hover, selected, focus: tag vẫn đúng, không che chữ, không tràn ở 240px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/components/avatar/');
    const sidebar = page.locator('.sa-sidebar');
    const selected = sidebar.locator('a[aria-current="page"]');
    await expect(selected).toHaveText('Avatar');
    await expect(selected).toHaveCSS('background-color', 'rgb(244, 244, 244)');
    const tag = sidebar.locator('.sa-nav-item:has(> a[aria-current="page"]) > .sa-nav-tag');
    await expect(tag).toBeVisible();
    await expect(tag).toHaveCSS('background-color', 'rgb(255, 247, 232)'); // tag giữ màu của nó trên nền selected
    const faq = sidebar.getByRole('link', { name: 'FAQ' });
    await faq.hover();
    await expect(faq).toHaveCSS('background-color', 'rgb(244, 244, 244)');
    await expect(sidebar.locator('.sa-nav-item:has(> a[href="/introduction/faq/"]) > .sa-nav-tag')).toHaveCSS('background-color', 'rgb(255, 247, 232)');
    await page.keyboard.press('Tab');
    await sidebar.getByRole('link', { name: 'Glossary' }).focus();
    await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
    await expect(sidebar.getByRole('link', { name: 'Glossary' })).toBeFocused();
    await expect(sidebar.getByRole('link', { name: 'Glossary' })).toHaveCSS('outline-style', 'solid');
    // Hình học: tag nằm trong hàng, nằm trong sidebar 240px, không đè chữ tên tab.
    const box = await sidebar.evaluate(root => {
      const rect = element => { const r = element.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
      const root_ = rect(root);
      return {
        width: root.getBoundingClientRect().width, overflow: root.scrollWidth > root.clientWidth,
        items: [...root.querySelectorAll('.sa-nav-item')].filter(item => item.querySelector('.sa-nav-tag')).map(item => {
          const link = item.querySelector('a'); const t = rect(item.querySelector('.sa-nav-tag'));
          const range = document.createRange(); range.selectNodeContents(link);
          const text = range.getBoundingClientRect();
          return { title: link.textContent, tag: t, link: rect(link), textRight: text.right, linkHeight: link.getBoundingClientRect().height, root: root_ };
        }),
      };
    });
    expect(box.width).toBe(240);
    expect(box.overflow).toBe(false);
    expect(box.items).toHaveLength(TAGGED.length);
    for (const item of box.items) {
      expect(item.linkHeight, item.title).toBe(32);
      expect(item.tag.left, `${item.title}: tag không đè chữ`).toBeGreaterThanOrEqual(item.textRight + 4);
      expect(item.tag.right, item.title).toBeLessThanOrEqual(item.link.right);
      expect(item.tag.top, item.title).toBeGreaterThanOrEqual(item.link.top);
      expect(item.tag.bottom, item.title).toBeLessThanOrEqual(item.link.bottom);
      expect(item.tag.right, item.title).toBeLessThanOrEqual(item.root.right);
    }
    await shot(page, 'desktop-light-1440.png');
    await dark(page);
    await expect(selected).toHaveCSS('background-color', 'rgb(31, 31, 34)');
    await faq.hover();
    await expect(faq).toHaveCSS('background-color', 'rgb(31, 31, 34)');
    await shot(page, 'desktop-dark-1440.png');
  });

  test('bấm vào tag vẫn là bấm vào link của hàng', async ({ page }) => {
    await page.goto('/');
    const tag = page.locator('.sa-sidebar .sa-nav-item:has(> a[href="/introduction/faq/"]) > .sa-nav-tag');
    const box = await tag.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL(/\/introduction\/faq\/$/);
  });
});

test.describe('menu mobile', () => {
  for (const theme of ['light', 'dark']) {
    test(`menu mobile có tag In Review (${theme}), hàng cao 44px, không tràn ngang`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/components/avatar/');
      if (theme === 'dark') await dark(page);
      await page.getByRole('button', { name: 'Mở menu Introduction' }).click();
      const menu = page.getByRole('dialog', { name: 'Menu tài liệu' });
      await expect(menu).toBeVisible();
      await expect(menu.locator('.sa-nav-tag')).toHaveCount(TAGGED.length);
      for (const [title, href] of TAGGED) {
        const link = menu.locator(`.sa-nav-item > a[href="${href}"]`);
        await expect(link, title).toHaveAccessibleName(title);
        await expect(link, title).toHaveAccessibleDescription('In Review');
        expect(await link.evaluate(a => a.getBoundingClientRect().height), title).toBe(44);
      }
      for (const title of UNTAGGED) await expect(menu.locator('.sa-nav-item', { has: menu.getByRole('link', { name: title, exact: true }) }).locator('.sa-nav-tag')).toHaveCount(0);
      const geometry = await menu.evaluate(root => {
        const bounds = root.getBoundingClientRect();
        const text = link => { const range = document.createRange(); range.selectNodeContents(link); return range.getBoundingClientRect().right; };
        return {
          overflow: root.scrollWidth > root.clientWidth,
          bad: [...root.querySelectorAll('.sa-nav-item')].filter(item => item.querySelector('.sa-nav-tag')).filter(item => {
            const tag = item.querySelector('.sa-nav-tag').getBoundingClientRect(); const link = item.querySelector('a');
            return tag.left < text(link) + 4 || tag.right > bounds.right || tag.right > link.getBoundingClientRect().right;
          }).map(item => item.textContent),
        };
      });
      expect(geometry.overflow).toBe(false);
      expect(geometry.bad).toEqual([]);
      // id tag duy nhất giữa sidebar desktop (ẩn) và menu mobile.
      const ids = await page.evaluate(() => [...document.querySelectorAll('[id^="sa-tag-"]')].map(element => element.id));
      expect(new Set(ids).size).toBe(ids.length);
      await shot(page, `mobile-menu-${theme}-390.png`);
      if (theme === 'light') {
        await menu.locator('.sa-menu-inner').evaluate(element => element.scrollIntoView());
        const tags = await addFixture(page, menu.locator('.sa-menu-inner'));
        await tags.last().scrollIntoViewIfNeeded();
        await shot(menu, 'mobile-menu-4-tags-light-390.png');
      }
    });
  }

  test('4 loại tag trong menu mobile ở Dark', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/introduction/faq/');
    await dark(page);
    await page.getByRole('button', { name: 'Mở menu Introduction' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu tài liệu' });
    const tags = await addFixture(page, menu.locator('.sa-menu-inner'));
    await tags.last().scrollIntoViewIfNeeded();
    for (const tag of sidebarTagValues) {
      const style = await computed(menu.locator(`[data-fixture="tags"] .sa-nav-tag[data-tag="${tag}"]`));
      expect(near(parse(style.bg), DARK[tag].bg), `${tag} ${style.bg}`).toBe(true);
      expect(near(parse(style.text), DARK[tag].text), `${tag} ${style.text}`).toBe(true);
    }
    await shot(menu, 'mobile-menu-4-tags-dark-390.png');
  });
});

test('không tràn ngang ở 1440, 768, 390 và 320 (có tag)', async ({ page }) => {
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const href of ['/', '/components/avatar/', '/foundation/colors/']) {
      await page.goto(href);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${href} @${width}`).toBe(true);
    }
    if (width < 768) {
      await page.getByRole('button', { name: 'Mở menu Introduction' }).click();
      const menu = page.getByRole('dialog', { name: 'Menu tài liệu' });
      expect(await menu.evaluate(root => root.scrollWidth <= root.clientWidth), `menu @${width}`).toBe(true);
      await page.keyboard.press('Escape');
    } else {
      const sidebar = page.locator('.sa-sidebar');
      if (await sidebar.isVisible()) {
        expect(await sidebar.evaluate(root => root.scrollWidth <= root.clientWidth), `sidebar @${width}`).toBe(true);
        await expect(sidebar.locator('.sa-nav-tag')).toHaveCount(TAGGED.length);
      }
    }
  }
});
