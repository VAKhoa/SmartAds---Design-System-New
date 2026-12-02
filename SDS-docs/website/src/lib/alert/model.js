// Docs adapter for the Alert native handoff (./native, copied verbatim).
// It composes the handoff classes for the variants listed in inventory.json;
// it does not add product styles. Variants without a style source render an
// explicit [UNVERIFIED] note instead of an inferred specimen. The markup
// builders mirror tools/build-html.mjs of the Alert task (same classes, same
// text slots), so Preview, Playground code and the handoff stay one source.
import { initAlerts } from './native/alert.js';

// The handoff expects assets next to it (../assets, ../fonts). The website
// serves them from fixed HTTP paths, so only those URL prefixes are rewritten.
export const ASSET_BASE = '/alert/assets/';
export const FONT_BASE = '/fonts/';
export const rebase = text => String(text)
  .replaceAll('url("../fonts/', `url("${FONT_BASE}`)
  .replaceAll('src="../assets/', `src="${ASSET_BASE}`);

export const INFERRED_NOTE = 'Suy từ biến thể cùng bộ, chưa đối chiếu Figma';
export const INTERNAL_NOTE = 'Bộ nội bộ (tên bắt đầu bằng _): dùng theo màn hình đã thiết kế';
export const TOAST_NOTE = 'Playground chạy toast thật: Single line và Multi line tự đóng sau 5 giây; Animation chỉ là trạng thái tĩnh trong Biến thể';

// Matrix only: toasts are shown static, so Animation is drawn by data attribute.
const staticCss = css => `${css}${VIEWER_CSS}
/* Viewer only: static toast states of the Animation property. */
.sa-toast[data-demo-anim="Active run"] .sa-toast__progress { display: block; animation: none; }
.sa-toast[data-demo-anim="Active overtime"] .sa-toast__progress { display: none; }
.sa-toast[data-demo-anim="Hidden"] { opacity: 0; }
.demo-stage:has([data-demo-anim="Hidden"]) { outline: 1px dashed #cbcfd3; outline-offset: -4px; }
.demo-cell:has(.sa-notification-alert, .sa-inline-alert--actions, .sa-inline-alert--banner) { grid-column: 1 / -1; }
.demo-stage:has(.demo-source-tag) { flex-direction: column; align-items: flex-start; gap: 8px; }
.demo-source-tag { margin: 0; max-width: 300px; padding: 2px 6px; border: 1px dashed #9ea1a5; border-radius: 4px; font: 400 11px/1.6 "Public Sans", sans-serif; color: #64666a; }
.demo-note { margin: 0; max-width: 300px; font: 400 11px/1.6 "Public Sans", sans-serif; color: #64666a; }`;

// Viewer only (never copied): the Figma widths of wide blocks, so a narrow preview frame scrolls instead of crushing the text.
const VIEWER_CSS = `
.sa-inline-alert--actions, .sa-inline-alert--banner { min-width: 560px; }`;

const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const ALT = { info: 'Thông tin', success: 'Thành công', error: 'Lỗi', warning: 'Cảnh báo' };
const img = (file, alt, width, height, className = 'sa-alert__icon') => `<img class="${className}" src="${ASSET_BASE}${file}" alt="${esc(alt)}" width="${width}" height="${height}">`;
const closeButton = (file, attribute, ghost = false) => `<button type="button" class="sa-alert-close${ghost ? ' sa-alert-close--ghost' : ''}" ${attribute} aria-label="Đóng thông báo"><img src="${ASSET_BASE}${file}" alt="" width="${ghost ? 20 : 16}" height="${ghost ? 20 : 16}"></button>`;

const unverified = reason => ({ unverified: true, html: `<!-- [UNVERIFIED] ${reason} -->\n<p class="demo-note">[UNVERIFIED] ${reason}</p>` });

