// Documentation adapters only. Product markup, glyphs and CSS remain in their
// existing source readers; no product state is inferred from the docs theme.
import { buildPanel as avatarPanel, SIZE_NAMES, GENERIC_SIZES } from './avatar-preview';
import { buildPanel as checkboxPanel, previewCss as checkboxCss } from './checkbox-preview';
import { previewCss as avatarCss } from './avatar-preview';
import { RADIO_VARIANTS, RADIO_CSS, RADIO_JS, renderRadio } from './radio-component';
import { createButtonRenderer, renderButtonRecipe } from './button-component';
import buttonRecipes from '../data/button-recipes.json';
import { createButtonGroupModel } from './button-group/model';
import { initButtonGroups } from './button-group/native/button-group.js';
import buttonGroupInventory from './button-group/inventory.json';
import buttonGroupStatus from './button-group/verification-status.json';
import { createAlertModel, enhanceAlerts } from './alert/model';
import alertInventory from './alert/inventory.json';
import alertStatus from './alert/verification-status.json';
import alertSlot from './alert/button-slot.json';
import { createDatePickerModel } from './date-picker/model';
import datePickerInventory from './date-picker/inventory.json';
import { createLabelModel, enhanceLabels } from './label/model';
import labelInventory from './label/inventory.json';
import labelStatus from './label/verification-status.json';

export const escapeHtml = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const values = items => [...new Set(items)];
const buttonRenderers = new WeakMap();

