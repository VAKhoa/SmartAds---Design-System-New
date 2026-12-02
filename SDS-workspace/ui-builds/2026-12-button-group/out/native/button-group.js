/*
 * SmartAds Button Group — JS bàn giao (DOM API thuần, ES module, không phụ thuộc framework).
 * Chỉ quản lý nút mở rộng của split group: đồng bộ aria-expanded và phát sự kiện để ứng dụng
 * tự gắn menu (Dropdown là component khác, ngoài phạm vi Button Group).
 *
 * Dùng:
 *   import { initButtonGroups } from './button-group.js';
 *   const destroy = initButtonGroups(document);   // gọi lại an toàn, không gắn listener trùng
 *   destroy();                                    // gỡ listener khi phần tử bị xóa khỏi DOM
 *
 * Markup: <button type="button" class="sa-button-group__item" data-sa-button-group-toggle
 *           aria-expanded="false" aria-haspopup="menu" aria-controls="id-menu"> … </button>
 * Sự kiện: 'sa-button-group-toggle' (bubbles) với detail { expanded: boolean }.
 */

const bound = new WeakMap();

function setExpanded(button, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  button.dispatchEvent(new CustomEvent('sa-button-group-toggle', { bubbles: true, detail: { expanded } }));
}

export function initButtonGroups(root = document) {
  const cleanups = [];
  root.querySelectorAll('[data-sa-button-group-toggle]').forEach((button) => {
    if (bound.has(button)) return;
    const onClick = () => {
      if (button.disabled) return;
      setExpanded(button, button.getAttribute('aria-expanded') !== 'true');
    };
    const onKeydown = (event) => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        event.preventDefault();
        setExpanded(button, false);
        button.focus();
      }
    };
    if (!button.hasAttribute('aria-expanded')) button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', onClick);
    button.addEventListener('keydown', onKeydown);
    const cleanup = () => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('keydown', onKeydown);
      bound.delete(button);
    };
    bound.set(button, cleanup);
    cleanups.push(cleanup);
  });
  return () => cleanups.splice(0).forEach((fn) => fn());
}
