// Docs adapter for the Button Group native handoff (./native, copied verbatim).
// It only composes the handoff classes for variants listed in inventory.json;
// it does not add product styles. Variants without a verified style source
// render an explicit [UNVERIFIED] note instead of an inferred specimen.

// The handoff expects assets next to it (../assets, ../fonts). The website
// serves them from fixed HTTP paths, so only those URL prefixes are rewritten.
export const ASSET_BASE = '/button-group/assets/';
export const FONT_BASE = '/fonts/';
export const rebase = text => String(text)
  .replaceAll('url("../assets/', `url("${ASSET_BASE}`)
  .replaceAll('url("../fonts/', `url("${FONT_BASE}`)
  // Button assets of the embedded Button are served by the website under /figma/button/.
  .replaceAll('url("../figma/button/', 'url("/figma/button/')
  .replaceAll('src="../assets/', `src="${ASSET_BASE}`);

// Matrix only: repeat the native state selectors for a static data attribute.
const staticCss = css => `${css.replace(/:(hover|active|focus-visible)(?![\w-])/g, ':is(:$1,[data-preview-$1])')}
/* Viewer only: a single primitive cell is shown without the group outline. */
[data-preview-primitive]::after { display: none; }
.demo-stage:has(.demo-source-tag) { flex-direction: column; align-items: flex-start; gap: 8px; }
.demo-source-tag { margin: 0; max-width: 300px; padding: 2px 6px; border: 1px dashed #9ea1a5; border-radius: 4px; font: 400 11px/1.6 "Public Sans", sans-serif; color: #64666a; }
.demo-note { margin: 0; max-width: 300px; font: 400 11px/1.6 "Public Sans", sans-serif; color: #64666a; }`;

const attrs = list => list.filter(Boolean).map(item => ` ${item}`).join('');
const classes = list => list.filter(Boolean).join(' ');
const sizeClass = size => size === 'lg' ? '' : `sa-button-group--${size}`;
const icon = name => `<span class="sa-button-group__icon sa-button-group__icon--${name}" aria-hidden="true"></span>`;
const image = (file, width = 20, height = width, extra = '') => `<img class="sa-button-group__img${extra}" src="${ASSET_BASE}${file}.svg" width="${width}" height="${height}" alt="">`;
const label = text => `<span class="sa-button-group__label">${text}</span>`;
const button = (modifiers, content, extra = []) => `<button type="button" class="${classes(['sa-button-group__item', ...modifiers.map(name => name && `sa-button-group__item--${name}`)])}"${attrs(extra)}>${content}</button>`;
const group = (modifiers, name, items, extra = []) => `<div class="${classes(['sa-button-group', ...modifiers])}" role="group" aria-label="${name}"${attrs(extra)}>\n${items.map(item => `  ${item.replaceAll('\n', '\n  ')}`).join('\n')}\n</div>`;
const toolbar = items => `<div class="sa-button-group-toolbar">\n${items.map(item => `  ${item.replaceAll('\n', '\n  ')}`).join('\n')}\n</div>`;
const toggle = open => ['data-sa-button-group-toggle', 'aria-haspopup="menu"', `aria-expanded="${open}"`];
// State of one cell. `preview` is empty outside the static matrix, so the
// copied markup only carries native attributes.
const cellState = (state, preview) => [
  /^disable/i.test(state) && 'disabled',
  preview && state === 'Hover' && 'data-preview-hover',
  preview && /^press$/i.test(state) && 'data-preview-active',
  preview && state === 'Focus' && 'data-preview-focus-visible',
];

export const INFERRED_NOTE = 'Suy từ biến thể cùng bộ, chưa đối chiếu Figma';

const unverified = reason => ({ unverified: true, html: `<!-- [UNVERIFIED] ${reason} -->\n<p class="demo-note">[UNVERIFIED] ${reason}</p>` });
const helper = text => ({ helper: true, html: `<!-- ${text} -->\n<p class="demo-note">${text}</p>` });

