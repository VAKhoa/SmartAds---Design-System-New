// Docs adapter for the Label native handoff (./native, copied verbatim). The
// markup builders mirror tools/build-html.mjs of the Label task (same classes
// and text slots) for the 72 variants listed in inventory.json; no product
// styles are added here.
import { initCountCharacter } from './native/label.js';

export const ASSET_BASE = '/label/assets/';
export const FONT_BASE = '/fonts/';
export const rebase = text => String(text)
  .replaceAll('url("../fonts/', `url("${FONT_BASE}`)
  .replaceAll('url("../assets/', `url("${ASSET_BASE}`)
  .replaceAll('src="../assets/', `src="${ASSET_BASE}`);

export const BADGE_NOTE = 'Badge tạm – sẽ thay bằng component Badge';
export const INTERNAL_NOTE = 'Bộ nội bộ (tên bắt đầu bằng _): thành phần con đặt bên trong component khác';
const BADGE_COMMENT = '<!-- TẠM – thay bằng component Badge khi có -->';

// Matrix only: visible tags under the specimens, never part of the copied code.
const staticCss = css => `${css}
.demo-cell:has(.sa-password-strength) { grid-column: 1 / -1; }
.demo-specimen:has(> .demo-source-tag) { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.demo-source-tag { margin: 0; max-width: 300px; padding: 2px 6px; border: 1px dashed #9ea1a5; border-radius: 4px; font: 400 11px/1.6 "Public Sans", sans-serif; color: #64666a; }`;

const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const image = (file, alt, size, className = '') => `<img${className ? ` class="${className}"` : ''} src="${ASSET_BASE}${file}" alt="${esc(alt)}" width="${size}" height="${size}">`;

// ---------- Temporary badge: every badge goes through here ----------
function badge(text, kind = 'sm', tone = 'success') {
  const names = ['sa-label__badge', 'sa-label__badge--draft', `sa-label__badge--draft-${kind}`];
  if (tone !== 'success') names.push(`sa-label__badge--draft-${tone}`);
  return `${BADGE_COMMENT}<span class="${names.join(' ')}">${esc(text)}</span>`;
}

// ---------- primitive-label ----------
const WEIGH = { 'Bold 700': 'bold', 'Semi 600': 'semi', 'Medium 500': 'medium', 'Regular 400': 'regular' };
export function primitive(props, { text = 'Label', required = true, sublabel = true, tag = true, information = true, tagText = 'Beta', labelFor = '' } = {}) {
  const weight = WEIGH[props.Weigh];
  const names = ['sa-label', `sa-label--${props.Size}`];
  if (weight !== 'bold') names.push(`sa-label--${weight}`);
  const element = labelFor ? 'label' : 'span';
  const content = `<${element} class="sa-label__content"${labelFor ? ` for="${labelFor}"` : ''}><span class="sa-label__text">${esc(text)}</span>${required ? '<span class="sa-label__required" aria-hidden="true">*</span>' : ''}${sublabel ? '<span class="sa-label__sublabel">(Option)</span>' : ''}</${element}>`;
  const mark = tag ? badge(tagText, ['lg', 'xl'].includes(props.Size) ? 'lg' : 'sm') : '';
  const info = information ? `<span class="sa-label__info">${image('info-16.svg', '', 14)}</span>` : '';
  return `<div class="${names.join(' ')}"><span class="sa-label__main">${content}${mark}</span>${info}</div>`;
}

// ---------- _content-label ----------
const DESCRIPTION = 'Insert description right here.';
const dot = () => `<span class="sa-content-label__dot" aria-hidden="true">${image('dot-danger.svg', '', 10)}</span>`;
// The delivered Avatar component (native/avatar.css): one element per avatar.
const avatar = (kind, size) => kind === 'default'
  ? `<span class="sa-avatar sa-avatar--${size} sa-avatar--green" aria-hidden="true"><span class="sa-avatar__initials">AJ</span></span>`
  : `<span class="sa-avatar sa-avatar--${size}" aria-hidden="true"><img class="sa-avatar__image" src="${ASSET_BASE}avatar.png" alt=""></span>`;