export function componentModel(kind, source) {
  if (kind === 'label') return { ...createLabelModel(source, labelInventory, labelStatus), enhance: enhanceLabels };
  if (kind === 'date-picker') return createDatePickerModel(source, datePickerInventory);
  if (kind === 'alert') return { ...createAlertModel(source, alertInventory, alertStatus, alertSlot), enhance: enhanceAlerts };
  if (kind === 'button-group') return { ...createButtonGroupModel(source, buttonGroupInventory, buttonGroupStatus), enhance: initButtonGroups };
  if (kind === 'button') {
    if (!buttonRenderers.has(source)) buttonRenderers.set(source, createButtonRenderer(source));
    const renderer = buttonRenderers.get(source);
    const rows = source.variants.map(variant => ({
      key: variant.id, id: variant.id, set: variant.set || source.sets.find(set => set.id === variant.setId)?.name,
      props: variant.props, label: variant.name, width: variant.width, height: variant.height,
    }));
    if (!rows.length) throw new Error('Missing Button variants');
    return { kind, native: true, previewHeight: 220, exampleCopies: ['css'], playgroundStatus: 'Preview và mã dùng chung một nội dung trên mỗi nút; thử hover, focus và nhấn trực tiếp. Disable khóa nút. Đối chiếu trạng thái nguồn tĩnh trong Biến thể. Icon-only cần thay nhãn hành động.', exampleStatus: 'Sao chép cả HTML và CSS của ví dụ này; CSS kèm font và đường dẫn SVG. Preview dùng cùng recipe, tương tác native trong khung.', controlsCaption: 'Chỉ có tổ hợp nguồn; Boolean chỉ tác động layer có binding và boundary đã xác minh. Mẫu đang xem không xác lập default sản phẩm.', rows, fields: ['set', ...values(rows.flatMap(row => Object.keys(row.props)))], initial: rows.find(row => row.id === source.initialId) || rows[0], css: '', previewCss: '', js: '', examples: buttonRecipes.examples, guidelines: buttonRecipes.guidelines, guidelineCaptions: buttonRecipes.guidelineCaptions, catalog: true, render: (rows, options) => renderer.render(rows.map(row => row.id), options), recipe: items => renderButtonRecipe(renderer, items), instanceProperties: row => renderer.booleanProperties(row.id) };
  }
  const rows = [];
  const add = (set, props, cell, extra = {}) => {
    if (cell.unit) rows.push({ key: `${kind}-${rows.length}`, set, props, label: cell.comment || cell.label, html: cell.unit('copy'), preview: cell.unit('preview'), ...extra });
  };
  if (kind === 'avatar') {
    for (const state of ['enable', 'focus', 'disable']) for (const online of [false, true]) {
      avatarPanel(source, 'size', { state, online }).groups[0].cells.forEach((cell, index) => add('primitive-avatar', { Avatar: SIZE_NAMES[index], State: { enable: 'Enable', focus: 'Focus', disable: 'Disable' }[state], Online: String(online) }, cell));
    }
    avatarPanel(source, 'indicator', {}).groups.forEach(group => group.cells.forEach(cell => add('primitive-avatar-online-indicator', { Size: cell.label, Online: group.title.endsWith('True') ? 'True' : 'False' }, cell)));
    for (const size of GENERIC_SIZES) avatarPanel(source, 'generic', { size }).groups.forEach((group, index) => group.cells.forEach(cell => add('_generic-avatar', { Size: size, Style: source.matrix[index].style === 'text' ? 'Text' : 'Generic avatar', Color: source.matrix[index].color[0].toUpperCase() + source.matrix[index].color.slice(1), Type: cell.label }, cell)));
    avatarPanel(source, 'group', { size: 'all' }).groups[0].cells.forEach(cell => add('_avatar-group', { Size: cell.label }, cell));
  } else if (kind === 'checkbox') {
    for (const panel of ['primitive', 'input']) checkboxPanel(source, panel, {}).groups.forEach(group => group.cells.forEach(cell => {
      const props = Object.fromEntries([...cell.variant.matchAll(/(?:^|, )([\w ()]+)=([^,]+)/g)].map(match => [match[1].trim(), match[2].trim()]));
      // The first property follows the set name and middle dot, rather than a comma.
      props.Size = cell.variant.match(/Size=([^,]+)/)[1];
      add(panel === 'primitive' ? 'primitive-checkbox' : '_input-checkbox', props, cell);
    }));
  } else if (kind === 'radio') {
    RADIO_VARIANTS.forEach(variant => rows.push({ key: variant.id, id: variant.id, variant, set: variant.set === 'primitive' ? 'primitive-radio-button' : '_input-radio-button', props: { Size: variant.size, State: variant.state, Checked: String(variant.checked), ...(variant.set === 'input' ? { 'Radio Only': String(variant.radioOnly), 'Flip Radio': variant.flip } : {}) }, label: variant.name, html: renderRadio(variant, { prefix: 'playground', interactive: true }), preview: renderRadio(variant, { prefix: 'specimen' }), width: variant.width, height: variant.height }));
  }
  if (!rows.length) throw new Error(`Missing component model: ${kind}`);
  const fields = ['set', ...values(rows.flatMap(row => Object.keys(row.props)))];
  const initial = kind === 'radio' ? rows.find(row => row.set === '_input-radio-button' && row.props.Size === 'md' && row.props.State === 'Default' && row.props['Flip Radio'] === 'Left' && row.props.Checked === 'false') : kind === 'checkbox' ? rows.find(row => row.set === '_input-checkbox' && row.props.Size === 'md' && row.props.State === 'Default' && row.props['Flip Checkbox'] === 'Left' && row.props.Checked === 'false') : rows.find(row => row.set === 'primitive-avatar' && row.props.Avatar === 'md' && row.props.State === 'Enable' && row.props.Online === 'false');
  return { kind, rows, fields, initial: initial || rows[0], css: kind === 'radio' ? RADIO_CSS : source.css, previewCss: kind === 'avatar' ? avatarCss(source.css) : kind === 'checkbox' ? checkboxCss(source.css) : RADIO_CSS, js: kind === 'radio' ? RADIO_JS : source.js, sprite: kind === 'avatar' ? source.sprite : '' };
}

export const property = (row, key) => key === 'set' ? row.set : row.props[key] ?? '—';

// Docs-only outer canvas. Auto margins center a fitting specimen; when either
// dimension overflows, that axis starts at zero and remains fully scrollable.
export function specimenStage(body, attributes = '', inert = false) {
  return `<div class="demo-stage" tabindex="0" role="region" aria-label="Mẫu component, cuộn khi cần"${attributes ? ` ${attributes}` : ''}><div class="demo-specimen"${inert ? ' inert' : ''}>${body}</div></div>`;
}

