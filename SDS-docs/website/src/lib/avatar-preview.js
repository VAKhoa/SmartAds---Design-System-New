// Documentation-only helpers for the Avatar preview on /components/avatar/.
// The delivered component (HTML/CSS/JavaScript) is NOT defined here: it is read back from the
// fenced html/css/js blocks of content/pages/components/avatar.md (Figma node 11667:52598), so the
// preview and the copyable code come from one source (SDS D10, website README).
// This file only (1) parses that Markdown, (2) composes demo markup that uses the delivered
// `sa-avatar*` classes for exactly the variants/states that exist in Figma 11667:52598, and (3) wraps it in an
// isolated, script-free preview document. The avatar picture is the real Figma image (public/figma/avatar/).

export const SIZE_NAMES = ['4xs', '3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'];
export const INDICATOR_SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
export const GENERIC_SIZES = ['xs', 'sm', 'md', 'lg'];
export const GROUP_SIZES = ['sm', 'md', 'lg', 'xl'];
const TYPES = ['default', 'verify', 'dot'];
const TYPE_LABEL = { default: 'Default', verify: 'Verify', dot: 'Dot' };
const STYLE_LABEL = { text: 'Text', generic: 'Generic avatar' };

function fail(message) { throw new Error(`avatar.md: ${message}`); }

function fenced(markdown, lang) {
  const match = markdown.match(new RegExp('^```' + lang + '\\r?\\n([\\s\\S]*?)\\r?\\n```', 'm'));
  if (!match) fail(`missing fenced \`\`\`${lang} block`);
  return match[1];
}

function escapeRegExp(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function ruleBody(css, selector) {
  const match = css.match(new RegExp(escapeRegExp(selector) + '\\s*\\{([^}]*)\\}'));
  if (!match) fail(`missing CSS rule ${selector}`);
  return match[1];
}

function px(body, name, fallback) {
  const match = body.match(new RegExp(escapeRegExp(name) + ':\\s*([\\d.]+)px'));
  if (match) return Number(match[1]);
  if (fallback !== undefined) return fallback;
  return fail(`missing ${name}`);
}

function statusFactor(body, fallback) {
  const match = body.match(/--sa-avatar-status-size:\s*calc\(.*\*\s*([\d.]+)\)/);
  if (match) return Number(match[1]);
  if (fallback !== undefined) return fallback;
  return fail('missing status-size factor');
}

const round = value => Math.round(value * 100) / 100;

/** Server-side: read everything the preview needs from the Markdown source. */
export function readAvatarSource(markdown) {
  const html = fenced(markdown, 'html');
  const css = fenced(markdown, 'css');
  const js = fenced(markdown, 'js');

  const sprite = html.match(/<svg width="0"[\s\S]*?<\/svg>/)?.[0] || fail('missing verified sprite');
  const silhouette = html.match(/<span class="sa-avatar__silhouette" aria-hidden="true">\s*(<svg[\s\S]*?<\/svg>)\s*<\/span>/)?.[1] || fail('missing silhouette markup');
  const verified = html.match(/<svg class="sa-avatar__verified"[\s\S]*?<\/svg>/)?.[0] || fail('missing verified markup');

  const base = ruleBody(css, '.sa-avatar');
  const baseBorder = px(base, '--sa-avatar-status-border');
  const baseFactor = statusFactor(base);
  const sizes = {};
  for (const name of SIZE_NAMES) {
    const body = ruleBody(css, `.sa-avatar--${name}`);
    const size = px(body, '--sa-avatar-size');
    sizes[name] = { px: size, statusPx: round(size * statusFactor(body, baseFactor)), statusBorder: px(body, '--sa-avatar-status-border', baseBorder) };
  }
  const indicators = {};
  for (const name of INDICATOR_SIZES) {
    const body = ruleBody(css, `.sa-avatar-indicator--${name}`);
    indicators[name] = { px: px(body, '--sa-avatar-indicator-size'), ring: px(body, '--sa-avatar-indicator-ring') };
  }
  const groups = {};
  for (const name of GROUP_SIZES) {
    const body = ruleBody(css, `.sa-avatar-group--${name}`);
    const size = px(body, '--sa-avatar-size');
    const overlap = px(body, '--sa-avatar-group-overlap');
    groups[name] = { px: size, overlap, ring: px(body, '--sa-avatar-group-ring'), width: round(5 * size - 4 * overlap) };
  }

  const matrix = [...markdown.matchAll(/^\| (Text|Generic avatar) \| (Green|Gray|Gradient) \| (.+?) \| (.+?) \| (.+?) \|\s*$/gm)].map(row => ({
    style: row[1] === 'Text' ? 'text' : 'generic',
    color: row[2].toLowerCase(),
    available: { default: row[3].trim().startsWith('có'), verify: row[4].trim().startsWith('có'), dot: row[5].trim().startsWith('có') },
  }));
  if (matrix.length !== 6) fail(`variant matrix has ${matrix.length} rows, expected 6`);

  return { html, css, js, sprite, silhouette, verified, sizes, indicators, groups, matrix };
}

/* ---------- Demo markup: composed from the delivered sa-avatar* classes ---------- */

/** The one real Figma image (imageHash 85d4b947..., 400x400) used by every avatar photo in the file.
 *  Preview loads it from this site (CSP img-src 'self'); the HTML tab shows the delivered `avatar.png`. */
export const PHOTO_PREVIEW_SRC = '/figma/avatar/avatar.png';
export const PHOTO_COPY_SRC = 'avatar.png';

const NAMES = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];

