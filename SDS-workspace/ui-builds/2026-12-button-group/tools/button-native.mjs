// Chuyển dữ liệu Button đã đọc từ Figma (renderer canonical + button-source.json của task Button, CHỈ ĐỌC)
// thành CSS/HTML ngữ nghĩa: mỗi nút = MỘT <button> với class `sa-button sa-button--<type> sa-button--<size>`,
// trạng thái viết bằng :hover / :focus-visible / :active / :disabled / [aria-disabled="true"] trên chính nút.
// Không còn 5 khung trạng thái song song, không còn ID Figma trong HTML/CSS. Truy vết trả về riêng (trace) để ghi vào source/.
// Quyết định người dùng 02/12/2026 (Alert + Button Group). Dùng chung, giống hệt ở hai task Alert và Button Group.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';

export async function createNativeButtons({buttonOut, sdsDocs}) {
  const {createButtonRenderer} = await import(pathToFileURL(path.join(buttonOut, 'native/button-component.js')).href);
  const source = JSON.parse(fs.readFileSync(path.join(buttonOut, 'button-source.json'), 'utf8'));
  const renderer = createButtonRenderer(source);
  const tokens = JSON.parse(fs.readFileSync(path.join(sdsDocs, 'tokens/generated/tokens.json'), 'utf8'));
  const byCss = {};
  for (const c of Object.values(tokens.collections)) for (const [name, t] of Object.entries(c.tokens)) (byCss[t.css] ??= []).push({name, gate: t.gate});

  const hex = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return s.trim();
    const [r, g, b, a = 1] = m[1].split(',').map(Number);
    const h = [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    return +a >= 0.999 ? `#${h}` : `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${+(+a).toFixed(3)})`;
  };
  // Một giá trị CSS của renderer → giá trị bàn giao + chú thích token
  function value(raw) {
    const notes = []; const keep = [];
    let out = raw.replace(/var\((--sa-[\w-]+),((?:[^()]|\([^()]*\))+)\)/g, (_, css, fb) => {
      const fallback = /rgba?\(/.test(fb) ? hex(fb) : fb.trim();
      const hits = byCss[css] || [];
      const pass = hits.find(h => h.gate === 'A' || h.gate === 'B');
      if (pass) { keep.push(`var(${css}, ${fallback})`); return `@@${keep.length - 1}@@`; }
      notes.push(hits.length ? `${hits.map(h => h.name).join(' | ')} (gate ${hits[0].gate})` : `${css.slice(5)} ([NOT FOUND] snapshot)`);
      keep.push(fallback); return `@@${keep.length - 1}@@`;
    }).replace(/rgba?\([^)]*\)/g, (m) => { notes.push('literal Figma, không bind variable'); return hex(m); });
    out = out.replace(/@@(\d+)@@/g, (_, i) => keep[+i]);
    return {v: out, note: notes.length ? [...new Set(notes)].join('; ') : ''};
  }
  const declMap = (s) => Object.fromEntries((s || '').split(';').filter(Boolean).map(d => { const i = d.indexOf(':'); return [d.slice(0, i), d.slice(i + 1)]; }));
  const tidy = (v) => { const p = v.split(/\s+(?![^(]*\))/); return p.length === 4 && p[0] === p[2] && p[1] === p[3] ? (p[0] === p[1] ? p[0] : `${p[0]} ${p[1]}`) : v; };

  function extract(id) {
    const bools = renderer.booleanProperties(id).filter(b => /icon/i.test(b.name));
    const variant = renderer.variants.find(v => v.id === id);
    const iconOnly = /only/i.test(variant.props['Icon Position'] || '');
    const instanceValues = iconOnly ? {} : Object.fromEntries(bools.map(b => [b.name, false]));
    const out = renderer.render(id, {label: 'X', instanceValues});
    const rules = {}; for (const m of out.css.matchAll(/\.([\w-]+)\{([^}]*)\}/g)) rules[m[1]] = declMap(m[2]);
    const states = {};
    for (const fm of out.items[0].html.matchAll(/<span class="sa-button-frame" data-sa-state="(\w+)" data-sa-source="([^"]+)"[^>]*>(.*?)<\/span><\/span>(?=<span class="sa-button-frame"|<\/button>)/g)) {
      const classes = [...fm[3].matchAll(/class="sa-button-(?:node|glyph) ([\w-]+)"/g)].map(m => m[1]);
      const st = {source: fm[2]};
      st.root = rules[classes[0]];
      for (const c of classes.slice(1)) {
        const d = rules[c];
        if (c.startsWith('sa-button-mask-')) st.icon = d;
        else if (d['font-size']) st.text = d;
        else if (d.left === '-2px') st.ring = d;
        else if (d.position === 'absolute' || /position:absolute/.test(JSON.stringify(d))) st.layer = d;
        else if (d.padding && !st.label) st.label = d;
      }
      states[fm[1]] = st;
    }
    return {id, name: variant.name, iconOnly, iconBooleansOff: Object.keys(instanceValues), states};
  }

  // Cùng specificity cho mọi state (:where bọc phần loại trừ) → thứ tự nguồn quyết định: Hover < Focus < Press < Disable.
  const SEL = {
    Default: (m) => [m],
    Hover: (m) => [`${m}:hover:where(:not(:disabled):not([aria-disabled="true"]))`],
    Focus: (m) => [`${m}:focus-visible`],
    Press: (m) => [`${m}:active:where(:not(:disabled):not([aria-disabled="true"]))`],
    Disable: (m) => [`${m}:disabled`, `${m}[aria-disabled="true"]`],
  };
  const line = (prop, raw) => { const {v, note} = value(raw); return `  ${prop}: ${tidy(v)};${note ? ` /* ${note} */` : ''}`; };

  function css(spec) {
    const ex = extract(spec.id); const m = `.sa-button.sa-button--${spec.type}.sa-button--${spec.size}`;
    const blocks = [];
    for (const state of ['Default', 'Hover', 'Focus', 'Press', 'Disable']) {
      const st = ex.states[state]; if (!st) continue;
      const sel = SEL[state](m);
      const r = st.root; const body = [];
      if (r.padding) body.push(line('padding', r.padding));
      if (r['border-radius']) body.push(line('border-radius', r['border-radius']));
      body.push(line('background-color', r['background-color'] || 'transparent'));
      body.push(line('box-shadow', r['box-shadow'] || 'none'));
      if (r['min-height']) body.push(line('min-height', r['min-height']));
      body.push(`  opacity: ${r.opacity ? +(+r.opacity).toFixed(2) : 1};`);
      if (st.text) body.push(line('color', st.text.color));
      blocks.push(`${sel.join(',\n')} {\n${body.join('\n')}\n}`);
      if (st.layer) blocks.push(`${sel.map(s => `${s}::before`).join(',\n')} {\n${line('background-color', st.layer['background-color'] || 'transparent')}\n}`);
      if (st.icon) blocks.push(`${sel.map(s => `${s} .sa-button__icon`).join(',\n')} {\n${line('background-color', st.icon['background-color'])}\n  -webkit-mask-image: ${st.icon['mask-image'].replace('url("/figma/', 'url("../figma/')};\n  mask-image: ${st.icon['mask-image'].replace('url("/figma/', 'url("../figma/')};\n}`);
      if (st.ring) blocks.push(`${sel.map(s => `${s}::after`).join(',\n')} {\n  content: "";\n  inset: -2px;\n${line('border-radius', st.ring['border-radius'])}\n${line('box-shadow', st.ring['box-shadow'])}\n}`);
    }
    const d = ex.states.Default; const t = d.text; const lab = d.label;
    const shared = [];
    if (lab) shared.push(`${m} .sa-button__label {\n${line('padding', lab.padding)}\n}`);
    if (t) shared.push(`${m} .sa-button__label {\n${line('font-family', t['font-family'])}\n  font-weight: ${t['font-weight']};\n  font-size: ${t['font-size']}; /* typography/size/fs-xl (gate E: scale-order) */\n  line-height: 1.2;\n  min-height: ${t.height}; /* khung chữ Figma cao ${t.height} */\n}`);
    if (d.icon) shared.push(`${m} .sa-button__icon {\n  width: ${d.icon.width};\n  height: ${d.icon.height};\n  -webkit-mask-size: ${d.icon.width} ${d.icon.height};\n  mask-size: ${d.icon.width} ${d.icon.height};\n}`);
    return {css: `/* ${spec.label} — dữ liệu Button đã đọc từ Figma (truy vết: source/button-slot.json) */\n${[...shared, ...blocks].join('\n')}`, trace: {modifier: `sa-button--${spec.type} sa-button--${spec.size}`, label: spec.label, figmaVariant: ex.name, figmaIds: Object.fromEntries(Object.entries(ex.states).map(([k, v]) => [k, v.source])), iconBooleansOff: ex.iconBooleansOff}};
  }

  const BASE = `/*
 * Nút Button có sẵn nhúng trong component khác — CSS của COMPONENT BUTTON (không phải CSS của component chứa nó).
 * Mỗi nút là MỘT <button>; trạng thái viết bằng :hover / :focus-visible / :active / :disabled / [aria-disabled="true"].
 * Giá trị lấy từ dữ liệu Button đã đọc từ Figma (renderer + button-source.json của task Button, chỉ đọc), sinh bằng tools/build-button-slot.mjs.
 * Token qua gate A/B: var(--sa-…, giá trị Light); gate E / không có trong snapshot: giữ giá trị + comment tên Figma.
 */
@font-face { font-family: "Public Sans"; font-style: normal; font-weight: 600; font-display: swap; src: url("../fonts/public-sans/public-sans-600-normal.ttf") format("truetype"); }
.sa-button {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  margin: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  vertical-align: middle;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
}
.sa-button:focus { outline: none; }
.sa-button:disabled,
.sa-button[aria-disabled="true"] { cursor: default; }
/* Lớp trạng thái (state-layer trong Figma) */
.sa-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  pointer-events: none;
}
/* Vòng focus (chỉ có ở trạng thái Focus của Figma) */
.sa-button::after {
  position: absolute;
  z-index: 0;
  pointer-events: none;
}
.sa-button__label {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
}
.sa-button__icon {
  position: relative;
  z-index: 2;
  display: block;
  flex-shrink: 0;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: 0 0;
  mask-position: 0 0;
}
`;
  function html(spec, label) {
    const cls = `sa-button sa-button--${spec.type} sa-button--${spec.size}`;
    if (spec.iconOnly) return `<button type="button" class="${cls} sa-button--icon-only" aria-label="${label}"><span class="sa-button__icon" aria-hidden="true"></span></button>`;
    return `<button type="button" class="${cls}"><span class="sa-button__label">${label}</span></button>`;
  }
  return {BASE, css, html, extract};
}
