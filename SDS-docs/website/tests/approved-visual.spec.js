import { test, expect } from '@playwright/test';

test('Foundation pages omit task navigation, keep source cards before the article and show the page TOC', async ({ page }) => {
  for (const slug of ['colors', 'typography', 'spacing', 'layout', 'icons', 'logo']) {
    await page.goto(`/foundation/${slug}/`);
    await expect(page.getByRole('navigation', { name: 'Tra cứu Foundation theo nhiệm vụ' })).toHaveCount(0);
    const card = page.locator('.sa-ai-file-card').first();
    await expect(card.locator('.sa-ai-file-icon img')).toHaveCount(6);
    expect(await card.innerText()).not.toMatch(/[↗→]/);
    expect(await page.evaluate(() => {
      const source = document.querySelector('.sa-ai-files');
      return ['main > article'].every(selector => {
        const target = document.querySelector(selector);
        return target && Boolean(source.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
    }), slug).toBe(true);
    await expect(page.locator('.sa-mobile-toc, .sa-toc')).toHaveCount(0);
    // Right-column "On this page" tree approved 27/11/2026; no TOC inside the article body.
    await expect(page.getByRole('navigation', { name: 'On this page' })).toBeVisible();
    await expect(page.locator('main .sa-page-toc')).toHaveCount(0);
  }
});

test('Token catalog filters real snapshot names, copies CSS and preserves collisions for review', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/foundation/spacing/');
  const catalog = page.locator('#spacing-token-catalog');
  await expect(catalog.locator('.sa-catalog-summary')).toContainText('20 / 20 token');
  await catalog.getByRole('searchbox', { name: 'Tìm token' }).fill('spacing/md');
  await expect(catalog.locator('.sa-token-catalog-card')).toHaveCount(2);
  const token = catalog.locator('.sa-token-catalog-card').filter({ has: page.locator('code', { hasText: /^spacing\/md$/ }) });
  await expect(token.locator('.sa-token-badge > code')).toHaveCSS('font-size', '13px');
  await expect(token.locator('.sa-token-badge > span')).toHaveCSS('font-size', '11px');
  await token.getByRole('button', { name: 'Sao chép var(--sa-spacing-md)', exact: true }).click();
  await expect(catalog.locator('.sa-catalog-copy-status')).toContainText('Copied!');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('var(--sa-spacing-md)');
  await catalog.getByRole('searchbox', { name: 'Tìm token' }).fill('no-token-found');
  await expect(catalog.locator('.sa-catalog-empty')).toBeVisible();
  await catalog.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await catalog.getByRole('searchbox', { name: 'Tìm token' }).fill('spacing/lg');
  await expect(catalog.locator('.sa-token-copy:disabled')).toHaveCount(2);
  await catalog.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await catalog.getByRole('combobox', { name: 'Nhóm' }).selectOption({ index: 1 });
  expect(await catalog.locator('.sa-token-catalog-card').count()).toBeGreaterThan(0);
});

test('Long Markdown and React tables keep headers while density changes only cell padding', async ({ page }) => {
  for (const route of ['/introduction/glossary/', '/foundation/spacing/']) {
    await page.goto(route);
    const table = page.locator('.sa-table-managed').first();
    await expect(table).toBeVisible();
    const header = table.locator('th').first();
    const before = await header.evaluate(element => getComputedStyle(element).paddingTop);
    await table.evaluate(element => { element.scrollTop = 180; });
    const sticky = await table.evaluate(element => Math.abs(element.querySelector('th').getBoundingClientRect().top - element.getBoundingClientRect().top) < 3);
    expect(sticky, route).toBe(true);
    const toolbar = table.locator('xpath=preceding-sibling::*[1]');
    await toolbar.getByRole('button', { name: 'Gọn', exact: true }).click();
    await expect(table).toHaveAttribute('data-density', 'compact');
    expect(await header.evaluate(element => parseFloat(getComputedStyle(element).paddingTop))).toBeLessThan(parseFloat(before));
    await toolbar.getByRole('button', { name: 'Thoáng', exact: true }).click();
    await expect(header).toHaveCSS('padding-top', before);
  }
});

test('Logo viewer renders the copied source with original assets across responsive split layouts', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/foundation/logo/');
  const viewer = page.locator('#logo-code-preview');
  await expect(viewer).toBeVisible();
  const frame = viewer.frameLocator('iframe');
  await expect(frame.locator('.sa-example-logo')).toHaveAttribute('data-figma-node', '123:497');
  await expect(frame.locator('img')).toHaveCount(4);
  const imagesReady = () => frame.locator('img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0));
  await expect.poll(imagesReady).toBe(true);
  await viewer.getByRole('button', { name: 'Dark', exact: true }).click();
  await expect(frame.locator('.sa-example-logo')).toHaveAttribute('data-figma-node', '15828:129796');
  await expect.poll(imagesReady).toBe(true);
  await viewer.getByRole('tab', { name: 'HTML', exact: true }).click();
  await viewer.getByRole('button', { name: 'Sao chép HTML', exact: true }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('/brand/smartads-dark-wordmark.svg');
  expect(copied).toContain('width="65.25" height="90"');
  // Windows clipboard normalizes line endings; compare the unchanged markup.
  expect(await frame.locator('body').evaluate(body => body.innerHTML)).toBe(copied.replace(/\r\n/g, '\n'));
  await viewer.getByRole('tab', { name: 'CSS', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByRole('tab', { name: 'JavaScript', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(viewer.locator('.sa-code-source:not([hidden])')).toContainText('không cần JavaScript');
  await viewer.getByRole('button', { name: 'Xem song song', exact: true }).click();
  for (const width of [1440, 1280, 960, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const geometry = await frame.locator('.sa-example-logo').evaluate(element => ({ left: element.getBoundingClientRect().left, right: element.getBoundingClientRect().right, viewport: innerWidth }));
    expect(geometry.left, `${width}px`).toBeGreaterThanOrEqual(0);
    expect(geometry.right, `${width}px`).toBeLessThanOrEqual(geometry.viewport + 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px page overflow`).toBe(true);
  }
  await page.getByRole('button', { name: 'Chuyển giao diện tối', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await viewer.scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/approved-logo-mobile-dark.png' });
});
