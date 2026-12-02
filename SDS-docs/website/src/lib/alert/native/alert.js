/*
 * SmartAds Alert — JS bàn giao (DOM API thuần, ES module, không phụ thuộc framework).
 *
 * alert-plain-inline: tĩnh, không cần JS.
 * inline-alert / _notification-alert: nút đóng [data-sa-alert-close] ẩn khối (thuộc tính hidden).
 * toast-alert: Single line / Multi line tự đóng sau 5 giây kèm thanh tiến trình; tạm dừng khi rê chuột,
 *   khi focus bên trong, khi tab trình duyệt bị ẩn. Interactive KHÔNG tự đóng, không có thanh tiến trình
 *   (quyết định người dùng 02/12/2026). Esc (focus trong toast) hoặc nút đóng/Dismiss đóng ngay.
 *
 * Dùng:
 *   import { initAlerts, showToast } from './alert.js';
 *   const destroy = initAlerts(document);        // gắn cho alert/toast có sẵn trong DOM; gọi lại an toàn
 *   showToast(region, element, { returnFocus }); // chèn toast vào .sa-toast-region rồi chạy hẹn giờ
 *   destroy();                                   // gỡ listener + hẹn giờ
 *
 * Thuộc tính:
 *   data-sa-toast                    đánh dấu toast
 *   data-sa-toast-duration="5000"    mili giây; "0" = không tự đóng. Mặc định: 5000, riêng .sa-toast--interactive = 0.
 *   data-sa-toast-close              nút X đóng toast
 *   data-sa-toast-dismiss            nút hành động đóng toast (ví dụ "Dismiss")
 *   data-sa-alert-close              nút X của inline-alert / _notification-alert
 * Sự kiện (bubbles): 'sa-toast-close' { reason: 'timeout'|'close'|'escape'|'api' } ·
 *   'sa-alert-close' (cancelable — gọi preventDefault() để tự xử lý việc ẩn).
 */

// Figma, mô tả component toast-alert (đọc 02/12/2026): "Tự động biến mất sau 5 giây".
export const TOAST_DURATION = 5000;
// needs-value: Figma không có thời lượng chuyển sang Animation=Hidden. Giá trị tạm, CHƯA DUYỆT; khớp transition trong alert.css.
const TOAST_EXIT_MS = 200;

const bound = new WeakMap();
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function focusAfterClose(el, returnFocus) {
  const toasts = el.parentElement ? [...el.parentElement.querySelectorAll(':scope > [data-sa-toast]:not([data-state="hidden"])')] : [];
  const next = toasts.filter((t) => t !== el)[0];
  const target = next?.querySelector('[data-sa-toast-close]') || returnFocus;
  if (target && typeof target.focus === 'function' && target.isConnected) target.focus();
}

