# Ẩn Figma identifiers — QA độc lập, 01/12/2026

**INTERIM: inventory/baseline đã lưu; chờ maker READY trước browser sweep.** Verifier chỉ đọc source/implementation; mọi script/evidence/report nằm trong `qa/` của task. Không đọc lại Figma hoặc chạy lại3045-scene native gate.

Inventory từ navigation và canonical Markdown: **29 route điều hướng =18 populated +11 empty**. Baseline bảo vệ **4.979 files**: snapshots/tokens, Button/Radio source và recipe, native helpers, Figma/brand/font/MingCute assets. `baseline.json` giữ hash từng file, các code fence và Figma href của từng bài; raw identifiers cần truy vết không bị coi là lỗi chỉ vì còn trong source/data attributes/URL.

Browser plan sau stable build: tất cả29route ×Light/Dark; ở18populated pages kiểm main text, expanded source details, code tabs, labels/tooltips/ARIA/placeholder/select options và iframe text. Catalog filters/search/global search sẽ được mở để kiểm các bề mặt không có ở initial state. SourceFileLinks/Figma hrefs, CSS/token/value names, legitimate HTML ids và Button66b2 interaction/copy semantics phải giữ đúng. Không nhận diện mọi cặp số hoặc CSS class có số là Figma ID.

Rules gate riêng: AGENTS/SDS rules/website rules/component rules/FE skill/guides phải nhất quán với yêu cầu mới, thay các allowance cũ hiển thịID trong SourceDetails. Public raw Markdown có thể giữ audit IDs; FE render cần projection và không được chỉ CSS-hide metadata.

Chưa có verdict sau sửa hoặc tuyên bố không còn residuals; maker đang làm. Final report sẽ nêu route/control coverage thực tế, ngoại lệ và data-preservation result.