// ---------- alert-plain-inline ----------
const PLAIN_STATE = { alt_info: 'info', alt_sucess: 'success', alt_error: 'error', alt_waring: 'warning', alt_info_gray: 'info' };
function plain(props, text = '{Alert Title}') {
  const state = PLAIN_STATE[props.State];
  const names = ['sa-alert-plain', `sa-alert-plain--${state}`];
  if (props.Alignment === 'Center') names.push('sa-alert-plain--center');
  if (props.Alignment === 'Right') names.push('sa-alert-plain--right');
  if (props.State === 'alt_info_gray') names.push('sa-alert-plain--info-gray');
  else if (props['Text Color'] === 'Color Default') names.push('sa-alert-plain--text-default');
  return { html: `<div class="${names.join(' ')}">${img(`alert-${state}-20.svg`, ALT[state], 20, 20)}<span class="sa-alert__title">${esc(text)}</span></div>` };
}

// ---------- toast-alert ----------
const TOAST_STATE = { Sucess: 'success', Warning: 'warning', Error: 'error', Info: 'info' };
const TOAST_TEXT = {
  'Single line': { Sucess: 'Processing completed', Warning: 'There were some minor errors', Error: 'Process failed due to a critical error', Info: 'For your information' },
  multi: { Sucess: 'Newest alert', Error: 'Second newest alert', Warning: 'Oldest alert', Info: 'For your information' },
};
const LOREM = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.';

