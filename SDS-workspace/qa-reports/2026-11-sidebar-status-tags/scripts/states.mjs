import { chromium } from 'file:///E:/Test-Codex/Docs-SMA-27102026/SmartAds%20-%20SDS/SDS-docs/website/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const BASE = 'http://127.0.0.1:4399';
const labels = { 'in-review': 'In Review', beta: 'BETA', new: 'New', error: 'Error' };
const b = await chromium.launch({ channel: 'chrome', headless: true });
const res = { colors: [], hit: [], focus: [], tab: [] };
for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: theme });
  const p = await ctx.newPage();
  await p.goto(BASE + '/components/avatar/'); await p.waitForLoadState('networkidle');
  await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
  const sbBg = await p.evaluate(() => getComputedStyle(document.querySelector('aside.sa-sidebar')).backgroundColor);
  res['vars_' + theme] = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); return Object.fromEntries(['--sa-color-yellow-50','--sa-color-yellow-100','--sa-color-yellow-200','--sa-color-yellow-600','--sa-color-opacity-yellow-10','--sa-color-blue-50','--sa-color-blue-100','--sa-color-blue-200','--sa-color-blue-600','--sa-color-opacity-blue-10','--sa-color-green-50','--sa-color-green-100','--sa-color-green-200','--sa-color-green-600','--sa-color-opacity-green-8','--sa-color-opacity-red-10','--sa-color-neutral-950','--sa-component-button-surface-danger-subtle','--sa-border-error-muted','--sa-component-button-border-danger-subtle','--sa-component-button-border-danger-default','--sa-radius-lg'].map(v => [v, cs.getPropertyValue(v).trim()])); });
  for (const type of Object.keys(labels)) {
    for (const [state, rowName] of [['rest', 'Overview'], ['hover', 'Overview'], ['selected', 'Avatar']]) {
      await p.mouse.move(700, 500);
      const li = p.locator('aside.sa-sidebar .sa-nav-item', { has: p.locator(`a:text-is("${rowName}")`) }).first();
      await li.scrollIntoViewIfNeeded();
      await li.evaluate((el, a) => { const t = el.querySelector('.sa-nav-tag'); t.dataset.tag = a.type; t.textContent = a.label; }, { type, label: labels[type] });
      if (state === 'hover') { const bx = await li.locator('a').boundingBox(); await p.mouse.move(bx.x + 20, bx.y + bx.height / 2); }
      const d = await li.evaluate(el => { const t = el.querySelector('.sa-nav-tag'); const a = el.querySelector('a'); const g = e => { const cs = getComputedStyle(e); return { bg: cs.backgroundColor, border: cs.borderTopColor, color: cs.color }; }; return { tag: g(t), link: g(a), hov: a.matches(':hover') }; });
      res.colors.push({ theme, type, state, sbBg, ...d });
    }
  }
  await p.mouse.move(700, 500);
  await p.evaluate(()=>{window.scrollTo(0,0);document.querySelector('aside.sa-sidebar').scrollTop=0;});
  const li = p.locator('aside.sa-sidebar .sa-nav-item', { has: p.locator('a:text-is("FAQ")') }).first();
  console.log(await p.evaluate(()=>[scrollY,innerHeight]));
  const tb = await li.locator('.sa-nav-tag').boundingBox();
  const cx = tb.x + tb.width / 2, cy = tb.y + tb.height / 2;
  await p.mouse.move(cx, cy);
  const hit = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return { el: e.tagName + '.' + e.className, text: e.textContent, linkHover: document.querySelector('a[href="/introduction/faq/"]').matches(':hover') }; }, [cx, cy]);
  await p.mouse.click(cx, cy); await p.waitForURL('**/introduction/faq/**');
  res.hit.push({ theme, ...hit, url: p.url() });
  await ctx.close();
}
for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: theme });
  const p = await ctx.newPage();
  await p.goto(BASE + '/components/avatar/'); await p.waitForLoadState('networkidle');
  await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
  const seq = [];
  await p.locator('body').click({ position: { x: 700, y: 5 } });
  for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); const s = await p.evaluate(() => { const e = document.activeElement; return { tag: e.tagName, text: (e.textContent || '').trim().slice(0, 30), insideSidebar: !!e.closest('aside.sa-sidebar'), isTag: e.classList.contains('sa-nav-tag') }; }); seq.push(s); }
  res.tab.push({ theme, seq: seq.filter(s => s.insideSidebar).map(s => s.text), anyTagFocus: seq.some(s => s.isTag), first10: seq.slice(0, 10).map(s => s.tag + ':' + s.text) });
  await p.evaluate(() => { const set = (n, t, l) => { const li = [...document.querySelectorAll('aside.sa-sidebar .sa-nav-item')].find(x => x.querySelector('a').textContent.trim() === n); const tg = li.querySelector('.sa-nav-tag'); tg.dataset.tag = t; tg.textContent = l; }; set('Design System?', 'beta', 'BETA'); set('Principles', 'new', 'New'); set('Getting Started', 'error', 'Error'); });
  await p.locator('aside.sa-sidebar').screenshot({ path: `${QA}/state-4tags-rest-${theme}-1440.png` });
  const hl = p.locator('aside.sa-sidebar a:text-is("Design System?")'); const hb = await hl.boundingBox();
  await p.mouse.move(hb.x + 10, hb.y + 10);
  await p.screenshot({ path: `${QA}/state-hover-beta-${theme}-1440.png`, clip: { x: 0, y: 64, width: 260, height: 260 } });
  await p.mouse.move(700, 500);
  await p.locator('aside.sa-sidebar a:text-is("Overview")').focus();
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab');
  const fo = await p.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); const r = a.getBoundingClientRect(); return { name: a.textContent.trim(), fv: a.matches(':focus-visible'), outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor, offset: cs.outlineOffset, shadow: cs.boxShadow, bg: cs.backgroundColor, rect: [r.x, r.y, r.width, r.height] }; });
  res.focus.push({ theme, ...fo });
  await p.screenshot({ path: `${QA}/state-focus-visible-${theme}-1440.png`, clip: { x: 0, y: 64, width: 260, height: 260 } });
  res['ax_' + theme] = await p.evaluate(() => { const a = document.querySelector('a[href="/components/avatar/"]'); const d = document.getElementById(a.getAttribute('aria-describedby')); return { name: a.textContent, describedby: a.getAttribute('aria-describedby'), descText: d?.textContent, descHidden: d?.getAttribute('aria-hidden') }; });
  if (theme === 'light') { try { res.ariaSnapshot = await p.locator('aside.sa-sidebar').ariaSnapshot(); } catch (e) { res.ariaSnapshot = 'ERR ' + e.message; } }
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } }); const p = await ctx.newPage();
  const bad = []; p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  const pages = ['/', '/introduction/design-system/', '/introduction/principles/', '/introduction/getting-started/', '/introduction/ai-agents/', '/introduction/faq/', '/introduction/glossary/', '/resource/figma/', '/foundation/colors/', '/foundation/typography/', '/foundation/spacing/', '/foundation/layout/', '/foundation/icons/', '/foundation/logo/', '/components/checkbox/', '/components/radio-button/', '/components/avatar/', '/components/button/', '/patterns/forms/'];
  res.dup = [];
  for (const u of pages) { await p.goto(BASE + u); await p.waitForLoadState('networkidle'); res.dup.push({ u, ...(await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); const d = ids.filter((x, i) => ids.indexOf(x) !== i); const tagIds = [...document.querySelectorAll('.sa-nav-tag')].map(e => e.id); const broken = [...document.querySelectorAll('a[aria-describedby]')].filter(a => !document.getElementById(a.getAttribute('aria-describedby'))).length; return { dupIds: [...new Set(d)], tags: tagIds.length, uniqueTagIds: new Set(tagIds).size, brokenDesc: broken, desktop: tagIds.filter(i => i.includes('-desktop-')).length, menu: tagIds.filter(i => i.includes('-menu-')).length }; })) }); }
  res.bad = [...new Set(bad)];
  await ctx.close();
}
fs.writeFileSync(`${QA}/states.json`, JSON.stringify(res, null, 1));
console.log('ok');
await b.close();