/** Gắn hành vi cho một toast. Trả về { close, pause, resume, destroy }. */
export function initToast(el, { returnFocus = null } = {}) {
  if (bound.has(el)) return bound.get(el);
  const raw = el.getAttribute('data-sa-toast-duration');
  // Interactive (có nút hành động) KHÔNG tự đóng — quyết định người dùng 02/12/2026 (WCAG 2.2.1); Single/Multi line: 5000 ms.
  const interactive = el.classList.contains('sa-toast--interactive');
  const fallback = interactive ? 0 : TOAST_DURATION;
  const duration = raw === null || raw === '' || Number.isNaN(Number(raw)) ? fallback : Math.max(0, Number(raw));
  el.setAttribute('data-sa-toast-duration', String(duration));
  el.style.setProperty('--_toast-duration', `${duration}ms`);
  if (!el.hasAttribute('role')) el.setAttribute('role', el.classList.contains('sa-toast--error') ? 'alert' : 'status');

  let remaining = duration;
  let startedAt = 0;
  let timer = null;
  let closed = false;
  const reasons = new Set();

  const run = () => {
    if (closed || duration === 0 || reasons.size || timer) return;
    startedAt = performance.now();
    timer = setTimeout(() => close('timeout'), remaining);
    el.removeAttribute('data-paused');
  };
  const pause = (reason = 'api') => {
    reasons.add(reason);
    el.setAttribute('data-paused', 'true');
    if (!timer) return;
    clearTimeout(timer);
    timer = null;
    remaining = Math.max(0, remaining - (performance.now() - startedAt));
  };
  const resume = (reason = 'api') => { reasons.delete(reason); run(); };

  function close(reason = 'api') {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    timer = null;
    const hadFocus = el.contains(document.activeElement);
    el.setAttribute('data-state', 'hidden');
    if (hadFocus) focusAfterClose(el, returnFocus);
    el.dispatchEvent(new CustomEvent('sa-toast-close', { bubbles: true, detail: { reason } }));
    const remove = () => { api.destroy(); el.remove(); };
    if (reducedMotion()) remove(); else setTimeout(remove, TOAST_EXIT_MS);
  }

  const onEnter = () => pause('hover');
  const onLeave = () => resume('hover');
  const onFocusIn = () => pause('focus');
  const onFocusOut = (e) => { if (!el.contains(e.relatedTarget)) resume('focus'); };
  const onKeydown = (e) => { if (e.key === 'Escape') { e.preventDefault(); close('escape'); } };
  const onClick = (e) => {
    const t = e.target.closest('[data-sa-toast-close],[data-sa-toast-dismiss]');
    if (t && el.contains(t)) close(t.hasAttribute('data-sa-toast-close') ? 'close' : 'dismiss');
  };
  const onVisibility = () => (document.hidden ? pause('page') : resume('page'));

  el.addEventListener('mouseenter', onEnter);
  el.addEventListener('mouseleave', onLeave);
  el.addEventListener('focusin', onFocusIn);
  el.addEventListener('focusout', onFocusOut);
  el.addEventListener('keydown', onKeydown);
  el.addEventListener('click', onClick);
  document.addEventListener('visibilitychange', onVisibility);

  const api = {
    close, pause, resume,
    destroy() {
      clearTimeout(timer);
      timer = null;
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
      el.removeEventListener('keydown', onKeydown);
      el.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
      bound.delete(el);
    },
  };
  bound.set(el, api);
  if (el.matches(':hover')) reasons.add('hover');
  if (el.contains(document.activeElement)) reasons.add('focus');
  if (document.hidden) reasons.add('page');
  if (reasons.size || duration === 0) el.setAttribute('data-paused', 'true');
  run();
  return api;
}

/** Chèn toast (phần tử đã dựng, ví dụ clone từ <template>) vào vùng thông báo và bắt đầu đếm giờ. Mới nhất ở trên cùng. */
export function showToast(region, el, options = {}) {
  region.prepend(el);
  return initToast(el, options);
}

function initDismissible(root, cleanups) {
  root.querySelectorAll('[data-sa-alert-close]').forEach((button) => {
    if (bound.has(button)) return;
    const onClick = () => {
      const alert = button.closest('.sa-inline-alert, .sa-notification-alert');
      if (!alert) return;
      const ev = new CustomEvent('sa-alert-close', { bubbles: true, cancelable: true });
      if (!alert.dispatchEvent(ev)) return;
      const hadFocus = alert.contains(document.activeElement);
      alert.hidden = true;
      const sel = alert.getAttribute('data-sa-return-focus');
      const target = sel ? document.querySelector(sel) : null;
      if (hadFocus && target) target.focus();
    };
    button.addEventListener('click', onClick);
    const cleanup = () => { button.removeEventListener('click', onClick); bound.delete(button); };
    bound.set(button, cleanup);
    cleanups.push(cleanup);
  });
}

/** Khởi tạo mọi inline-alert/_notification-alert có nút đóng và mọi toast có sẵn trong root. */
export function initAlerts(root = document) {
  const cleanups = [];
  initDismissible(root, cleanups);
  root.querySelectorAll('[data-sa-toast]').forEach((el) => {
    if (bound.has(el)) return;
    const api = initToast(el);
    cleanups.push(() => api.destroy());
  });
  return () => cleanups.splice(0).forEach((fn) => fn());
}