function createRenderers(slot) {
  const toastButtons = state => {
    const [view, dismiss] = slot[{ success: 'toast-sucess', error: 'toast-error', warning: 'toast-warning', info: 'toast-info' }[state]];
    return `${view}\n${dismiss.replace('<button type="button" ', '<button type="button" data-sa-toast-dismiss ')}`;
  };

  function toast(props, { duration = null, animation = '', title, message } = {}) {
    const state = TOAST_STATE[props.State];
    const type = props.Type;
    const names = ['sa-toast', `sa-toast--${state}`];
    if (type === 'Multi line') names.push('sa-toast--multi');
    if (type === 'Interactive') names.push('sa-toast--interactive');
    const heading = title ?? (type === 'Single line' ? TOAST_TEXT['Single line'][props.State] : TOAST_TEXT.multi[props.State]);
    const icon = state === 'error' ? 'toast-error-20.svg' : `alert-${state}-20.svg`;
    const content = `<div class="sa-toast__content"><p class="sa-alert__title">${esc(heading)}</p>${type === 'Single line' ? '' : `<p class="sa-alert__message">${esc(message ?? LOREM)}</p>`}</div>`;
    const actions = type === 'Interactive' ? `<div class="sa-toast__actions">${toastButtons(state)}</div>` : '';
    // Interactive never closes by itself (user decision 02/12/2026), so the markup says duration 0.
    const length = duration === null && type === 'Interactive' ? 0 : duration;
    const attributes = `${length === null ? '' : ` data-sa-toast-duration="${length}"`}${animation ? ` data-demo-anim="${animation}"` : ''}`;
    return { slot: type === 'Interactive', html: `<div class="${names.join(' ')}" role="${state === 'error' ? 'alert' : 'status'}" data-sa-toast${attributes}><div class="sa-toast__main"><div class="sa-toast__alert">${img(icon, ALT[state], 20, 20)}${content}</div>${actions}</div>${closeButton(`close-${state}-16.svg`, 'data-sa-toast-close')}<span class="sa-toast__progress" aria-hidden="true"></span></div>` };
  }

  // ---------- inline-alert ----------
  const IA_STATE = { Info: 'info', Success: 'success', Error: 'error', Waring: 'warning' };
  const IA_STYLE = { 'Border Outlined': 'outlined', 'Border Left Outline': 'left', 'Filled Tinted': 'tinted', 'Filled Subtle (Main)': 'subtle', 'Filled Neutral': 'neutral', 'System Banner': 'banner' };
  const REQUIREMENTS = ['Thông báo nhà ở đủ điều kiện bán/cho thuê mua', 'Giấy chứng nhận đăng ký đầu tư hoặc chấp thuận chủ trương', 'Thông báo đủ điều kiện huy động vốn', ...Array(6).fill('Giấy chứng nhận đăng ký đầu tư hoặc chấp thuận chủ trương')];

  function inline(props, { title = '{Alert Title}', message = '{Alert Mesage}', actionTitle = '4/10 creative chưa đạt yêu cầu ảnh' } = {}) {
    const state = IA_STATE[props.State];
    const style = IA_STYLE[props.Style];
    const names = ['sa-inline-alert', `sa-inline-alert--${state}`, `sa-inline-alert--${style}`];
    const icon = img(`alert-${state}-20.svg`, ALT[state], 20, 20);
    if (props['Requirement Info'] === 'true') {
      if (props.Style === 'Filled Neutral') return unverified('Màu tiêu đề của Requirement Info ở Filled Neutral chưa có nguồn (Subtle dùng màu mức độ, Neutral không yêu cầu dùng đen).');
      names.push('sa-inline-alert--requirement');
      return { html: `<div class="${names.join(' ')}"><div class="sa-inline-alert__header">${icon}<p class="sa-alert__title">${esc(title)}</p><img class="sa-inline-alert__chevron" src="${ASSET_BASE}chevron-down-24.svg" alt="" width="20" height="20"></div><div class="sa-inline-alert__panel" tabindex="0" role="region" aria-label="Danh sách giấy phép"><p class="sa-inline-alert__panel-title"><img src="${ASSET_BASE}file-16.svg" alt="" width="16" height="16">Danh sách giấy phép cần thiết cho chiến dịch của bạn:</p><ul class="sa-inline-alert__list">${REQUIREMENTS.map(item => `<li>${esc(item)}</li>`).join('')}</ul></div></div>` };
    }
    if (props['Button Action'] === 'true') {
      names.push('sa-inline-alert--actions');
      const [secondary] = slot['inline-secondary'];
      const [primary] = slot['inline-primary'];
      return { slot: true, html: `<div class="${names.join(' ')}"><div class="sa-inline-alert__body">${icon}<div class="sa-inline-alert__content"><p class="sa-alert__title">${esc(actionTitle)}</p></div></div><div class="sa-inline-alert__actions">${secondary}\n${primary}\n${closeButton('close-gray-16.svg', 'data-sa-alert-close')}</div></div>` };
    }
    const described = props['Has Description'] === 'true';
    // Without a description, Info Subtle keeps the 24px Filled close; the other 44px rows use the 20px Ghost close.
    const ghost = !described && !(props.State === 'Info' && style === 'subtle');
    const close = ghost ? closeButton('close-ghost-20.svg', 'data-sa-alert-close', true) : closeButton('close-gray-16.svg', 'data-sa-alert-close');
    return { html: `<div class="${names.join(' ')}"><div class="sa-inline-alert__body">${icon}<div class="sa-inline-alert__content"><p class="sa-alert__title">${esc(title)}</p>${described ? `<p class="sa-alert__message">${esc(message)}</p>` : ''}</div></div>${close}</div>` };
  }

  // ---------- _notification-alert ----------
  const NOTE = 'SmartAds Announcement: From June 3, 2025, to July 3, 2025, the cost per click on VnExpress sites will be adjusted from ';
  const TAIL = '. For more information, please contact: support@smartads.tech or Hotline: 0932422789.';
  function notification(props) {
    const highlight = '<strong class="sa-notification-alert__highlight">5,500 VND to 6,600 VND</strong>';
    const text = props.Line === '1' ? `${NOTE}${highlight}.` : `${NOTE}${highlight}${TAIL} ${NOTE}${highlight}${TAIL}${NOTE}5,500 VND to 6,600 VND${TAIL}`;
    return { html: `<div class="sa-notification-alert sa-notification-alert--line-${props.Line}" role="status"><div class="sa-notification-alert__body">${img('notification-20.svg', 'Thông báo', 20, 20)}<p class="sa-alert__title">${text}</p></div>${closeButton('close-gray-16.svg', 'data-sa-alert-close')}</div>` };
  }

  return { plain, toast, inline, notification };
}

