import source from '../data/radio-figma.json';

// One vanilla component source for the rendered preview and the copyable CSS/HTML.
// SVG bytes are read-only exports of Figma 11700:7676, 25/11/2026, not redrawn circles.
export const RADIO_VARIANTS = source.variants;
const sizes = { sm: 12, md: 14, lg: 16, xl: 20 };
const uri = svg => `url("data:image/svg+xml,${encodeURIComponent(svg).replaceAll("'", '%27')}")`;
const asset = name => {
  const item = source.assets.find(entry => entry.name === name);
  if (!item) throw new Error(`Missing Figma Radio asset ${name}`);
  return uri(item.svg);
};
const assetsFor = size => ['Default', 'Hover', 'Focus', 'Disable'].flatMap(state => [false, true].map(checked => `  --sa-radio-art-${state.toLowerCase()}-${checked ? 'on' : 'off'}: ${asset(`imgState${state}Checked${checked ? 'True' : 'False'}Size${size[0].toUpperCase()}${size.slice(1)}`)};`)).join('\n');

export const RADIO_CSS = `/* SmartAds Radio Button · Figma 11700:7676 · Light · 25/11/2026.
   Figma SVG exports are embedded intact (including native focus halos).
   --sa-radio-art-* are local asset slots, not published SDS tokens.
   Load Public Sans Regular 400 and Medium 500 separately. */
.sa-radio { position: relative; display: inline-flex; flex: none; align-items: flex-start; gap: var(--sa-spacing-sm, 8px); vertical-align: top; cursor: pointer; font-family: "Public Sans", sans-serif; }
.sa-radio, .sa-radio * { box-sizing: border-box; }
.sa-radio__control { position: relative; display: block; flex: none; width: var(--sa-radio-size); height: var(--sa-radio-size); }
.sa-radio__input { position: absolute; z-index: 1; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.sa-radio__art { position: absolute; inset: 0; pointer-events: none; }
.sa-radio__art::before { content: ""; position: absolute; inset: 0; background: var(--sa-radio-art-default-off) center / 100% 100% no-repeat; }
.sa-radio__input:checked + .sa-radio__art::before { background-image: var(--sa-radio-art-default-on); }
.sa-radio__input:hover:not(:disabled) + .sa-radio__art::before,
.sa-radio[data-sa-state="Hover"] .sa-radio__art::before { background-image: var(--sa-radio-art-hover-off); }
.sa-radio__input:checked:hover:not(:disabled) + .sa-radio__art::before,
.sa-radio[data-sa-state="Hover"] .sa-radio__input:checked + .sa-radio__art::before { background-image: var(--sa-radio-art-hover-on); }
.sa-radio__input:focus-visible + .sa-radio__art::before,
.sa-radio[data-sa-state="Focus"] .sa-radio__art::before { inset: -2px; background-image: var(--sa-radio-art-focus-off); }
.sa-radio__input:checked:focus-visible + .sa-radio__art::before,
.sa-radio[data-sa-state="Focus"] .sa-radio__input:checked + .sa-radio__art::before { background-image: var(--sa-radio-art-focus-on); }
.sa-radio__input:disabled { cursor: default; }
.sa-radio__input:disabled + .sa-radio__art::before { inset: 0; background-image: var(--sa-radio-art-disable-off); }
.sa-radio__input:disabled:checked + .sa-radio__art::before { background-image: var(--sa-radio-art-disable-on); }
.sa-radio__content { display: flex; flex: none; flex-direction: column; align-items: flex-start; justify-content: center; gap: var(--sa-spacing-xxs, 2px); width: 300px; }
.sa-radio__headline { display: flex; align-items: center; gap: var(--sa-spacing-xs, 4px); }
.sa-radio__title { color: var(--sa-text-secondary-black-main, #1f1f1f); font-size: var(--sa-radio-title-size); font-weight: 500; line-height: 1.2; white-space: nowrap; }
.sa-radio__description { color: var(--sa-text-gray-on-surface, #7b7d80); font-size: var(--sa-typography-size-fs-2xl, 14px); font-weight: 400; line-height: 1.2; }
.sa-radio__badge { display: inline-flex; align-items: center; justify-content: center; padding: var(--sa-spacing-xxs, 2px) var(--sa-spacing-xs-plus, 6px); border-radius: var(--sa-radius-full, 999px); color: var(--sa-text-success, #229a16); background: var(--sa-surface-success-muted, #ecffea); font-size: var(--sa-typography-size-fs-sm, 10px); font-weight: 400; line-height: 1.2; white-space: nowrap; }
.sa-radio--right { flex-direction: row-reverse; }
.sa-radio--md { --sa-radio-size: 16px; --sa-radio-title-size: var(--sa-typography-size-fs-2xl, 14px); width: 324px; height: 36px; }
.sa-radio--lg { --sa-radio-size: 20px; --sa-radio-title-size: var(--sa-typography-size-fs-xs, 16px); width: 328px; height: 38px; }
.sa-radio--md > .sa-radio__control { margin-top: var(--sa-spacing-xxs, 2px); }
.sa-radio--lg > .sa-radio__control { margin-top: var(--sa-spacing-xs, 4px); }
.sa-radio--only { width: var(--sa-radio-size); height: var(--sa-radio-size); }
.sa-radio--only > .sa-radio__control { margin-top: 0; }
${Object.entries(sizes).map(([size, px]) => `.sa-radio--primitive-${size} { --sa-radio-size: ${px}px; width: ${px}px; height: ${px}px;\n${assetsFor(size)}\n}`).join('\n')}
.sa-radio--md {\n${assetsFor('lg')}\n}
.sa-radio--lg {\n${assetsFor('xl')}\n}
/* Preserve source 6110:115709: a 12.8px primitive inside the 16px Radio Only frame.
   Primitive inset = top/left 12.5%, right/bottom 7.5%; focus art then extends 12.5%. */
.sa-radio[data-sa-source="6110:115709"] .sa-radio__input:checked:focus-visible + .sa-radio__art::before,
.sa-radio[data-sa-source="6110:115709"][data-sa-state="Focus"] .sa-radio__input:checked + .sa-radio__art::before { inset: auto; left: .4px; top: .4px; width: 16px; height: 16px; }
/* 6110:115407 has a dedicated exported Focus + Checked Radio Only lg asset. */
.sa-radio[data-sa-source="6110:115407"] { --sa-radio-art-focus-on: ${asset('imgStateFocusFlipRadioNullSizeLgCheckedTrueRadioOnlyTrue')}; }
`;

