import { test, expect } from '@playwright/test';
import { navigation, plannedNavigation } from '../src/lib/navigation.js';

const routes = [...navigation.map(item => item.href), '/resource/figma/', ...plannedNavigation[0].items.map(item => item.href), '/components/avatar/', '/components/checkbox/', '/components/radio-button/', '/components/button/', '/components/button-group/', '/components/alert/', '/components/label/'];

test('all populated routes share a source layout and table UI in both themes', async ({ page }) => {
  // Every populated route, two widths and two themes exceed the default 30s.
  test.setTimeout(120000);
  for (const theme of ['light', 'dark']) {
    await page.goto('/');
    await page.evaluate(value => localStorage.setItem('sds-theme', value), theme);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(route);
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('.sa-ai-file-card').first()).toBeVisible();
        await expect(page.locator('.sa-foundation-journey')).toHaveCount(0);
        await expect(page.locator('.sa-toc, .sa-mobile-toc, .sa-component-metadata')).toHaveCount(0);
        // Page TOC (approved 27/11/2026): right column from 1280px on pages with >= 2 headings, hidden below.
        const pageToc = page.locator('.sa-page-toc');
        if (width < 1280) await expect(pageToc).toBeHidden();
        else if (route !== '/resource/figma/') await expect(page.getByRole('navigation', { name: 'On this page' }), route).toBeVisible();
        if (route.startsWith('/components/')) {
          await expect(page.locator('.sa-guideline')).toHaveCount(2);
          await expect(page.locator('.sa-guideline iframe')).toHaveCount(2);
          // Alert lists the Figma properties under one H3 per set (four sets), not under a single 'Thuộc tính' heading.
          if (route === '/components/label/') await expect(page.getByRole('heading', { level: 3, name: /^(primitive-label|_content-label|_count-character|_hint-text|_password-strength)/ })).toHaveCount(5);
          else if (route === '/components/alert/') await expect(page.getByRole('heading', { level: 3, name: /^(alert-plain-inline|toast-alert|inline-alert|_notification-alert)/ })).toHaveCount(4);
          else await expect(page.getByRole('heading', { name: /^Thuộc tính Figma/ })).toBeVisible();
        }
        await expect(page.getByRole('navigation', { name: 'Tra cứu Foundation theo nhiệm vụ' })).toHaveCount(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} ${width}/${theme}`).toBe(true);
        const cells = await page.locator('.sa-prose table, .sa-wf-table-wrap table, .sa-spacing-table').evaluateAll(tables => tables.map(table => {
          const cell = table.querySelector('th');
          const style = getComputedStyle(cell);
          return { font: style.fontSize, weight: style.fontWeight, padding: style.padding, color: style.color, bg: style.backgroundColor };
        }));
        for (const cell of cells) expect(cell, `${route} table header`).toMatchObject({ font: '12px', weight: '600', padding: '12px 16px' });
        const badges = page.locator('.sa-token-badge');
        const sourceSizes = await page.locator('.sa-source-details-panel code').evaluateAll(elements => elements.map(element => parseFloat(getComputedStyle(element).fontSize)));
        for (const size of sourceSizes) expect(size, `${route} source metadata minimum`).toBeGreaterThanOrEqual(11);
        if (['/foundation/typography/', '/foundation/colors/', '/foundation/icons/'].includes(route)) {
          expect(await badges.count(), `${route} shared badges`).toBeGreaterThan(0);
          await expect(badges.first().locator('code')).toHaveCSS('font-size', '13px');
          await expect(badges.first().locator(':scope > span')).toHaveCSS('font-size', '11px');
        }
        if (['/introduction/glossary/', '/foundation/typography/'].includes(route)) {
          const table = page.locator('.sa-prose table, #sizes table').first();
          await table.locator('th').first().scrollIntoViewIfNeeded();
          await page.locator('.sa-table-scroll, .sa-wf-table-wrap').evaluateAll(elements => elements.forEach(element => { element.scrollLeft = 0; }));
          await page.screenshot({ path: `test-results/shared-${route.split('/').filter(Boolean).pop()}-${width}-${theme}.png` });
        }
      }
    }
  }
});
