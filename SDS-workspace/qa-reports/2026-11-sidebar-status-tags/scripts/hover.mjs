import { chromium } from 'file:///E:/Test-Codex/Docs-SMA-27102026/SmartAds%20-%20SDS/SDS-docs/website/node_modules/playwright/index.mjs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const b = await chromium.launch({ channel: 'chrome', headless: true });
for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: theme });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:4399/components/avatar/'); await p.waitForLoadState('networkidle');
  await p.evaluate(t => { document.documentElement.setAttribute('data-theme', t); window.scrollTo(0, 0); document.querySelector('aside.sa-sidebar').scrollTop = 0; const set = (n, ty, l) => { const li = [...document.querySelectorAll('aside.sa-sidebar .sa-nav-item')].find(x => x.querySelector('a').textContent.trim() === n); const tg = li.querySelector('.sa-nav-tag'); tg.dataset.tag = ty; tg.textContent = l; }; set('Design System?', 'beta', 'BETA'); set('Principles', 'new', 'New'); set('Getting Started', 'error', 'Error'); }, theme);
  for (const n of ['Overview', 'Design System?', 'Principles', 'Getting Started']) {
    const bx = await p.locator(`aside.sa-sidebar a:text-is("${n}")`).boundingBox();
    await p.mouse.move(bx.x + 20, bx.y + 10);
    await p.screenshot({ path: `${QA}/state-hover-${n.replace(/[^a-z]/gi, '').toLowerCase()}-${theme}-1440.png`, clip: { x: 0, y: bx.y - 20, width: 260, height: 70 } });
  }
  await ctx.close();
}
await b.close();