// Docs preview only: attaches the delivered behavior to a preview document. Replaying a closed
// toast or alert is done by the viewer (refresh icon next to the copy button), which reloads the preview.
export const enhanceAlerts = doc => initAlerts(doc);

export function createAlertModel(source, inventory, verification, slot) {
  const css = rebase(source.css.replace(/\r\n/g, '\n'));
  const js = source.js.replace(/\r\n/g, '\n');
  const slotCss = rebase(source.slotCss.replace(/\r\n/g, '\n'));
  const slots = slot.html;
  const { plain: plainAlert, toast, inline, notification } = createRenderers(slots);
  // Selector order follows the page: plain, toast, inline, notification.
  const ORDER = ['alert-plain-inline', 'toast-alert', 'inline-alert', '_notification-alert'];
  const rows = [...inventory.sets].sort((a, b) => ORDER.indexOf(a.setName) - ORDER.indexOf(b.setName)).flatMap(set => set.variants.map(variant => ({ key: variant.id, id: variant.id, set: set.setName, props: variant.props, label: variant.name, width: variant.w, height: variant.h })));
  if (rows.length !== inventory.totalVariants) throw new Error('Alert inventory count mismatch');

  const renderRow = (row, { staticState = false } = {}) => {
    switch (row.set) {
      case 'alert-plain-inline': return plainAlert(row.props);
      // Static matrix: no timer, Animation drawn by data attribute. Playground: live toast.
      case 'toast-alert': return staticState ? toast(row.props, { duration: 0, animation: row.props.Animation }) : toast(row.props);
      case 'inline-alert': return inline(row.props);
      case '_notification-alert': return notification(row.props);
      default: throw new Error(`Unknown Alert set: ${row.set}`);
    }
  };
  // Verification status comes from the handoff owner; it must agree with the specimens drawn here.
  const statusOf = row => verification.variants[row.id]?.status;
  for (const row of rows) {
    const status = statusOf(row);
    if (!status || Boolean(renderRow(row).unverified) !== (status === 'unverified')) throw new Error(`Alert verification status mismatch: ${row.set} ${row.label}`);
  }
  const inferred = row => statusOf(row) === 'inferred' ? INFERRED_NOTE : '';
  const note = row => [inferred(row), row.set === '_notification-alert' && INTERNAL_NOTE, row.set === 'toast-alert' && row.props.Type !== 'Interactive' && TOAST_NOTE].filter(Boolean).join('. ');

  const bundle = (items, options = {}) => {
    const base = options.staticState ? staticCss(css) : css;
    return { items, html: items.map(item => item.html).join('\n'), css: items.some(item => item.slot) ? `${base}\n${slotCss}` : base };
  };
  const render = (selected, options = {}) => bundle(selected.map(row => {
    const item = { id: row.id, status: statusOf(row), ...renderRow(row, options) };
    // Visible tags belong to the static matrix only, never to copied code.
    const tag = [inferred(row), row.set === '_notification-alert' && 'Bộ nội bộ'].filter(Boolean).join(' · ');
    if (options.staticState && tag) item.html += `\n<p class="demo-source-tag">${tag}</p>`;
    return item;
  }), options);

  const recipes = {
    toast: toast({ Type: 'Single line', State: 'Sucess' }, { title: 'Processing completed' }),
    inline: inline({ State: 'Waring', Style: 'Filled Subtle (Main)', 'Requirement Info': 'false', 'Has Description': 'true', 'Button Action': 'true' }),
    plain: plainAlert({ Alignment: 'Left', State: 'alt_error', 'Text Color': 'Color State' }, 'Email chưa đúng định dạng'),
    notification: notification({ Line: '1' }),
    do: inline({ State: 'Success', Style: 'Filled Subtle (Main)', 'Requirement Info': 'false', 'Has Description': 'true', 'Button Action': 'false' }, { title: 'Processing completed', message: 'Báo cáo đã sẵn sàng để tải xuống.' }),
    dont: { html: ['Info', 'Error', 'Success'].map(state => inline({ State: state, Style: 'Filled Subtle (Main)', 'Requirement Info': 'false', 'Has Description': 'true', 'Button Action': 'false' }, { title: 'Chiến dịch có vấn đề', message: 'Cùng một vấn đề nhưng báo ba mức độ khác nhau.' }).html).join('\n') },
  };
  const initial = rows.find(row => row.set === 'inline-alert' && row.props.State === 'Info' && row.props.Style === 'Filled Subtle (Main)' && row.props['Has Description'] === 'true' && row.props['Button Action'] === 'false' && row.props['Requirement Info'] === 'false') || rows[0];
  return {
    kind: 'alert', native: true, catalog: true, rows, initial,
    fields: ['set', ...new Set(rows.flatMap(row => Object.keys(row.props)))],
    css: '', previewCss: '', js, render, note, viewerCss: VIEWER_CSS, replay: true,
    recipe: key => {
      const item = recipes[key];
      if (!item) throw new Error(`Missing Alert recipe: ${key}`);
      return bundle([item]);
    },
    examples: [
      { title: 'Toast xác nhận thao tác', items: 'toast', caption: 'Ví dụ minh họa. Toast một dòng tự đóng sau 5 giây; rê chuột hoặc Tab vào để tạm dừng, Esc hoặc nút đóng để đóng ngay. Vùng .sa-toast-region (góc trên phải) do ứng dụng đặt.' },
      { title: 'Cảnh báo kèm hành động', items: 'inline', caption: 'Ví dụ minh họa. inline-alert Filled Subtle với hai nút là component Button; nút X ẩn khối.' },
      { title: 'Nhắc dưới trường nhập', items: 'plain', caption: 'Ví dụ minh họa. alert-plain-inline một dòng icon và chữ, không nền; không xác nhận workflow SmartAds đã triển khai.' },
      { title: 'Thông báo hệ thống', items: 'notification', caption: 'Ví dụ minh họa của bộ nội bộ _notification-alert: thông báo toàn trang, viền xanh, có nút đóng.' },
    ],
    guidelines: { do: 'do', dont: 'dont' },
    guidelineCaptions: { do: 'Ví dụ minh họa · một thông báo cho một sự kiện, tiêu đề nói rõ', dont: 'Ví dụ minh họa · xếp ba mức độ khác nhau cho cùng một vấn đề' },
    previewHeight: 240,
    exampleCopies: ['css', 'js'],
    playgroundStatus: 'Preview và mã dùng chung markup; toast chạy thật (tự đóng, tạm dừng khi rê chuột hoặc focus, Esc để đóng) và nút đóng ẩn khối; bấm biểu tượng làm mới cạnh nút Sao chép để phát lại. State tĩnh xem ở Biến thể. Mã nạp asset từ /alert/assets/ và font từ /fonts/public-sans/; đổi đường dẫn theo nơi đặt file. Nút hành động là component Button nên mã CSS kèm CSS Button.',
    exampleStatus: 'Sao chép đủ HTML, CSS và JavaScript. Asset ở /alert/assets/, font ở /fonts/public-sans/. JavaScript cần cho toast và nút đóng: gọi initAlerts(document).',
    controlsCaption: 'Chỉ có tổ hợp nguồn. Biến thể thiếu nguồn style hiện ghi chú [UNVERIFIED]. Mẫu đang xem không xác lập default sản phẩm.',
  };
}
