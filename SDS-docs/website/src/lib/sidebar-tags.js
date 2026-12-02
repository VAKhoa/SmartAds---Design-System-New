// Tag trạng thái cạnh tên tab trong sidebar (khác với `status` ở tiêu đề trang).
// Nguồn duy nhất cho: chữ hiển thị, giá trị hợp lệ của `tag` trong frontmatter và mặc định.
// Dùng bởi scripts/prepare.mjs (kiểm tra + sinh src/data/sidebar-tags.generated.json) và src/components/SidebarTag.js.
// Quy tắc dùng: content/rules/website-ui-rules.md (mục Tag sidebar) và content/guides/content-guide.md.

export const sidebarTagLabels = {
  'in-review': 'In Review',
  beta: 'BETA',
  new: 'New',
  error: 'Error',
};

export const sidebarTagValues = Object.keys(sidebarTagLabels);

// Bài/tab có nội dung mà thiếu `tag` luôn là In Review. BETA, New, Error chỉ dùng khi người dùng yêu cầu cụ thể.
export const defaultSidebarTag = 'in-review';

// Kiểm giá trị `tag` trong frontmatter (dùng bởi scripts/prepare.mjs). Thiếu `tag` → mặc định; giá trị sai → lỗi, build dừng.
export function resolveSidebarTag(tag, file) {
  if (tag === undefined) return defaultSidebarTag;
  if (!sidebarTagValues.includes(tag)) throw new Error(`Invalid tag "${tag}" in ${file} (allowed: ${sidebarTagValues.join(', ')})`);
  return tag;
}
