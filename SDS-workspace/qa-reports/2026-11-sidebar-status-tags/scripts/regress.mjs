import { chromium } from 'file:///E:/Test-Codex/Docs-SMA-27102026/SmartAds%20-%20SDS/SDS-docs/website/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const BASE = 'http://127.0.0.1:4399';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const out = { pages: [], ax: null, console: [] };
const pages = [['overview', '/'], ['faq', '/introduction/faq/'], ['avatar', '/components/avatar/'], ['checkbox', '/components/checkbox/'], ['radio', '/components/radio-button/'], ['colors', '/foundation/colors/']];
for (const theme of ['light', 'dark']) {
  for (const vw of [1440, 768, 390, 320]) {
    if (theme === 'dark' && (vw === 768 || vw === 320)) continue;
    const ctx = await b.newContext({ viewport: { width: vw, height: vw >= 768 ? 900 : 800 }, colorScheme: theme });
    const p = await ctx.newPage();
    const errs = []; const bad = [];
    p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(m.text()); });
    p.on('pageerror', e => errs.push('pageerror ' + e.message));
    p.on('response', r => { if (r.status() >= 400 && !/__next\..*\.txt/.test(r.url())) bad.push(r.status() + ' ' + r.url()); });
    for (const [n, u] of pages) {
      await p.goto(BASE + u); await p.waitForLoadState('networkidle');
      await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
      const r = await p.evaluate(() => { const de = document.documentElement; const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > de.clientWidth + 1 && r.width > 0 && getComputedStyle(e).position !== 'fixed' && !e.closest('dialog:not([open])') && !e.closest('aside[hidden]') && getComputedStyle(e).display !== 'none'; }).slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 40)); return { sw: de.scrollWidth, cw: de.clientWidth, h1: document.querySelector('h1')?.textContent, title: document.title, wide }; });
      out.pages.push({ theme, vw, n, ...r, overflowX: r.sw > r.cw });
      if (theme === 'light' || vw === 1440) await p.screenshot({ path: `${QA}/reg-${n}-${theme}-${vw}.png`, fullPage: false });
    }
    out.console.push({ theme, vw, errs: [...new Set(errs)], bad: [...new Set(bad)] });
    await ctx.close();
  }
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
  await p.goto(BASE + '/components/avatar/'); await p.waitForLoadState('networkidle');
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Accessibility.enable');
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  out.ax = nodes.filter(n => n.role?.value === 'link' && /Avatar|Overview|Button/.test(n.name?.value || '') && n.description).map(n => ({ name: n.name.value, desc: n.description?.value })).slice(0, 6);
  out.axNoTag = nodes.filter(n => n.role?.value === 'link' && ['Button', 'Data Tables', 'Badge'].includes(n.name?.value)).map(n => ({ name: n.name.value, desc: n.description?.value ?? null }));
  out.axTagNodes = nodes.filter(n => /^(In Review)$/.test(n.name?.value || '') && !n.ignored).length;
  out.axLinkCount = nodes.filter(n => n.role?.value === 'link' && n.description?.value === 'In Review').length;
  await ctx.close();
}
fs.writeFileSync(`${QA}/regress.json`, JSON.stringify(out, null, 1));
console.log(out.pages.filter(p => p.overflowX || p.wide.length).map(p => JSON.stringify(p)).join('\n'));
console.log(JSON.stringify(out.console)); console.log(JSON.stringify(out.ax), JSON.stringify(out.axNoTag), out.axTagNodes, out.axLinkCount);
console.log(out.pages.filter(p => p.vw === 1440 && p.theme === 'light').map(p => p.n + ':' + p.h1 + '|' + p.title).join('\n'));
await b.close();