function actions(props, preview) {
  const { State: state, Size: size, Type: type } = props;
  const only = props['Only icon'] === 'true';
  const position = props['Icon Position'];
  if (type === 'Action Single') {
    const tiny = size === '2xs';
    return { html: button(['single', size], icon(tiny ? 'plus' : 'arrow-left'), [`aria-label="${tiny ? '[Thêm]' : '[Quay lại]'}"`, ...cellState(state, preview)]) };
  }
  // At lg the source calls the trailing icon "Default"; icon-only cells use it too.
  const place = only ? 'icon-only' : { 'Icon left': 'icon-start', 'Icon right': 'icon-end', Default: 'icon-end', 'left & right': 'icon-both' }[position];
  const text = label('Button Group');
  const content = only ? icon('arrow-left') : place === 'icon-start' ? `${icon('arrow-left')}${text}` : place === 'icon-end' ? `${text}${icon('arrow-right')}` : place === 'icon-both' ? `${icon('arrow-left')}${text}${icon('arrow-right')}` : text;
  return { html: group([sizeClass(size)], '[Tên nhóm hành động]', [button([place], content, [only && 'aria-label="[Quay lại]"', ...cellState(state, preview)])], [preview && 'data-preview-primitive']) };
}

function segmented(props) {
  const slots = props.Slots === 'true';
  const cells = props.Type === 'Icon + Text'
    ? [['grid', 'Grid'], ['list', 'List'], ['card', 'Card']].map(([name, text]) => button(['icon-start'], `${icon(name)}${label(text)}`))
    : [...[0, 1, 2].map(() => button([], label(slots ? 'Slot' : 'Button Group'))), button(['icon-only'], icon('add'), ['aria-label="[Thêm]"'])];
  return { html: group(['sa-button-group--segmented', sizeClass(props.Size)], props.Type === 'Icon + Text' ? 'Kiểu hiển thị' : '[Tên nhóm hành động]', cells) };
}

function orientation(props) {
  return { html: group(['sa-button-group--orientation', props.Position === 'Vertical' && 'sa-button-group--vertical', sizeClass(props.Size)], '[Tên nhóm tăng giảm]', [
    button(['icon-only'], icon('plus'), ['aria-label="[Tăng]"']),
    button(['icon-only'], icon('minus'), ['aria-label="[Giảm]"']),
  ]) };
}

function split(props, preview, slot) {
  const { Size: size, Type: type } = props;
  const open = props.Open === 'true';
  if (type !== 'Group' && size !== 'lg' && (open || type === 'Filter')) return unverified('Split Filter hoặc Open ở size md, sm, xs mới có kích thước, chưa đọc style.');
  const modifiers = ['sa-button-group--split', sizeClass(size)];
  const more = button(['icon-only'], icon('more'), ['aria-label="[Thêm tùy chọn]"', ...toggle(open)]);
  // The leading button is the Button component's own delivered markup; its CSS is added by render().
  if (type === 'Group') return { slot: true, html: toolbar([
    slot,
    group(modifiers, '[Tên nhóm 1]', [button([], label('Archive')), button([], label('Report'))]),
    group(modifiers, '[Tên nhóm 2]', [button([], label('Snooze')), more]),
  ]) };
  if (type === 'Filter') return { html: group(modifiers, 'Bộ lọc', [
    button(['icon-start'], `${icon('filter')}${label('Filter')}`),
    button(['icon-only'], image('chevron-20'), ['aria-label="[Mở danh sách bộ lọc]"', ...toggle(open)]),
  ]) };
  return { html: group(modifiers, 'Lưu trữ', [
    button(['icon-start'], `${icon('save')}${label('Archive')}`),
    button(['icon-only'], icon('more'), ['aria-label="[Thêm tùy chọn lưu trữ]"', ...toggle(open)]),
  ]) };
}

