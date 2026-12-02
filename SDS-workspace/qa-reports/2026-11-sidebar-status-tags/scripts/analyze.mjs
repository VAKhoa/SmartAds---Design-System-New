import fs from 'node:fs';
const QA = 'E:/Test-Codex/Docs-SMA-27102026/SmartAds - SDS/SDS-workspace/qa-reports/2026-11-sidebar-status-tags';
const s = JSON.parse(fs.readFileSync(`${QA}/states.json`));
const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/)[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 }; };
const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
const lum = c => { const t = [c.r, c.g, c.b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const hsl = c => { const r = c.r / 255, g = c.g / 255, b = c.b / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; } h = (h * 60 + 360) % 360; const l = (mx + mn) / 2; const sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0; return `h${Math.round(h)} s${Math.round(sat * 100)} l${Math.round(l * 100)}`; };
const rows = [];
for (const r of s.colors) {
  const sb = parse(r.sbBg);
  let base = r.state === 'rest' ? sb : over(parse(r.link.bg), sb);
  const tagBgOver = over(parse(r.tag.bg), base);
  const text = parse(r.tag.color);
  rows.push({ theme: r.theme, type: r.type, state: r.state, hov: r.hov, linkBg: r.link.bg, base: hex(base), tagBg: r.tag.bg, tagBgComposite: hex(tagBgOver), border: hex(parse(r.tag.border)), text: hex(text), contrast: +cr(text, tagBgOver).toFixed(2), bgHSL: hsl(tagBgOver), borderHSL: hsl(parse(r.tag.border)), textHSL: hsl(text) });
}
console.table(rows.map(r => ({ ...r, linkBg: undefined, tagBg: undefined })));
fs.writeFileSync(`${QA}/contrast.json`, JSON.stringify(rows, null, 1));
console.log(JSON.stringify(s.vars_light, null, 0)); console.log(JSON.stringify(s.vars_dark, null, 0));
console.log(JSON.stringify(s.hit)); console.log(JSON.stringify(s.focus)); console.log(JSON.stringify(s.tab, null, 0));
console.log(JSON.stringify(s.ax_light), JSON.stringify(s.ax_dark));
console.log(s.ariaSnapshot.split('\n').slice(0, 30).join('\n'));
console.log(JSON.stringify(s.dup.map(d => [d.u, d.dupIds.length, d.tags, d.uniqueTagIds, d.brokenDesc, d.desktop, d.menu]))); console.log(s.bad);