function content(props, { title = true, subtitle = true, badge: withBadge = true, name = 'Alice Johnson', email = 'alice.johnson@example.com' } = {}) {
  const kindName = props.label;
  const size = props.Size;
  const heading = () => title ? primitive({ Size: 'md', Weigh: 'Bold 700' }, { text: 'Title here' }) : '';
  if (kindName === 'Avatar Default' || kindName === 'Avatar image') {
    const kind = kindName === 'Avatar Default' ? 'default' : 'image';
    const face = props['Switch Account'] === 'true'
      ? `<span class="sa-content-label__switch">${avatar(kind, 'xs')}<img class="sa-content-label__switch-ring" src="${ASSET_BASE}switch-account-${kind}.svg" alt="" width="31" height="31"></span>`
      : avatar(kind, size === 'lg' ? 'lg' : 'sm');
    const person = primitive({ Size: size === 'lg' ? 'md' : 'sm', Weigh: size === 'lg' ? 'Medium 500' : 'Semi 600' }, { text: name, required: false, sublabel: false, tag: false, information: false });
    return { avatar: true, html: `<div class="sa-content-label sa-content-label--avatar sa-content-label--${size}">${face}<div class="sa-content-label__body">${person}<p class="sa-content-label__email">${esc(email)}</p></div></div>` };
  }
  const marker = props.Dot === 'true' ? dot() : '';
  const text = `<span class="sa-content-label__subtitle-text">${DESCRIPTION}</span>`;
  if (kindName === 'Title & Badge') {
    return { html: `<div class="sa-content-label sa-content-label--title-badge sa-content-label--${size}"><div class="sa-content-label__title">${heading()}${withBadge ? badge('Campaign', 'tag', 'warning') : ''}</div>${subtitle ? `<p class="sa-content-label__subtitle">${marker}${text}</p>` : ''}</div>` };
  }
  if (kindName === 'Sub & Badge') {
    return { html: `<div class="sa-content-label sa-content-label--sub-badge sa-content-label--${size}">${heading()}<div class="sa-content-label__subtitle">${subtitle ? `${marker}${text}` : ''}${withBadge ? `<span class="sa-content-label__badges">${badge('Transaction', 'tag')}</span>` : ''}</div></div>` };
  }
  const body = !subtitle ? '' : props.Dot === 'true' ? `<p class="sa-content-label__subtitle">${marker}${text}</p>` : `<p class="sa-content-label__description">${DESCRIPTION}</p>`;
  return { html: `<div class="sa-content-label sa-content-label--${size}">${heading()}${body}</div>` };
}

// ---------- _count-character ----------
export function count(props, { current = '0', max = '65', helpText = true, forId = '', id = '' } = {}) {
  const names = ['sa-count-character', `sa-count-character--${props.Size}`, `sa-count-character--${props.Color.toLowerCase()}`];
  const bound = forId ? ` data-sa-count-for="${forId}" aria-live="polite"` : '';
  return `<p${id ? ` id="${id}"` : ''} class="${names.join(' ')}"${bound}><span class="sa-count-character__current">${esc(current)}</span><span class="sa-count-character__divider">/</span><span class="sa-count-character__max">${esc(max)}</span>${helpText ? '<span class="sa-count-character__help">Characters</span>' : ''}</p>`;
}

// ---------- _hint-text ----------
const HINT_ALT = { Default: '', Error: 'Lỗi', Warning: 'Cảnh báo', Brand: '', Sucess: 'Thành công', Disable: '' };
export function hint(props, { text = 'This is a hint text to help user.', iconLeading = true, id = '' } = {}) {
  const state = props.State;
  const px = props.Size === 'lg' ? 16 : 14;
  const suggest = props.Suggest === 'true';
  const names = ['sa-hint-text', `sa-hint-text--${props.Size}`];
  if (state !== 'Default') names.push(`sa-hint-text--${state.toLowerCase()}`);
  if (suggest) names.push('sa-hint-text--suggest');
  const attributes = `${id ? ` id="${id}"` : ''} class="${names.join(' ')}"`;
  if (suggest) {
    const icon = iconLeading ? `<span class="sa-hint-text__icon">${image(`hashtag-${state.toLowerCase()}-${px}.svg`, '', px)}</span>` : '';
    return `<p${attributes}>${icon}<span class="sa-hint-text__prefix">Suggest:</span><span class="sa-hint-text__value">Native Ads, Display Ads, Brand Video</span></p>`;
  }
  let icon = '';
  if (iconLeading) {
    icon = state === 'Default'
      ? `<span class="sa-hint-text__icon"><span class="sa-hint-text__info">${image(`info-${px}.svg`, '', px - 2)}</span></span>`
      : `<span class="sa-hint-text__icon">${image(`hint-${state.toLowerCase()}-${px}.svg`, HINT_ALT[state], px)}</span>`;
  }
  return `<p${attributes}>${icon}<span class="sa-hint-text__text">${esc(text)}</span></p>`;
}

