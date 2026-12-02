import { sidebarTagLabels } from '../lib/sidebar-tags';

// Tag trạng thái nhỏ (pill) đặt cạnh tên tab trong sidebar. Không có icon.
// Là phần tử anh em của link (không nằm trong thẻ a) để text của link vẫn là đúng tên tab;
// link trỏ tới tag bằng aria-describedby nên trình đọc màn hình đọc "Avatar, In Review".
// Chữ BETA/New/Error cũng hiển thị ở đây nhưng chỉ dùng khi người dùng yêu cầu (xem content-guide.md).
// scope tách id giữa sidebar desktop và menu mobile (cả hai cùng nằm trong DOM).
export function sidebarTagId(scope, id) {
  return `sa-tag-${scope}-` + id.replace(/[^a-z0-9]+/gi, '-');
}

export default function SidebarTag({ scope, id, tag }) {
  if (!tag || !sidebarTagLabels[tag]) return null;
  return <span className="sa-nav-tag" id={sidebarTagId(scope, id)} data-tag={tag} aria-hidden="true">{sidebarTagLabels[tag]}</span>;
}
