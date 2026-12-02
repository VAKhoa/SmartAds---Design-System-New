import { test, expect } from '@playwright/test';

// "On this page" tree, approved by the user on 27/11/2026 (content/rules/website-ui-rules.md).
const toc = page => page.getByRole('navigation', { name: 'On this page' });
const headerOffset = 64 + 24;

async function railMatchesGroup(page, groupText) {
  return page.locator('.sa-page-toc').evaluate((aside, text) => {
    const indicator = aside.querySelector('.sa-page-toc-indicator');
    const group = [...aside.querySelectorAll('.sa-page-toc-list > li')].find(li => li.querySelector(':scope > a').textContent === text);
    if (!group || !indicator) return false;
    return Math.abs(indicator.offsetTop - group.offsetTop) < 1 && Math.abs(indicator.offsetHeight - group.offsetHeight) < 1
      && getComputedStyle(indicator).opacity === '1';
  }, groupText);
}

test('TOC tree mirrors H2/H3 headings with unique ids and sits in a sticky right column', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/components/avatar/');
  const nav = toc(page);
  await expect(nav).toBeVisible();
  const tree = await nav.evaluate(element => [...element.querySelectorAll('.sa-page-toc-list > li')].map(li => ({
    text: li.querySelector(':scope > a').textContent,
    children: [...li.querySelectorAll(':scope > ul > li > a')].map(a => a.textContent),
  })));
  expect(tree.map(item => item.text)).toEqual(expect.arrayContaining(['Playground', 'Biến thể', 'Cấu tạo & token', 'Hướng dẫn dùng', 'Trợ năng']));
  expect(tree.find(item => item.text === 'Biến thể').children).toEqual(expect.arrayContaining(['Thuộc tính Figma', 'Ví dụ thực tế']));
  // Source/audit details and card headings are not part of the outline.
  expect(tree.map(item => item.text)).not.toContain('Code bàn giao');
  const targets = await nav.locator('a').evaluateAll(anchors => anchors.map(a => {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const heading = document.getElementById(id);
    return { id, tag: heading?.tagName, text: a.textContent, headingText: heading?.textContent.replace(/\s+/g, ' ').trim() };
  }));
  expect(new Set(targets.map(target => target.id)).size).toBe(targets.length);
  for (const target of targets) {
    expect(['H2', 'H3'], target.id).toContain(target.tag);
    expect(target.headingText, target.id).toBe(target.text);
  }
  const aside = page.locator('.sa-page-toc');
  await expect(aside).toHaveCSS('position', 'sticky');
  await expect(aside).toHaveCSS('width', '240px');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
  await expect.poll(() => aside.evaluate(element => Math.round(element.getBoundingClientRect().top))).toBe(64);
  const box = await aside.boundingBox();
  const main = await page.locator('.sa-main').boundingBox();
  expect(box.x).toBeGreaterThanOrEqual(main.x + main.width - 1);
  expect(box.x + box.width).toBeLessThanOrEqual(1440);
  expect(await aside.evaluate(element => getComputedStyle(element).maxHeight)).not.toBe('none');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('clicking a TOC entry scrolls under the header, updates the hash and moves the rail to the group', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/components/avatar/');
  const link = toc(page).getByRole('link', { name: 'Hướng dẫn dùng', exact: true });
  const id = decodeURIComponent((await link.getAttribute('href')).slice(1));
  await link.click();
  await expect(page).toHaveURL(new RegExp(`#${encodeURIComponent(id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  await expect.poll(() => page.evaluate(target => Math.round(document.getElementById(target).getBoundingClientRect().top), id)).toBeGreaterThanOrEqual(headerOffset - 2);
  await expect.poll(() => page.evaluate(target => Math.round(document.getElementById(target).getBoundingClientRect().top), id)).toBeLessThanOrEqual(headerOffset + 2);
  await expect(link).toHaveAttribute('aria-current', 'location');
  await expect(toc(page).locator('[aria-current="location"]')).toHaveCount(1);
  await expect.poll(() => railMatchesGroup(page, 'Hướng dẫn dùng')).toBe(true);
  await expect(link).toHaveCSS('color', await page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--sa-docs-link)';
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }));
});

test('scroll-spy highlights the section being read and the rail covers its H2 group', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/components/avatar/');
  const nav = toc(page);
  const scrollToHeading = text => page.evaluate(({ label, offset }) => {
    const anchor = [...document.querySelectorAll('.sa-page-toc a')].find(a => a.textContent === label);
    const heading = document.getElementById(decodeURIComponent(anchor.getAttribute('href').slice(1)));
    window.scrollTo(0, heading.getBoundingClientRect().top + window.scrollY - offset + 2);
  }, { label: text, offset: headerOffset });
  await expect(nav.getByRole('link', { name: 'Thuộc tính Figma', exact: true })).toBeVisible();
  await scrollToHeading('Thuộc tính Figma');
  await expect(nav.getByRole('link', { name: 'Thuộc tính Figma', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect.poll(() => railMatchesGroup(page, 'Biến thể')).toBe(true);
  const groupRail = await page.locator('.sa-page-toc-indicator').evaluate(element => element.offsetHeight);
  const parentRow = await nav.getByRole('link', { name: 'Biến thể', exact: true }).evaluate(element => element.offsetHeight);
  expect(groupRail).toBeGreaterThan(parentRow * 2);
  await scrollToHeading('Playground');
  await expect(nav.getByRole('link', { name: 'Playground', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect.poll(() => railMatchesGroup(page, 'Playground')).toBe(true);
  await expect(page.locator('.sa-page-toc-indicator')).toHaveCSS('transition-property', /top/);
  await page.getByRole('button', { name: 'Chuyển giao diện tối' }).click();
  await expect(page.locator('.sa-page-toc-indicator')).toHaveCSS('background-color', 'rgb(140, 200, 169)');
  await expect(nav.getByRole('link', { name: 'Playground', exact: true })).toHaveCSS('color', 'rgb(140, 200, 169)');
});

test('TOC respects reduced motion and shows keyboard focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/introduction/faq/');
  await expect(toc(page)).toBeVisible();
  const links = toc(page).getByRole('link');
  expect(await links.count()).toBeGreaterThanOrEqual(2);
  const last = links.last();
  const id = decodeURIComponent((await last.getAttribute('href')).slice(1));
  await last.click();
  // No smooth animation: the jump has finished right after the click.
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await expect(page).toHaveURL(new RegExp(`#${id}$`));
  await links.first().focus();
  await page.keyboard.press('Tab');
  await expect(links.nth(1)).toBeFocused();
  await expect(links.nth(1)).toHaveCSS('outline-style', 'solid');
  await expect(links.nth(1)).toHaveCSS('outline-width', '2px');
});

test('TOC is hidden below 1280px and absent on pages without at least two headings', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto('/components/avatar/');
  await expect(page.locator('.sa-page-toc')).toBeHidden();
  await expect(page.locator('.sa-main')).toHaveCSS('padding-left', '64px');
  const widths = await page.evaluate(() => ({ main: document.querySelector('.sa-main').getBoundingClientRect().width, layout: document.querySelector('.sa-reading-layout').getBoundingClientRect().width }));
  expect(Math.abs(widths.main - widths.layout)).toBeLessThan(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator('.sa-page-toc')).toBeVisible();
  await expect(page.locator('.sa-main')).toHaveCSS('padding-left', '48px');
  for (const route of ['/resource/figma/', '/components/button/']) {
    await page.goto(route);
    await expect(page.locator('.sa-page-toc')).toHaveCount(0);
    await expect(page.locator('.sa-reading-layout-toc')).toHaveCount(0);
  }
});