// ---------- _password-strength ----------
const ITEMS = ["Password can't be blank", 'Minimum 12 characters', 'At least one number & special character', 'At least one lowercase & uppercase letter', 'Password must match'];
const MUTED = ['muted', 'check-gray'];
const MET = ['met', 'check-green'];
const NO = ['unmet', 'x-red'];
const NO_GROUP = ['unmet', 'x-red-group'];
// Bars, title and items of the eight Figma variants, including the places where Figma mixes tones and icons.
const STATES = {
  'level=Weak, Error=0, Confirm=false': [['off', 'off', 'off'], 'Must contain at least', [MUTED, MUTED, MUTED, MUTED, MUTED]],
  'level=Weak, Error=1, Confirm=false': [['danger', 'off', 'off'], 'Weak password. Must contain at least', [NO, MUTED, MUTED, MUTED, MUTED]],
  'level=Weak, Error=2, Confirm=false': [['danger', 'off', 'off'], 'Weak password. Must contain at least', [NO, NO, MUTED, MUTED, MUTED]],
  'level=Weak, Error=3, Confirm=false': [['danger', 'off', 'off'], 'Weak password. Must contain at least', [NO, NO, NO, MUTED, MUTED]],
  'level=Weak, Error=5, Confirm=false': [['danger', 'off', 'off'], 'Weak password. Must contain at least', [NO, NO, NO, NO_GROUP, NO_GROUP]],
  'level=Moderate, Error=0, Confirm=false': [['warning', 'warning', 'off'], 'Moderate password. Must contain at least', [MET, MET, MET, ['muted', 'check-green'], ['muted', 'check-green']]],
  'level=Strong, Error=0, Confirm=true': [['success', 'success', 'success'], 'Strong password. Your password is secure.', [MET, MET, MET, MET, MET]],
  'level=Moderate, Error=2, Confirm=true': [['warning', 'warning', 'off'], 'Weak password. Must contain at least', [['met', 'check-gray'], ['met', 'check-gray'], ['met', 'check-gray'], NO_GROUP, NO_GROUP]],
};
const PASSWORD_ICON = { 'check-gray': ['password-check-gray-20.svg', 'Chưa kiểm tra'], 'check-green': ['password-check-green-20.svg', 'Đạt'], 'x-red': ['password-x-red-20.svg', 'Chưa đạt'], 'x-red-group': ['password-x-red-group-20.svg', 'Chưa đạt'] };
export function password(name) {
  const state = STATES[name];
  if (!state) throw new Error(`Unknown password strength variant: ${name}`);
  const [bars, title, items] = state;
  const barMarkup = bars.map(tone => `<span class="sa-password-strength__bar${tone === 'off' ? '' : ` sa-password-strength__bar--${tone}`}"></span>`).join('');
  const rows = items.map(([tone, icon], index) => {
    const [file, alt] = PASSWORD_ICON[icon];
    return `<li class="sa-password-strength__item${tone === 'muted' ? '' : ` sa-password-strength__item--${tone}`}">${image(file, alt, 20, 'sa-password-strength__icon')}<span class="sa-password-strength__text">${esc(ITEMS[index])}</span></li>`;
  }).join('');
  return `<div class="sa-password-strength"><div class="sa-password-strength__level"><div class="sa-password-strength__bars" aria-hidden="true">${barMarkup}</div><p class="sa-password-strength__title">${esc(title)}</p></div><ul class="sa-password-strength__list">${rows}</ul></div>`;
}

// Figma boolean properties named in the article; only offered where the markup has that part.
export function booleanNames(row) {
  if (row.set === 'primitive-label') return ['required', 'sublabel', 'tag', 'information'];
  if (row.set === '_count-character') return ['helpText'];
  if (row.set === '_hint-text') return ['iconLeading'];
  if (row.set === '_content-label' && !row.props.label.startsWith('Avatar')) return row.props.label === 'Default' ? ['title', 'subtitle'] : ['title', 'subtitle', 'badge'];
  return [];
}