export const RADIO_JS = `// Native input[type="radio"] provides grouping, checked, keyboard and disabled.
// Optional integration: subscribe to a real group without overriding native behavior.
export function observeSaRadioGroup(root, onChange) {
  function handleChange(event) {
    const input = event.target;
    if (input.matches('.sa-radio__input') && input.checked) {
      onChange({ name: input.name, value: input.value });
    }
  }
  root.addEventListener('change', handleChange);
  return () => root.removeEventListener('change', handleChange);
}`;

export function renderRadio(variant, { prefix = 'sa-radio', group, interactive = false } = {}) {
  const key = `${prefix}-${variant.id.replaceAll(':', '-')}`;
  const primitive = variant.set === 'primitive';
  const only = primitive || variant.radioOnly;
  const className = `sa-radio sa-radio--${primitive ? `primitive-${variant.size}` : variant.size}${only ? ' sa-radio--only' : ''}${variant.flip === 'Right' ? ' sa-radio--right' : ''}`;
  const state = interactive ? '' : ` data-sa-state="${variant.state}"`;
  const name = group || key;
  const inputLabel = only ? `aria-label="${primitive ? 'primitive-radio-button' : '_input-radio-button'} ${variant.size}, ${variant.state}, Checked=${variant.checked}"` : `aria-labelledby="${key}-title" aria-describedby="${key}-description"`;
  return `<label class="${className}" data-sa-source="${variant.id}"${state}>
  <span class="sa-radio__control">
    <input class="sa-radio__input" type="radio" name="${name}" value="${variant.id}" ${inputLabel}${variant.checked ? ' checked' : ''}${variant.state === 'Disable' ? ' disabled' : ''}>
    <span class="sa-radio__art" aria-hidden="true"></span>
  </span>${only ? '' : `
  <span class="sa-radio__content">
    <span class="sa-radio__headline"><span class="sa-radio__title" id="${key}-title">Title here</span><span class="sa-radio__badge" aria-hidden="true">Beta</span></span>
    <span class="sa-radio__description" id="${key}-description">Insert description right here.</span>
  </span>`}
</label>`;
}

const chrome = `
@font-face{font-family:"Public Sans";font-weight:400;src:url(/fonts/public-sans/public-sans-400-normal.ttf) format("truetype")}
@font-face{font-family:"Public Sans";font-weight:500;src:url(/fonts/public-sans/public-sans-500-normal.ttf) format("truetype")}
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;padding:16px;background:#fff;color:#1f1f1f;font:400 12px/1.5 "Public Sans",sans-serif}
.pv-radio-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px}
.pv-radio-cell{min-width:0;border:1px solid #eaecf0;border-radius:6px;padding:12px}
.pv-radio-stage{overflow-x:auto;padding:8px 4px;min-height:54px}
.pv-radio-meta{font-size:11px;color:#64666a;overflow-wrap:anywhere}.pv-radio-meta a{color:inherit}.pv-radio-meta strong{display:block;color:#1f1f1f;font-weight:500}
.pv-radio-group{display:grid;gap:20px;margin:0;border:0;padding:8px 0;min-width:0}.pv-radio-group>legend{margin-bottom:16px;font-size:12px;color:#64666a}.pv-radio-group>div{overflow-x:auto;padding:4px}
`;

export function radioPreviewDoc(variants, interactive = false) {
  const units = variants.map(variant => renderRadio(variant, { prefix: interactive ? 'interactive' : 'catalog', group: interactive ? 'smartads-radio-example' : undefined, interactive }));
  const html = interactive ? `<fieldset class="pv-radio-group"><legend>Nhóm native · cùng name · Tab, phím mũi tên và Space</legend>${units.map(unit => `<div>${unit}</div>`).join('')}</fieldset>` : `<div class="pv-radio-grid">${variants.map((variant, index) => `<article class="pv-radio-cell" data-variant-id="${variant.id}"><div class="pv-radio-stage" inert>${units[index]}</div><div class="pv-radio-meta"><strong>${variant.set === 'primitive' ? 'primitive-radio-button' : '_input-radio-button'}</strong>${variant.name}<br>${variant.width} × ${variant.height}px</div></article>`).join('')}</div>`;
  const copiedHtml = interactive ? `<fieldset>\n  <legend>Radio Button</legend>\n${units.join('\n')}\n</fieldset>` : units.map((unit, index) => `<!-- ${variants[index].set} · ${variants[index].name} · ${variants[index].id} -->\n${unit}`).join('\n\n');
  return { html: copiedHtml, previewDoc: `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src 'self'; style-src 'unsafe-inline'; script-src 'none'"><style>${chrome}</style><style>${RADIO_CSS}</style></head><body>${html}</body></html>` };
}
