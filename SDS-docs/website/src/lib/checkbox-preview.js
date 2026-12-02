// Documentation-only helpers for the Checkbox preview on /components/checkbox/.
// The delivered component (HTML/CSS/JavaScript) is NOT defined here: it is read back from the
// fenced html/css/js blocks of content/pages/components/checkbox.md (Figma frame 11728:182184),
// so the preview and the copyable code come from one source (SDS D10, website README).
// This file only (1) parses that Markdown, (2) composes demo markup with the delivered
// `sa-checkbox*` classes and markup pieces for exactly the variants that exist in Figma
// (primitive-checkbox 3768:315 = 64, _input-checkbox 449:4138 = 96), and (3) wraps it in an
// isolated, script-free preview document. Hover / Focus / Indeterminate are forced statically by
// a preview-only selector rewrite (Agent Core decision 25/11/2026); the CSS tab stays byte-identical.

function fail(message) { throw new Error(`checkbox.md: ${message}`); }

function fenced(markdown, lang) {
  const match = markdown.match(new RegExp('^```' + lang + '\\r?\\n([\\s\\S]*?)\\r?\\n```', 'm'));
  if (!match) fail(`missing fenced \`\`\`${lang} block`);
  return match[1];
}

function pick(html, pattern, name) {
  const match = html.match(pattern);
  if (!match) fail(`missing ${name} in the html block`);
  return match;
}

/** Server-side: read everything the preview needs from the Markdown source. */
export function readCheckboxSource(markdown) {
  const html = fenced(markdown, 'html');
  const css = fenced(markdown, 'css');
  const js = fenced(markdown, 'js');
  const text = html.replace(/\r/g, '');
  const box = pick(text, /<span class="sa-checkbox__box" aria-hidden="true">/, 'sa-checkbox__box')[0];
  const check = pick(text, /<svg class="sa-checkbox__check"[^>]*>[\s\S]*?<\/svg>/, 'sa-checkbox__check svg')[0];
  const minus = pick(text, /<span class="sa-checkbox__minus"><\/span>/, 'sa-checkbox__minus')[0];
  const count = pick(text, /<span class="sa-checkbox__count">[^<]*<\/span>/, 'sa-checkbox__count')[0];
  const contentMatch = pick(text, /^( *)<span class="sa-checkbox__content">\n([\s\S]*?)\n\1<\/span>/m, 'sa-checkbox__content');
  const indent = contentMatch[1].length;
  const content = contentMatch[0].split('\n').map(line => line.slice(indent));
  for (const selector of [':hover', ':focus-visible', ':indeterminate', '.sa-checkbox--xl', '.sa-checkbox--md', '.sa-checkbox--sm', '.sa-checkbox--only', '.sa-checkbox--flip', '.sa-checkbox--count']) {
    if (!css.includes(selector)) fail(`missing ${selector} in the css block`);
  }
  return { html, css, js, box, check, minus, count, content };
}

/* ---------- Figma variant model (names kept as in Figma, typos included) ---------- */

export const STATES = [['default', 'Default'], ['hover', 'Hover'], ['focus', 'Focus'], ['disable', 'Disable']];
// primitive-checkbox 3768:315 · Size × State × Type = 4 × 4 × 4
export const PRIMITIVE_SIZES = [
  { id: 'xl', label: 'xl', box: 20, mod: 'sa-checkbox--xl' },
  { id: 'lg', label: 'lg (main)', box: 16, mod: '' },
  { id: 'md', label: 'md', box: 14, mod: 'sa-checkbox--md' },
  { id: 'sm', label: 'sm', box: 12, mod: 'sa-checkbox--sm' },
];
export const PRIMITIVE_TYPES = [['none', 'Default'], ['checked', 'Checked'], ['indeterminate', 'Indeteriminate'], ['count', 'Number']];
// _input-checkbox 449:4138 · labeled 2 Size × 4 State × 2 Flip × 4 content = 64; only 2 × 4 × 4 = 32
export const INPUT_SIZES = [
  { id: 'md', label: 'md', box: 16, mod: '', frame: '324 × 36', onlyFrame: '16 × 16' },
  { id: 'lg', label: 'lg', box: 20, mod: 'sa-checkbox--xl', frame: '328 × 38', onlyFrame: '20 × 20' },
];
export const INPUT_CONTENTS = [['none', 'Chưa chọn'], ['checked', 'Checked'], ['indeterminate', 'Indeterminate'], ['count', 'Count Number']];
export const FLIPS = [['left', 'Left'], ['right', 'Right']];