function renderRow(row, values = {}) {
  switch (row.set) {
    case 'primitive-label': return { html: primitive(row.props, values) };
    case '_content-label': return content(row.props, values);
    case '_count-character': return { html: count(row.props, values) };
    case '_hint-text': return { html: hint(row.props, values) };
    case '_password-strength': return { html: password(row.label) };
    default: throw new Error(`Unknown Label set: ${row.set}`);
  }
}

// These sets are fluid in code; the preview frame takes the Figma metadata width.
const FLUID = new Set(['_content-label', '_hint-text', '_password-strength']);
const framed = (row, html) => FLUID.has(row.set) ? `<div style="width:${row.width}px">${html}</div>` : html;

// Docs preview only. label.js looks the input up in the global document, which is
// not the preview frame's document, so the same counting is attached to the frame here.
export function enhanceLabels(doc) {
  const stop = initCountCharacter(doc);
  const removals = [...doc.querySelectorAll('.sa-count-character[data-sa-count-for]')].map(counter => {
    const input = doc.getElementById(counter.getAttribute('data-sa-count-for'));
    const current = counter.querySelector('.sa-count-character__current');
    if (!input || !current) return () => {};
    const update = () => { current.textContent = String(input.value.length); };
    input.addEventListener('input', update);
    update();
    return () => input.removeEventListener('input', update);
  });
  return () => { stop(); removals.forEach(remove => remove()); };
}

const FIELD_ORDER = ['set', 'label', 'level', 'State', 'Color', 'Size', 'Weigh', 'Suggest', 'Dot', 'Switch Account', 'Error', 'Confirm'];
const SET_ORDER = ['primitive-label', '_content-label', '_count-character', '_hint-text', '_password-strength'];
const INPUT = 'style="box-sizing:border-box;width:100%;padding:8px 12px;border:1px solid #cbcfd3;border-radius:8px;font:inherit"';
const field = parts => `<div style="display:grid;gap:6px;width:360px">\n${parts.join('\n')}\n</div>`;