// The entire preview is isolated from docs styles. Static states use the same
// documented viewer-only selector rewrites as the original source viewers.
export function componentPreview(model, body, { matrix = false, interactive = false, css: suppliedCss } = {}) {
  const css = suppliedCss ?? (interactive ? model.css : model.previewCss);
  const sprite = body.includes('#sa-avatar-verified') ? model.sprite : '';
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data:; font-src 'self'; style-src 'unsafe-inline'; script-src 'none'"><style>
  ${[400, 500, 600, 700].map(weight => `@font-face{font-family:"Public Sans";font-weight:${weight};src:url(/fonts/public-sans/public-sans-${weight}-normal.ttf) format("truetype")}`).join('\n')}
  :root{color-scheme:light}*{box-sizing:border-box}
  body{margin:0;padding:24px;background:#fff;color:#1f1f1f;font:400 12px/1.5 "Public Sans",sans-serif}
  .demo-document--single{height:100vh;display:flex;flex-direction:column;overflow:hidden}
  .demo-preview-viewport{display:flex;flex:1;min-width:0;min-height:0}
  .demo-stage{display:flex;min-width:0;min-height:120px;align-items:flex-start;justify-content:flex-start;overflow:auto;padding:8px}
  .demo-preview-viewport>.demo-stage{width:100%;height:100%;min-height:0}
  .demo-specimen{display:flow-root;flex:none;width:fit-content;max-width:none;margin:auto}
  .demo-light{flex:none;color:#64666a;font-size:11px;margin:0 0 12px}
  .demo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:12px}
  .demo-cell{display:flex;flex-direction:column;min-width:0;border:1px solid #eaecf0;border-radius:6px;padding:12px}
  .demo-cell>p{margin:8px 0 0;overflow-wrap:anywhere;font-size:11px;color:#64666a}
  .demo-cell .demo-stage{flex:1;min-height:72px}
  .demo-example{display:grid;gap:20px;min-width:0;overflow-x:auto}.demo-example>div{padding:4px;min-width:max-content}
  fieldset{border:0;padding:0;margin:0;min-width:0}legend{font-weight:600;margin-bottom:16px}
  .demo-table-wrap{overflow-x:auto;margin:16px 0 28px}.demo-table{border-collapse:collapse;width:100%;text-align:left}
  .demo-table :is(th,td){padding:12px;border:1px solid #eaecf0;vertical-align:middle}.demo-table th{font-size:11px;background:#fafafa;font-weight:500}
  .demo-table .demo-stage{min-height:64px}.demo-table td>small{display:block;max-width:328px;font-size:11px;color:#64666a}h3{font-size:13px;margin:24px 0 8px}
  </style><style>${css}</style></head><body class="demo-document demo-document--${matrix ? 'matrix' : 'single'}">${sprite}${matrix ? body : `<p class="demo-light">Light · source component</p><main class="demo-preview-viewport">${specimenStage(body)}</main>`}</body></html>`;
}

export function matrixBody(model) {
  // Group by source set and geometry so State and Checked remain easy to compare.
  const groups = new Map();
  for (const row of model.rows) {
    const group = [row.set, row.props.Size || row.props.Avatar, row.props.Style, row.props.Color, row.props['Flip Radio'], row.props['Flip Checkbox'], row.props['Radio Only'], row.props['Checbox Only']].filter(value => value !== undefined).join(' · ');
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(row);
  }
  return [...groups].map(([title, rows]) => {
    const states = values(rows.map(row => row.props.State || 'Mẫu nguồn'));
    // Checkbox input uses several flags; group its distinct combinations as columns.
    const columnKey = row => Object.entries(row.props).filter(([key]) => !['Size', 'Avatar', 'State', 'Style', 'Color', 'Flip Radio', 'Flip Checkbox', 'Radio Only', 'Checbox Only'].includes(key)).map(([key, value]) => `${key}=${value}`).join(', ') || 'Mẫu';
    const columns = values(rows.map(columnKey));
    return `<h3>${escapeHtml(title)} · ${rows.length} mẫu</h3><div class="demo-table-wrap" tabindex="0" role="region" aria-label="${escapeHtml(title)}"><table class="demo-table"><thead><tr><th>State</th>${columns.map(column => `<th>${escapeHtml(column)}</th>`).join('')}</tr></thead><tbody>${states.map(state => `<tr><th>${escapeHtml(state)}</th>${columns.map(column => {
      const row = rows.find(item => (item.props.State || 'Mẫu nguồn') === state && columnKey(item) === column);
      return `<td>${row ? `${specimenStage(row.preview, `data-variant-id="${escapeHtml(row.key)}" data-set="${escapeHtml(row.set)}"`, true)}<small>${row.width ? `${row.width} × ${row.height}px · ` : ''}${escapeHtml(row.label)}</small>` : '—'}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;
  }).join('');
}
