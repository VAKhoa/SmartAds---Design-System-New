import { chromium } from 'file:///E:/Test-Codex/Docs-SMA-27102026/SmartAds%20-%20SDS/SDS-docs/website/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const BASE = 'http://127.0.0.1:4399';
const out = { runs: [], errors: [] };
const b = await chromium.launch({ channel: 'chrome', headless: true });

const measure = (menuOnly) => {
  const q = (s, r = document) => [...r.querySelectorAll(s)];
  const root = menuOnly ? document.querySelector('dialog.sa-menu-dialog') : document.querySelector('aside.sa-sidebar');
  const rows = q('.sa-nav-item', root).map(li => {
    const a = li.querySelector('a'); const t = li.querySelector('.sa-nav-tag');
    const li_r = li.getBoundingClientRect(), a_r = a.getBoundingClientRect();
    const rg = document.createRange(); rg.selectNodeContents(a);
    const rects = [...rg.getClientRects()].filter(r => r.width > 0);
    const lines = new Set(rects.map(r => Math.round(r.top))).size;
    const textRight = Math.max(...rects.map(r => r.right));
    const cs = t ? getComputedStyle(t) : null; const tr = t?.getBoundingClientRect();
    return { name: a.textContent.trim(), rowH: Math.round(li_r.height * 100) / 100, linkH: a_r.height, lines, textRight, scrollW: a.scrollWidth, clientW: a.clientWidth,
      tag: t ? { text: t.textContent, dt: t.dataset.tag, left: tr.left, right: tr.right, top: tr.top, bottom: tr.bottom, w: tr.width, h: tr.height,
        gap: tr.left - textRight, rightInset: li_r.right - tr.right, centerDelta: (tr.top + tr.bottom) / 2 - (li_r.top + li_r.bottom) / 2,
        bg: cs.backgroundColor, border: cs.borderTopColor, color: cs.color, fs: cs.fontSize, fw: cs.fontWeight, ff: cs.fontFamily, pad: cs.padding, bw: cs.borderTopWidth, radius: cs.borderRadius, pe: cs.pointerEvents, lh: cs.lineHeight, pos: cs.position, icon: !!t.querySelector('svg,img,i'),
        vars: ['--sa-tag-bg','--sa-tag-border','--sa-tag-text'].map(v => cs.getPropertyValue(v)) } : null,
      linkBg: getComputedStyle(a).backgroundColor, linkColor: getComputedStyle(a).color, padR: getComputedStyle(a).paddingRight, minH: getComputedStyle(a).minHeight, cur: a.getAttribute('aria-current') };
  });
  const r = root.getBoundingClientRect();
  return { rootW: r.width, rootScrollW: root.scrollWidth, rootClientW: root.clientWidth, docScrollW: document.documentElement.scrollWidth, docClientW: document.documentElement.clientWidth, rows };
};

async function openMenu(p) {
  await p.getByRole('button', { name: /Mở menu/ }).first().click();
  await p.waitForSelector('dialog.sa-menu-dialog[open]');
}

for (const theme of ['light', 'dark']) {
  for (const vw of [1440, 768, 390, 320]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: vw >= 768 ? 1000 : 800 }, colorScheme: theme });
    await ctx.addInitScript(t => { try { localStorage.setItem('theme', t); localStorage.setItem('sa-theme', t); } catch {} }, theme);
    const p = await ctx.newPage();
    p.on('console', m => { if (['error', 'warning'].includes(m.type())) out.errors.push({ vw, theme, type: m.type(), text: m.text() }); });
    p.on('pageerror', e => out.errors.push({ vw, theme, type: 'pageerror', text: e.message }));
    await p.goto(BASE + '/components/avatar/');
    await p.waitForLoadState('networkidle');
    // ensure theme attr
    const dt = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (dt !== theme) { await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme); }
    const sidebarVisible = await p.evaluate(() => getComputedStyle(document.querySelector('aside.sa-sidebar')).display !== 'none');
    const run = { theme, vw, dataTheme: await p.evaluate(() => document.documentElement.getAttribute('data-theme')), sidebarVisible };
    if (sidebarVisible) {
      run.sidebar = await p.evaluate(measure, false);
      await p.locator('aside.sa-sidebar').screenshot({ path: `${QA}/sidebar-${theme}-${vw}.png` });
      await p.screenshot({ path: `${QA}/page-avatar-${theme}-${vw}.png` });
    } else {
      await p.screenshot({ path: `${QA}/page-avatar-${theme}-${vw}.png` });
    }
    // menu (mobile/tablet)
    const btn = p.getByRole('button', { name: /Mở menu/ }).first();
    if (await btn.isVisible()) {
      await openMenu(p);
      run.menu = await p.evaluate(measure, true);
      await p.locator('dialog.sa-menu-dialog').screenshot({ path: `${QA}/menu-${theme}-${vw}.png` });
      await p.screenshot({ path: `${QA}/menu-page-${theme}-${vw}.png` });
    }
    run.scrollW = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    out.runs.push(run);
    await ctx.close();
  }
}
fs.writeFileSync(`${QA}/measure.json`, JSON.stringify(out, null, 1));
console.log('done', out.runs.length, 'errors', out.errors.length);
await b.close();