export function createLabelModel(source, inventory, verification) {
  const css = rebase(source.css.replace(/\r\n/g, '\n'));
  const avatarCss = source.avatarCss.replace(/\r\n/g, '\n');
  const js = source.js.replace(/\r\n/g, '\n');
  const rows = [...inventory.sets].sort((a, b) => SET_ORDER.indexOf(a.setName) - SET_ORDER.indexOf(b.setName))
    .flatMap(set => set.variants.map(variant => ({ key: variant.id, id: variant.id, set: set.setName, props: variant.props, label: variant.name, width: variant.w, height: variant.h })));
  if (rows.length !== inventory.totalVariants) throw new Error('Label inventory count mismatch');
  for (const row of rows) {
    if (verification.variants[row.id]?.status !== 'read') throw new Error(`Label verification status mismatch: ${row.set} ${row.label}`);
    renderRow(row);
  }
  // The Avatar stylesheet travels only with markup that holds an avatar.
  const bundle = (items, options = {}) => {
    const withAvatar = items.some(item => item.avatar || item.html.includes('class="sa-avatar '));
    const base = withAvatar ? `${avatarCss}\n${css}` : css;
    const html = items.map(item => item.html).join('\n');
    return { items, html, previewHtml: items.map(item => item.preview || item.html).join('\n'), css: options.staticState ? staticCss(base) : base };
  };
  const hasBadge = html => html.includes('sa-label__badge--draft');
  const render = (selected, options = {}) => bundle(selected.map(row => {
    const values = options.instanceValues || {};
    const item = { id: row.id, status: 'read', ...renderRow(row, values) };
    if (options.staticState) {
      const tags = [hasBadge(item.html) && 'Badge tạm', row.set.startsWith('_') && 'Bộ nội bộ'].filter(Boolean).join(' · ');
      item.html = `${framed(row, item.html)}${tags ? `\n<p class="demo-source-tag">${tags}</p>` : ''}`;
    } else item.preview = framed(row, item.html);
    return item;
  }), options);

  const recipes = {
    campaign: { html: field([
      primitive({ Size: 'sm', Weigh: 'Semi 600' }, { text: 'Tên chiến dịch', sublabel: false, tag: false, information: false, labelFor: 'campaign-name' }),
      `<input id="campaign-name" required maxlength="65" aria-describedby="campaign-name-hint campaign-name-count" ${INPUT}>`,
      hint({ State: 'Default', Suggest: 'false', Size: 'md' }, { text: 'Tên hiển thị trong báo cáo.', id: 'campaign-name-hint' }),
      count({ Color: 'Green', Size: 'sm' }, { forId: 'campaign-name', id: 'campaign-name-count' }),
    ]) },
    password: { html: field([
      primitive({ Size: 'sm', Weigh: 'Semi 600' }, { text: 'Mật khẩu', sublabel: false, tag: false, information: false, labelFor: 'account-password' }),
      `<input id="account-password" type="password" required aria-describedby="account-password-strength" ${INPUT}>`,
      `<div id="account-password-strength">${password('level=Weak, Error=1, Confirm=false')}</div>`,
    ]) },
    account: { avatar: true, html: `<div style="width:276px">${content({ label: 'Avatar image', Size: 'md', Dot: 'false', 'Switch Account': 'false' }).html}</div>` },
    do: { html: field([
      primitive({ Size: 'sm', Weigh: 'Semi 600' }, { text: 'Tên chiến dịch', sublabel: false, tag: false, information: false }),
      hint({ State: 'Error', Suggest: 'false', Size: 'md' }, { text: 'Nhập tên chiến dịch để tiếp tục.' }),
    ]) },
    dont: { html: field([
      primitive({ Size: 'sm', Weigh: 'Semi 600' }, { text: 'Tên chiến dịch', sublabel: false, tag: false, information: false }),
      '<div style="height:8px;border-radius:8px;background:#e33e32"></div>',
    ]) },
  };
  const initial = rows.find(row => row.set === 'primitive-label' && row.props.Size === 'md' && row.props.Weigh === 'Semi 600') || rows[0];
  const note = row => [hasBadge(renderRow(row).html) && BADGE_NOTE, row.set.startsWith('_') && INTERNAL_NOTE].filter(Boolean).join('. ');
  const used = new Set(rows.flatMap(row => Object.keys(row.props)));
  return {
    kind: 'label', native: true, catalog: true, rows, initial,
    fields: FIELD_ORDER.filter(name => name === 'set' || used.has(name)),
    css: '', previewCss: '', js, render, note,
    instanceProperties: row => booleanNames(row).map(name => ({ name, value: true, supported: true })),
    recipe: key => {
      if (!recipes[key]) throw new Error(`Missing Label recipe: ${key}`);
      return bundle([recipes[key]]);
    },
    examples: [
      { title: 'Trường có hướng dẫn và đếm ký tự', items: 'campaign', caption: 'Ví dụ minh họa · gõ vào ô để số ký tự đổi; ô nhập chỉ để minh họa, không phải component Input.' },
      { title: 'Ô mật khẩu với yêu cầu chưa đạt', items: 'password', caption: 'Ví dụ minh họa · trạng thái tĩnh theo variant Figma; mã không tự chấm mật khẩu.' },
      { title: 'Chọn tài khoản', items: 'account', caption: 'Ví dụ minh họa của bộ nội bộ _content-label; avatar là component Avatar có sẵn.' },
    ],
    guidelines: { do: 'do', dont: 'dont' },
    guidelineCaptions: { do: 'Ví dụ minh họa · nhãn ngắn, lỗi nói rõ cách sửa', dont: 'Ví dụ minh họa · chỉ dùng màu để báo lỗi' },
    previewHeight: 240, examplePreviewHeight: 300, exampleCopies: ['css', 'js'],
    playgroundStatus: `Preview và mã dùng chung markup từ source Label. Bộ fluid được đặt trong khung rộng đúng metadata (khung chỉ ở preview). Badge trong mẫu là ${BADGE_NOTE.toLowerCase()}. Mã nạp asset từ /label/assets/ và font từ /fonts/public-sans/; avatar kèm CSS component Avatar.`,
    exampleStatus: 'Sao chép đủ HTML, CSS và JavaScript. Asset ở /label/assets/, font ở /fonts/public-sans/. JavaScript chỉ cần cho đếm ký tự: gọi initCountCharacter(document).',
    controlsCaption: 'Chỉ có tổ hợp nguồn (72 variant). Thuộc tính true / false là boolean Figma. Mẫu đang xem không xác lập default sản phẩm.',
  };
}