// Property strings exactly as the _input-checkbox matrix in checkbox.md ("Cách mã hoá nội dung").
function inputProps(only, size, content) {
  if (content === 'none') return 'Checked=false';
  if (content === 'checked') return 'Checked=true';
  if (content === 'indeterminate') return only ? 'Checked=false, Indeterminate=true' : 'Checked=true, Indeterminate=true';
  if (only) return size === 'lg' ? 'Checked=false, Count Number=true, Indeterminate=Checkbox' : 'Checked=false, Count Number=true';
  return 'Checked=true, Count Number=true';
}

const STATE_COPY_NOTE = {
  hover: 'Hover = CSS :hover trên .sa-checkbox, không cần thuộc tính',
  focus: 'Focus = CSS :focus-visible khi dùng bàn phím, không cần thuộc tính',
};

/* ---------- Markup (mode = 'preview' | 'copy') ---------- */

function indentLines(lines, pad) { return lines.map(line => pad + line); }

function checkboxMarkup(source, { mod, only, flip, content, state, box }) {
  return mode => {
    const preview = mode === 'preview';
    const classes = ['sa-checkbox', only && 'sa-checkbox--only', mod, flip === 'right' && 'sa-checkbox--flip', content === 'count' && 'sa-checkbox--count'].filter(Boolean).join(' ');
    const labelAttr = preview && state === 'hover' ? ' data-sa-preview="hover"' : '';
    const attrs = [
      only ? ` aria-label="Chọn mục này (${box}px)"` : '',
      content === 'checked' || content === 'count' ? ' checked' : '',
      content === 'indeterminate' ? ' data-sa-indeterminate' : '',
      state === 'disable' ? ' disabled' : '',
      preview && state === 'focus' ? ' data-sa-preview="focus"' : '',
    ].join('');
    const lines = [
      `<label class="${classes}"${labelAttr}>`,
      `  <input class="sa-checkbox__input" type="checkbox"${attrs}>`,
      `  ${source.box}`,
      `    ${source.check}`,
      `    ${source.minus}`,
      ...(content === 'count' ? [`    ${source.count}`] : []),
      '  </span>',
      ...(only ? [] : indentLines(source.content, '  ')),
      '</label>',
    ];
    return lines.join('\n');
  };
}