// Inside an avatar the dot is Online=True only (the offline dot exists only as the standalone indicator set).
function dotMarkup() {
  return '<span class="sa-avatar__status"><span class="sa-avatar__sr">, đang online</span></span>';
}

function indicatorMarkup(size, online) {
  return () => `<span class="sa-avatar-indicator sa-avatar-indicator--${size}${online ? '' : ' sa-avatar-indicator--offline'}"><span class="sa-avatar__sr">${online ? 'Đang online' : 'Không online'}</span></span>`;
}

function photoAvatar(source, { size, state = 'enable', dot = false, photo = 0, extraClass = '', name = NAMES[photo % NAMES.length] }) {
  return mode => {
    const tag = state === 'enable' ? 'span' : 'button';
    const attrs = state === 'enable' ? '' : state === 'focus' ? ` type="button"${mode === 'preview' ? ' data-sa-preview="focus"' : ''}` : ' type="button" disabled';
    const label = state === 'disable' ? `${name} (đã vô hiệu hóa)` : name;
    const src = mode === 'preview' ? PHOTO_PREVIEW_SRC : PHOTO_COPY_SRC;
    return [
      `<${tag}${attrs} class="sa-avatar${size ? ` sa-avatar--${size}` : ''}${extraClass ? ` ${extraClass}` : ''}">`,
      `  <img class="sa-avatar__image" src="${src}" alt="${label}">`,
      dot ? `  ${dotMarkup()}` : null,
      `</${tag}>`,
    ].filter(Boolean).join('\n');
  };
}

function genericAvatar(source, { size, style, color, type }) {
  return () => {
    // Figma quirk (bài, mục _generic-avatar): Style=Generic avatar + Gradient hiển thị chữ "AJ".
    const content = style === 'text' || color === 'gradient'
      ? '  <span class="sa-avatar__initials" aria-hidden="true">AJ</span>'
      : `  <span class="sa-avatar__silhouette" aria-hidden="true">\n    ${source.silhouette}\n  </span>`;
    const who = style === 'text' || color === 'gradient' ? 'An Jun' : 'Người dùng chưa có ảnh';
    const extra = type === 'verify' ? `  ${source.verified}` : type === 'dot' ? '  <span class="sa-avatar__status"></span>' : null;
    const sr = type === 'verify' ? `${who}, đã xác minh` : type === 'dot' ? `${who}, đang online` : who;
    return [
      `<span class="sa-avatar sa-avatar--${size} sa-avatar--${color}">`,
      content,
      extra,
      `  <span class="sa-avatar__sr">${sr}</span>`,
      `</span>`,
    ].filter(Boolean).join('\n');
  };
}

