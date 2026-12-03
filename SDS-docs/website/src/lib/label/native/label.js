/* label.js · SmartAds Design System · Label · TUỲ CHỌN · JavaScript thuần (ES module, DOM API)
   primitive-label, _content-label, _hint-text tĩnh: không cần file này.
   1) initCountCharacter(root): gắn _count-character với ô nhập ([data-sa-count-for="<id ô nhập>"]) và cập nhật SỐ ký tự.
      Màu (Green / Yellow / Red / Black) KHÔNG tự đổi: Figma không ghi ngưỡng đổi màu → needs-value.
      Sản phẩm tự đặt class sa-count-character--green | --yellow | --red | --black.
   2) setPasswordStrength(el, state): vẽ lại _password-strength theo trạng thái truyền vào (chỉ minh họa).
      KHÔNG tự chấm điểm mật khẩu: Figma chỉ có 5 dòng yêu cầu, không có quy tắc tính level → needs-value. */

const ICONS = {
  'check-gray': { file: 'password-check-gray-20.svg', alt: 'Chưa kiểm tra' },
  'check-green': { file: 'password-check-green-20.svg', alt: 'Đạt' },
  'x-red': { file: 'password-x-red-20.svg', alt: 'Chưa đạt' },
  'x-red-group': { file: 'password-x-red-group-20.svg', alt: 'Chưa đạt' }
};
const TONES = ['muted', 'met', 'unmet'];
const BAR_TONES = ['off', 'danger', 'warning', 'success'];

/** Gắn mọi [data-sa-count-for] trong root. Trả về hàm gỡ listener. */
export function initCountCharacter(root = document) {
  const cleanups = [];
  root.querySelectorAll('.sa-count-character[data-sa-count-for]').forEach((counter) => {
    if (counter.dataset.saCountBound === 'true') return;
    const input = document.getElementById(counter.getAttribute('data-sa-count-for'));
    const current = counter.querySelector('.sa-count-character__current');
    if (!input || !current) return;
    const update = () => { current.textContent = String(input.value.length); };
    input.addEventListener('input', update);
    counter.dataset.saCountBound = 'true';
    update();
    cleanups.push(() => { input.removeEventListener('input', update); delete counter.dataset.saCountBound; });
  });
  return () => cleanups.forEach((fn) => fn());
}

/**
 * Vẽ lại _password-strength.
 * state = { bars: ['danger','off','off'], title: '…', items: [{ tone: 'unmet', icon: 'x-red' }, …], assetBase: '../assets/' }
 * bars: 'off' | 'danger' | 'warning' | 'success'; tone: 'muted' | 'met' | 'unmet';
 * icon: 'check-gray' | 'check-green' | 'x-red' | 'x-red-group'. Chữ từng mục giữ nguyên trong HTML.
 */
export function setPasswordStrength(el, state) {
  const base = state.assetBase ?? '../assets/';
  const bars = el.querySelectorAll('.sa-password-strength__bar');
  (state.bars || []).forEach((tone, i) => {
    if (!bars[i] || !BAR_TONES.includes(tone)) return;
    BAR_TONES.forEach((t) => bars[i].classList.remove(`sa-password-strength__bar--${t}`));
    if (tone !== 'off') bars[i].classList.add(`sa-password-strength__bar--${tone}`);
  });
  const title = el.querySelector('.sa-password-strength__title');
  if (title && typeof state.title === 'string') title.textContent = state.title;
  const items = el.querySelectorAll('.sa-password-strength__item');
  (state.items || []).forEach((item, i) => {
    const li = items[i];
    if (!li) return;
    TONES.forEach((t) => li.classList.remove(`sa-password-strength__item--${t}`));
    if (TONES.includes(item.tone) && item.tone !== 'muted') li.classList.add(`sa-password-strength__item--${item.tone}`);
    const icon = ICONS[item.icon];
    const img = li.querySelector('.sa-password-strength__icon');
    if (icon && img) { img.src = base + icon.file; img.alt = icon.alt; }
  });
}