/** Builds the cells shown for a panel + filter values. */
export function buildPanel(source, panelId, filters) {
  const keep = (filter, value) => !filter || filter === 'all' || filter === value;
  if (panelId === 'primitive') {
    const groups = PRIMITIVE_SIZES.filter(size => keep(filters.size, size.id)).map(size => ({
      title: `Size=${size.label} · ô ${size.box}px · class ${['sa-checkbox', 'sa-checkbox--only', size.mod].filter(Boolean).join(' ')}`,
      layout: 'box',
      cells: STATES.filter(([state]) => keep(filters.state, state)).flatMap(([state, stateLabel]) => PRIMITIVE_TYPES.filter(([type]) => keep(filters.content, type)).map(([type, typeLabel]) => ({
        variant: `primitive-checkbox · Size=${size.label}, State=${stateLabel}, Type=${typeLabel}`,
        label: `State=${stateLabel}`,
        sub: [`Type=${typeLabel}`],
        comment: `primitive-checkbox Size=${size.label}, State=${stateLabel}, Type=${typeLabel}${STATE_COPY_NOTE[state] ? ` (${STATE_COPY_NOTE[state]})` : ''}${type === 'indeterminate' ? ' · cần sa-checkbox.js' : ''}`,
        unit: checkboxMarkup(source, { mod: size.mod, only: true, content: type, state, box: size.box }),
      }))),
    }));
    return { groups };
  }
  if (panelId === 'input') {
    const groups = [];
    const cells = (only, size, flip) => STATES.filter(([state]) => keep(filters.state, state)).flatMap(([state, stateLabel]) => INPUT_CONTENTS.filter(([content]) => keep(filters.content, content)).map(([content, contentLabel]) => {
      const props = inputProps(only, size.id, content);
      const flipName = only ? 'Null' : flip === 'right' ? 'Right' : 'Left';
      const sub = [props];
      // checkbox.md "Phản hồi cho Designer" item 4: these Figma variants embed primitive State=Focus; code draws Disable.
      if (!only && state === 'disable' && content === 'none') sub.push('Figma lỗi: instance bên trong là State=Focus; code vẽ đúng Disable');
      return {
        variant: `_input-checkbox · Size=${size.label}, State=${stateLabel}, ${props}, Flip Checkbox=${flipName}, Checbox Only=${only}`,
        label: `State=${stateLabel} · ${contentLabel}`,
        sub,
        comment: `_input-checkbox Size=${size.label}, State=${stateLabel}, ${props}, Flip Checkbox=${flipName}${STATE_COPY_NOTE[state] ? ` (${STATE_COPY_NOTE[state]})` : ''}${content === 'indeterminate' ? ' · cần sa-checkbox.js' : ''}`,
        unit: checkboxMarkup(source, { mod: size.mod, only, flip, content, state, box: size.box }),
      };
    }));
    if (keep(filters.kind, 'label')) {
      for (const size of INPUT_SIZES.filter(item => keep(filters.size, item.id))) {
        for (const [flip, flipLabel] of FLIPS.filter(([flip]) => keep(filters.flip, flip))) {
          const classes = ['sa-checkbox', size.mod, flip === 'right' && 'sa-checkbox--flip'].filter(Boolean).join(' ');
          groups.push({ title: `Có nhãn · Size=${size.label} · Flip Checkbox=${flipLabel} · khung ${size.frame} · class ${classes}`, layout: 'labeled', cells: cells(false, size, flip) });
        }
      }
    }
    if (keep(filters.kind, 'only')) {
      for (const size of INPUT_SIZES.filter(item => keep(filters.size, item.id))) {
        const classes = ['sa-checkbox', 'sa-checkbox--only', size.mod].filter(Boolean).join(' ');
        groups.push({ title: `Chỉ ô chọn (Checbox Only=true) · Size=${size.label} · Flip Checkbox=Null · khung ${size.onlyFrame} · class ${classes}`, layout: 'box', cells: cells(true, size, null) });
      }
    }
    return { groups };
  }
  if (panelId === 'example') return { example: true, groups: [] };
  return fail(`unknown panel ${panelId}`);
}

/* ---------- Rendering ---------- */

const escapeAttr = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function renderCell(cell) {
  const text = `<div class="pv-text"><div class="pv-label">${cell.label}</div>${cell.sub.map(line => `<div class="pv-sub">${line}</div>`).join('')}</div>`;
  if (!cell.unit) return `<div class="pv-cell pv-missing"><div class="pv-stage" aria-hidden="true">—</div>${text}<div class="pv-sub">Không có trong Figma</div></div>`;
  // `inert`: the gallery is a static picture of each Figma variant (no click/Tab changes it); viewer chrome only.
  return `<div class="pv-cell" data-variant="${escapeAttr(cell.variant)}"><div class="pv-stage"><div class="pv-unit" inert>${cell.unit('preview')}</div></div>${text}</div>`;
}

export function renderPreviewBody(source, panel) {
  // The example keeps the article's 300px Figma label. The outer region scrolls sideways when the frame is narrower
  // (320px) and is the one keyboard stop; the markup inside stays `inert` (static picture, as the gallery cells).
  if (panel.example) return `<div class="pv-example" tabindex="0" role="region" aria-label="Ví dụ trong bài, cuộn ngang nếu rộng hơn khung xem"><div class="pv-example-body" inert>${source.html}</div></div>`;
  // The labeled grid (fixed 324/328px frames) is the sideways scroll region at narrow widths: one keyboard stop per group.
  const region = group => group.layout === 'labeled' ? ` tabindex="0" role="region" aria-label="${escapeAttr(group.title)} (cuộn ngang nếu rộng hơn khung xem)"` : '';
  return panel.groups.map(group => `<section class="pv-group"><h3 class="pv-title">${group.title}</h3><div class="pv-${group.layout}"${region(group)}>${group.cells.map(renderCell).join('')}</div></section>`).join('');
}