function splitPrimary(props, preview) {
  const { State: state, Type: type } = props;
  const open = props.Dropdown === 'true';
  const published = type === 'Published';
  if (published && state !== 'Enable') return unverified('Split primary Published chỉ có nguồn style ở Enable.');
  const disabled = state === 'Disable' && 'disabled';
  const main = published
    ? `${image('check-white-20')}${label('Published')}`
    : `${image('plus-white-20', 20, 20, ' sa-button-group__img--rest')}${image('add-white-20', 20, 20, ' sa-button-group__img--hover')}${label('Add products')}`;
  return { html: group(['sa-button-group--split-primary'], published ? 'Trạng thái xuất bản' : 'Thêm sản phẩm', [
    button(['primary-main'], main, [disabled, preview && state === 'Hover' && 'data-preview-hover']),
    // An open toggle keeps the expanded fill, so it gets no static hover overlay.
    button(['primary-toggle'], image('union-chevron', 10, 5.71429), [`aria-label="${published ? '[Đổi trạng thái xuất bản]' : '[Cách thêm sản phẩm khác]'}"`, ...toggle(open), disabled, preview && state === 'Hover Icon right' && !open && 'data-preview-hover']),
  ], [preview && /^Hover/.test(state) && 'data-preview-hover']) };
}

const deleteButton = (modifiers = [], extra = []) => button(['delete', ...modifiers], icon('delete'), ['aria-label="[Xóa dữ liệu]"', ...extra]);

function remove(props, preview) {
  const { State: state, Size: size, Nuance: nuance } = props;
  const plain = props.backgroud === 'true';
  const weak = nuance === 'Weak';
  const verified = size === 'lg' && (!weak && !plain || state === 'Default' && !(weak && plain));
  if (!verified) return unverified('Nút xóa: chưa đọc style cho tổ hợp size, Nuance, backgroud và State này.');
  return { html: deleteButton([weak && 'delete-weak', plain && 'delete-plain'], cellState(state, preview)) };
}

function syncFetch(props) {
  const { State: state, Type: type } = props;
  const closed = props.Open === 'false';
  const short = closed && type === 'Short' && state === 'Default';
  const loading = closed && type === 'Full' && state === 'Fetch Loading';
  if (!short && !loading) return unverified('Sync / Fetch chỉ có nguồn style cho Short Default và Full Fetch Loading.');
  const sync = button(['icon-both'], `${icon('refresh')}${label('Sync')}<span class="sa-button-group__info" aria-hidden="true">${image('info-14', 14, 14.001)}</span>`);
  const fetch = short
    ? button(['icon-only'], icon('crawl'), ['aria-label="[Lấy dữ liệu]"'])
    : button(['icon-start'], `${image('loading-circle-20')}${label('Fetch data')}`, ['aria-busy="true"']);
  return { html: toolbar([group(['sa-button-group--split'], 'Đồng bộ dữ liệu', [sync, fetch]), deleteButton()]) };
}

export function renderVariant(row, { staticState = false, slot = '' } = {}) {
  const set = row.set.trim();
  const render = {
    '_actions Button Group': actions,
    '_segmented-button-group': segmented,
    '_orientation-button-group': orientation,
    '_split-button-group': split,
    '_split-button-group-primary': splitPrimary,
    '_button-group-sync-fetch': syncFetch,
    '_primitives-single-button-delete': remove,
    '_Internal/Slot': () => helper('Helper giữ chỗ nội dung khi thiết kế; không phải nút và không có CSS bàn giao riêng.'),
    '_border-on-surface': () => helper('Helper viền của ô đang tải; không phải nút. CSS áp viền này qua aria-busy, xem Sync / Fetch Full Fetch Loading.'),
  }[set];
  if (!render) throw new Error(`Unknown Button Group set: ${row.set}`);
  return render(row.props, staticState, slot);
}

