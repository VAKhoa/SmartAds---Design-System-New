# Playground — bố cục mới cho mọi trang component

- **Ngày / người giao:** 03/12/2026 · người dùng → Agent Core → website-builder
- **Trạng thái:** đã làm xong website và rule; chờ kiểm

## Lời duyệt của người dùng (nguyên văn, 03/12/2026)

> "Tôi cần bạn cải thiện các phần ở section Playground như mẫu tôi đang gửi: Thuộc tính để bên trong box component và code sẽ nằm bên dưới và cũng nằm trong box fix theo full wdith 100% và height theo một size vừa phải để user có thể view trên view-port màn hình. Format code bên dưới như code của dev chứ không viết một dòng dài liên tục sẽ rất khó view. Bạn hãy update cho tôi với section Playground cho tất cả các trang đang hiện có. Và update rule khi Agent xử lý section này luôn nhé"

Xác nhận: vùng code "Tab HTML / CSS / JS" · chiều cao "240px" · nút phụ "Giữ nguyên các nút nhưng loại bỏ nút xem từng tab".

## Phạm vi

- 7 trang có marker `sds-playground`: Button, Button Group, Alert, Avatar, Checkbox, Radio Button, Date Picker (đều qua `ComponentPlayground`).
- Box rộng 100%: preview trái, thuộc tính phải (từ 768px trở xuống chuyển xuống dưới); vùng code cuối box, tab HTML/CSS/JS, nút Copy code, cao 240px, cuộn bên trong.
- Code định dạng khi hiển thị và khi sao chép; không đổi file native.
- Rule: mục "Playground" trong `SDS-docs/content/rules/website-ui-rules.md`; cập nhật `website/README.md`.

## Được sửa / KHÔNG được sửa

Được sửa: `SDS-docs/website/**`, `SDS-docs/content/rules/website-ui-rules.md`, thư mục task này.
Không được sửa: bài trong `content/pages/`, `out/native` của mọi task, skill, `_knowledge`, Figma. Không commit.

## Quyết định người dùng (03/12/2026)

Trả lời câu hỏi về nút "Xem song song / Xem từng tab": "Bỏ cả, gộp Copy" (ở phiên website-builder) và "Đồng ý đề xuất" (Agent Core chuyển). Đề xuất: bỏ nút đó và thanh tab trên; thay các nút "Sao chép HTML/CSS/JS" bằng một "Copy code" trong vùng code; giữ icon Phát lại ở đầu box; chỉ đổi section Playground, khung "Ví dụ thực tế" giữ nguyên.

Nội dung "Copy code" sao chép: Agent Core hướng dẫn chép đúng nội dung đang hiển thị (đã định dạng, đã che định danh Figma).

## Ảnh tự kiểm

`out/<trang>-<1440|375>-<light|dark>.png` cho 7 trang, sinh bằng `SDS_CAPTURE=1 npx playwright test tests/playground.spec.js`.