/** The HTML tab: delivered markup for exactly what the preview shows (no docs chrome, no data-sa-preview). */
export function renderCopyHtml(source, panel) {
  if (panel.example) return source.html;
  const lines = [];
  for (const group of panel.groups) {
    lines.push(`<!-- ${group.title} -->`);
    for (const cell of group.cells) {
      if (!cell.unit) { lines.push(`<!-- ${cell.label}: không có trong Figma -->`); continue; }
      lines.push(`<!-- ${cell.comment} -->`, '<div>', ...indentLines(cell.unit('copy').split('\n'), '  '), '</div>');
    }
    lines.push('');
  }
  return lines.join('\n').trim();
}

// Preview-only (Agent Core decision 25/11/2026): State=Hover/Focus and Indeterminate are shown statically.
// Each pseudo-class gains one attribute alternative of equal specificity, so the delivered
// declarations and cascade order apply unchanged. The CSS tab shows the untouched source.
export const PREVIEW_REWRITES = [
  [':hover', ':is(:hover, [data-sa-preview="hover"])'],
  [':focus-visible', ':is(:focus-visible, [data-sa-preview="focus"])'],
  [':indeterminate', ':is(:indeterminate, [data-sa-indeterminate])'],
];
export function previewCss(css) {
  return PREVIEW_REWRITES.reduce((text, [from, to]) => text.replaceAll(from, to), css);
}

const chrome = `
@font-face { font-family: "Public Sans"; font-weight: 400; src: url(/fonts/public-sans/public-sans-400-normal.ttf) format("truetype"); }
@font-face { font-family: "Public Sans"; font-weight: 500; src: url(/fonts/public-sans/public-sans-500-normal.ttf) format("truetype"); }
@font-face { font-family: "Public Sans"; font-weight: 600; src: url(/fonts/public-sans/public-sans-600-normal.ttf) format("truetype"); }
@font-face { font-family: "Public Sans"; font-weight: 700; src: url(/fonts/public-sans/public-sans-700-normal.ttf) format("truetype"); }
:root { color-scheme: light; }
*, *::before, *::after { box-sizing: border-box; }
html { background: Canvas; }
body { margin: 0; padding: 24px 20px; color: CanvasText; background: Canvas; font: 400 13px/1.5 "Public Sans", system-ui, sans-serif; }
@media (max-width: 420px) { body { padding: 16px 12px; } }
.pv-group + .pv-group { margin-top: 28px; padding-top: 20px; border-top: 1px solid color-mix(in srgb, CanvasText 14%, transparent); }
.pv-title { margin: 0 0 16px; font-size: 13px; font-weight: 600; line-height: 1.5; overflow-wrap: anywhere; }
.pv-box { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; align-items: start; }
@media (min-width: 520px) { .pv-box { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.pv-label { font-size: 12px; font-weight: 600; line-height: 1.5; }
.pv-sub { color: GrayText; font-size: 11px; line-height: 1.5; overflow-wrap: anywhere; }
.pv-text { display: grid; gap: 2px; min-width: 0; }
.pv-cell { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; text-align: center; }
.pv-stage { display: flex; align-items: center; justify-content: center; min-height: 40px; max-width: 100%; padding: 4px; }
.pv-missing .pv-stage { color: GrayText; }
/* Labeled checkbox is 324 or 328px wide (fixed 300px label, as Figma, never shrunk): on narrow screens the grid scrolls sideways inside the preview. */
.pv-labeled { display: grid; grid-template-columns: repeat(auto-fill, minmax(334px, 1fr)); gap: 20px 24px; align-items: start; max-width: 100%; overflow-x: auto; }
.pv-labeled:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
.pv-labeled .pv-cell { align-items: flex-start; text-align: left; }
.pv-labeled .pv-stage { justify-content: flex-start; width: 100%; padding: 4px 4px 4px 2px; }
.pv-example { max-width: 100%; overflow-x: auto; }
.pv-example:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
.pv-example-body > div { margin-bottom: 16px; }
`;

export function buildPreviewDoc(source, panel) {
  const body = renderPreviewBody(source, panel);
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; font-src 'self'; style-src 'unsafe-inline'; script-src 'none'"><style>${chrome}</style><style>${previewCss(source.css)}</style></head><body>${body}</body></html>`;
}