function groupMarkup(size) {
  return mode => {
    const items = NAMES.map((name, index) => `  <span class="sa-avatar sa-avatar--bordered"><img class="sa-avatar__image" src="${mode === 'preview' ? PHOTO_PREVIEW_SRC : PHOTO_COPY_SRC}" alt="${name}"></span>`);
    return [
      `<div class="sa-avatar-group sa-avatar-group--${size}" role="group" aria-label="Thành viên chiến dịch (${size})">`,
      ...items,
      '  <span class="sa-avatar sa-avatar--gray sa-avatar--count">',
      '    <span class="sa-avatar__initials" aria-hidden="true">+9</span>',
      '    <span class="sa-avatar__sr">Và 9 người khác</span>',
      '  </span>',
      '</div>',
    ].join('\n');
  };
}

/* ---------- Panels: each returns { layout, groups:[{ title, cells:[{ label, sub, comment, unit|null }] }] } ---------- */

export function buildPanel(source, panel, options) {
  if (panel === 'size') {
    const { state, online } = options;
    return { layout: 'size', groups: [{ cells: SIZE_NAMES.map(name => {
      const info = source.sizes[name];
      return {
        label: name,
        sub: [`${info.px}px`, ...(online ? [`chấm ${info.statusPx}px`, `viền ${info.statusBorder}px`] : [])],
        comment: `${name} · ${info.px}px`,
        unit: photoAvatar(source, { size: name, state, dot: online }),
      };
    }) }] };
  }
  if (panel === 'indicator') {
    // Standalone dots of the component set primitive-avatar-online-indicator (Size xs..2xl x Online True/False).
    return { layout: 'indicator', groups: [[true, 'Online = True'], [false, 'Online = False']].map(([online, title]) => ({
      title,
      cells: INDICATOR_SIZES.map(name => {
        const info = source.indicators[name];
        return { label: name, sub: [`phần tô ${info.px}px`, `viền ${info.ring}px`], comment: `${name} · ${title}`, unit: indicatorMarkup(name, online) };
      }),
    })) };
  }
  if (panel === 'generic') {
    const sizes = options.size === 'all' ? GENERIC_SIZES : [options.size];
    return { layout: 'matrix', groups: source.matrix.map(row => ({
      title: `${STYLE_LABEL[row.style]} · ${row.color[0].toUpperCase()}${row.color.slice(1)}`,
      cells: TYPES.map(type => {
        if (!row.available[type]) return { label: TYPE_LABEL[type], sub: ['Không có trong Figma'], unit: null };
        const units = sizes.map(size => genericAvatar(source, { size, style: row.style, color: row.color, type }));
        const quirk = row.style === 'generic' && row.color === 'gradient';
        return {
          label: TYPE_LABEL[type],
          sub: [sizes.map(size => `${size}`).join(' · ') + (sizes.length === 1 ? ` · ${source.sizes[sizes[0]].px}px` : ''), ...(quirk ? ['hiển thị chữ AJ (theo Figma)'] : [])],
          comment: `${TYPE_LABEL[type]} · ${sizes.join(' / ')}`,
          unit: mode => units.map(unit => unit(mode)).join('\n'),
        };
      }),
    })) };
  }
  if (panel === 'group') {
    const sizes = options.size === 'all' ? GROUP_SIZES : [options.size];
    return { layout: 'stack', groups: [{ cells: sizes.map(name => {
      const info = source.groups[name];
      return {
        label: name,
        sub: [`avatar ${info.px}px · chồng lấn ${info.overlap}px · viền ${info.ring}px`, `rộng ${info.width} × ${info.px}px`],
        comment: `${name} · avatar ${info.px}px`,
        unit: groupMarkup(name),
      };
    }) }] };
  }
  return fail(`unknown panel ${panel}`);
}

/* ---------- Rendering ---------- */

function renderCell(cell) {
  const text = `<div class="pv-text"><div class="pv-label">${cell.label}</div>${cell.sub.map(line => `<div class="pv-sub">${line}</div>`).join('')}</div>`;
  if (!cell.unit) return `<div class="pv-cell pv-missing"><div class="pv-stage" aria-hidden="true">—</div>${text}</div>`;
  return `<div class="pv-cell"><div class="pv-stage">${cell.unit('preview')}</div>${text}</div>`;
}

