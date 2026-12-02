import { chromium } from 'file:///E:/Test-Codex/Docs-SMA-27102026/SmartAds%20-%20SDS/SDS-docs/website/node_modules/playwright/index.mjs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const fx = (root) => { const set = (n, ty, l) => { const li = [...document.querySelectorAll(root + ' .sa-nav-item')].find(x => x.querySelector('a').textContent.trim() === n); const tg = li.querySelector('.sa-nav-tag'); tg.dataset.tag = ty; tg.textContent = l; }; set('Design System?', 'beta', 'BETA'); set('Principles', 'new', 'New'); set('Getting Started', 'error', 'Error'); };
for (const theme of ['light', 'dark']) {
  for (const vw of [1440, 390, 320]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: 900 }, colorScheme: theme });
    const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:4399/components/avatar/'); await p.waitForLoadState('networkidle');
    await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
    if (vw === 1440) {
      await p.evaluate(fx, 'aside.sa-sidebar'); await p.evaluate(() => { document.querySelector('aside.sa-sidebar').scrollTop = 0; });
      await p.screenshot({ path: `${QA}/fixture-4tags-sidebar-${theme}-1440.png`, clip: { x: 0, y: 64, width: 260, height: 330 } });
    } else {
      await p.getByRole('button', { name: /Mở menu/ }).first().click(); await p.waitForSelector('dialog.sa-menu-dialog[open]');
      await p.evaluate(fx, 'dialog.sa-menu-dialog');
      await p.locator('dialog.sa-menu-dialog').screenshot({ path: `${QA}/fixture-4tags-menu-${theme}-${vw}.png` });
    }
    await ctx.close();
  }
}
await b.close();