// Examples are blocks of the handoff markup, found by their authored number.
// Captioned examples may fill bracketed text slots.
export function handoffBlock(html, number) {
  const parts = rebase(html.replace(/\r\n/g, '\n')).split(/<!--([\s\S]*?)-->\n/);
  const at = parts.findIndex((part, index) => index % 2 && part.trim().startsWith(`${number}. `));
  if (at < 0) throw new Error(`Missing Button Group handoff block ${number}`);
  return parts[at + 1].trim().replace(/\s+data-figma-node="[^"]*"/g, '').replace(/aria-label="\[([^\]"]*)\]"/g, 'aria-label="$1"');
}

const DONT = `${group(['sa-button-group--segmented'], 'Ví dụ không nên làm', [
  button([], label('Archive')),
  button(['sm'], label('Report')),
  deleteButton(),
])}`;

export function createButtonGroupModel(source, inventory, verification) {
  const css = rebase(source.css.replace(/\r\n/g, '\n'));
  const js = source.js.replace(/\r\n/g, '\n');
  const slot = source.slotHtml.replace(/\r\n/g, '\n').trim();
  const slotCss = rebase(source.slotCss.replace(/\r\n/g, '\n'));
  const rows = inventory.sets.flatMap(set => set.variants.map(variant => ({ key: variant.id, id: variant.id, set: set.setName, props: variant.props, label: variant.name, width: variant.w, height: variant.h })));
  if (rows.length !== inventory.totalVariants) throw new Error('Button Group inventory count mismatch');
  // Verification status comes from the handoff owner; it must agree with the specimens drawn here.
  const statusOf = row => verification.variants[row.id]?.status;
  for (const row of rows) {
    const item = renderVariant(row, { slot });
    const status = statusOf(row);
    if (!status || Boolean(item.unverified) !== (status === 'unverified') || Boolean(item.helper) !== (status === 'helper')) throw new Error(`Button Group verification status mismatch: ${row.set} ${row.label}`);
  }
  const note = row => statusOf(row) === 'inferred' ? INFERRED_NOTE : '';
  const render = (selected, options = {}) => {
    const items = selected.map(row => {
      const item = { id: row.id, status: statusOf(row), ...renderVariant(row, { ...options, slot }) };
      // The visible tag belongs to the static matrix only, never to copied code.
      if (options.staticState && note(row)) item.html += `\n<p class="demo-source-tag">${note(row)}</p>`;
      return item;
    });
    const base = options.staticState ? staticCss(css) : css;
    return { items, html: items.map(item => item.html).join('\n'), css: items.some(item => item.slot) ? `${base}\n${slotCss}` : base };
  };
  const initial = rows.find(row => row.set === '_segmented-button-group' && row.props.Type === 'Icon + Text' && row.props.Size === 'lg' && row.props.Slots === 'false') || rows[0];
  return {
    kind: 'button-group', native: true, catalog: true, rows, initial,
    fields: ['set', ...new Set(rows.flatMap(row => Object.keys(row.props)))],
    css: '', previewCss: '', js, render, note,
    recipe: number => ({ html: number === 'dont' ? DONT : handoffBlock(source.html, number), css }),
    examples: [
      { title: 'Đổi kiểu hiển thị', items: 2, caption: 'Ví dụ minh họa. Nhóm Grid / List / Card; không xác nhận workflow SmartAds đã triển khai.' },
      { title: 'Archive kèm tùy chọn', items: 4, caption: 'Ví dụ minh họa. Nút “…” đổi trạng thái mở; menu do ứng dụng gắn riêng.' },
      { title: 'Add products', items: 7, caption: 'Ví dụ minh họa. Nút chính kèm phần mở menu; menu do ứng dụng gắn riêng.' },
    ],
    guidelines: { do: 2, dont: 'dont' },
    guidelineCaptions: { do: 'Ví dụ minh họa · cùng size, cùng kiểu chữ, nhãn ngắn', dont: 'Ví dụ minh họa · trộn size và gộp nút xóa vào nhóm' },
    previewHeight: 220,
    exampleCopies: ['css', 'js'],
    playgroundStatus: 'Preview và mã dùng chung markup; thử hover, nhấn, Tab và ô mở menu trực tiếp (Esc để đóng). State tĩnh xem ở Biến thể. Mã nạp asset từ /button-group/assets/ và font từ /fonts/public-sans/; đổi đường dẫn theo nơi đặt file. Split Type=Group chèn nút của component Button, nên mã CSS kèm CSS nút đó và asset /figma/button/.',
    exampleStatus: 'Sao chép đủ HTML, CSS và JavaScript. Asset ở /button-group/assets/, font ở /fonts/public-sans/. JavaScript chỉ cần khi có ô mở menu: gọi initButtonGroups(document).',
    controlsCaption: 'Chỉ có tổ hợp nguồn. Biến thể thiếu nguồn style hiện ghi chú [UNVERIFIED]. Mẫu đang xem không xác lập default sản phẩm.',
  };
}