export function renderPreviewBody(panel) {
  return panel.groups.map(group => `<section class="pv-group">${group.title ? `<h3 class="pv-title">${group.title}</h3>` : ''}<div class="pv-${panel.layout}">${group.cells.map(renderCell).join('')}</div></section>`).join('');
}

/** The HTML tab: delivered class API for exactly what the preview shows (no docs chrome). */
export function renderCopyHtml(source, panel) {
  const lines = [];
  for (const group of panel.groups) {
    if (group.title) lines.push(`<!-- ${group.title} -->`);
    for (const cell of group.cells) {
      if (!cell.unit) { lines.push(`<!-- ${cell.label}: không có trong Figma -->`); continue; }
      lines.push(`<!-- ${cell.comment} -->`, cell.unit('copy'));
    }
    lines.push('');
  }
  const body = lines.join('\n').trim();
  return body.includes('#sa-avatar-verified') ? `<!-- Sprite dấu xác minh: đặt một lần trong trang -->\n${source.sprite}\n\n${body}` : body;
}

// Preview-only: lets State=Focus be shown statically. The delivered :focus-visible rules are
// copied unchanged; the viewer adds one attribute selector so the same declarations apply.
export function previewCss(css) {
  return css.replaceAll(':focus-visible', ':is(:focus-visible, [data-sa-preview="focus"])');
}

const chrome = `
@font-face { font-family: "Public Sans"; font-weight: 400; src: url(/fonts/public-sans/public-sans-400-normal.ttf) format("truetype"); }
@font-face { font-family: "Public Sans"; font-weight: 600; src: url(/fonts/public-sans/public-sans-600-normal.ttf) format("truetype"); }
@font-face { font-family: "Public Sans"; font-weight: 700; src: url(/fonts/public-sans/public-sans-700-normal.ttf) format("truetype"); }
:root { color-scheme: light; }
*, *::before, *::after { box-sizing: border-box; }
html { background: Canvas; }
body { margin: 0; padding: 24px 20px; color: CanvasText; background: Canvas; font: 400 13px/1.5 "Public Sans", system-ui, sans-serif; }
.pv-group + .pv-group { margin-top: 28px; padding-top: 20px; border-top: 1px solid color-mix(in srgb, CanvasText 14%, transparent); }
.pv-title { margin: 0 0 16px; font-size: 13px; font-weight: 600; line-height: 1.5; }
.pv-row { display: flex; flex-wrap: wrap; gap: 20px 24px; align-items: flex-start; }
.pv-size { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 8px; align-items: start; }
@media (min-width: 440px) { .pv-size { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
@media (min-width: 780px) { .pv-size { grid-template-columns: repeat(9, minmax(0, 1fr)); } }
/* Standalone indicator: backdrop tint is viewer chrome only, so the white ring and the near-white Online=False dot stay visible. */
.pv-indicator { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 8px; align-items: start; }
@media (min-width: 520px) { .pv-indicator { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
.pv-indicator .pv-stage { width: 100%; background: color-mix(in srgb, CanvasText 10%, Canvas); border-radius: 8px; min-height: 48px; }
.pv-matrix { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 16px; }
.pv-stack { display: grid; gap: 20px; }
.pv-stack .pv-cell { flex-direction: row; flex-wrap: wrap; justify-content: flex-start; gap: 4px 20px; text-align: left; }
.pv-stack .pv-stage { width: 190px; flex: none; justify-content: flex-start; }
.pv-text { display: grid; gap: 2px; min-width: 0; }
.pv-cell { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; text-align: center; }
.pv-stage { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; min-height: 72px; padding: 4px; }
.pv-label { font-size: 12px; font-weight: 600; line-height: 1.5; }
.pv-sub { color: GrayText; font-size: 11px; line-height: 1.5; }
.pv-missing .pv-stage { color: GrayText; }
`;

export function buildPreviewDoc(source, panel) {
  const body = renderPreviewBody(panel);
  const sprite = body.includes('#sa-avatar-verified') ? source.sprite : '';
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; font-src 'self'; style-src 'unsafe-inline'; script-src 'none'"><style>${chrome}</style><style>${previewCss(source.css)}</style></head><body>${sprite}${body}</body></html>`;
}
