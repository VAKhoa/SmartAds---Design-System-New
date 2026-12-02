# Áp dụng cấu trúc SDS Docs đã duyệt

Ngày 26/11/2026. Trạng thái: hoàn tất triển khai và kiểm định độc lập. Đây là task website tài liệu, được người dùng giao rõ.

## Phê duyệt

Người dùng: “Đồng ý với cấu trúc trang cho các trang có thành phần component đồng thời tất cả các trang cũng sẽ tuân thủ theo ... thành phần color và spacing ... cần phải giữ ... update ... AGENTS.md ... rules UI build website”. Khi được hỏi rõ phạm vi, người dùng chọn **“Áp dụng cả UI website”**.

Nguồn duyệt là demo R2 + R3 tại thư mục ngoài repo `../SDS-UI-Demos/2026-11-25-radio-seven-blocks/`. Cấu trúc 7 khối ban đầu đã bị thay thế bằng các góp ý mới; không khôi phục API, hàng metadata hoặc TOC đã bỏ.

## Quy ước áp dụng

- Khung chung mọi trang: title/subtitle ngắn → **SourceFileLinks gốc** ngay bên dưới (eyebrow, Mở file Markdown, help, card; không outerbox hoặc arrow) → nội dung đúng nhóm. Không dựng lại source card custom.
- Component: Header/source → Playground → Biến thể (matrix, bảng Thuộc tính Figma, Ví dụ thực tế Preview/HTML/Copy) → Cấu tạo & token → Hướng dẫn dùng (Do/Don't fullbox) → Trợ năng bằng text ngắn. Không API reference section, metadata strip, mục lục “Trên trang này” hoặc Foundation Journey.
- Mọi trang đồng bộ cấu trúc/typography/table/token/copy patterns; áp dụng theo loại nội dung, không bịa Playground/props/ARIA cho Introduction/FAQ/Glossary/Resource. Foundation giữ catalog đặc thù: Color ramps/Alias, Spacing scale/px–rem và minh họa, Typography specimen, Logo/Icon tải/lọc, Layout capture.
- Ưu tiên component/example/data trước chi tiết audit. Nội dung mở đầu gọn; nguồn/date/ID/binding/ngoại lệ để trong phần chi tiết, không xóa bằng chứng. Không bịa version/default/token/state/Dark/workflow.
- Product Light theo D9; docs dark riêng. Chỉ render theme/state có nguồn. Ví dụ minh họa được đổi text slots có caption rõ; matrix/specimen gốc và mã/asset/token giữ nguyên.
- Component bàn giao vẫn HTML/CSS/JS thuần, Preview cùng source. Giữ các fenced HTML/CSS/JS trong Avatar/Checkbox bytewise để parser/source không sai; không sửa SVG, ảnh, snapshot/token/generated outputs bằng tay.

## Phân vùng sở hữu

1. Rules/Content/Knowledge: AGENTS.md; skills-source/sds-fe-website-builder/SKILL.md; SDS-docs/content/rules/* liên quan; content/guides/*; content/pages/*; website/README.md; _knowledge recap/CHANGELOG. Chỉ sửa nội dung liên quan cấu trúc/UX writing. Phối hợp maker FE về marker/heading contract của Component Markdown; không sửa website/src hoặc tests.
2. Website Builder: SDS-docs/website/src và tests; chỉ scripts nếu cần nguồn sinh, không sửa generated hoặc dữ liệu/asset sản phẩm. Tái sử dụng khung và source hiện có, không nhập code shell demo/nhận diện giả lập vào production. Không sửa MD/AGENTS/rules/README cùng agent 1.
3. Rules/UI Verifier: chỉ đọc và ghi báo cáo/ảnh trong thư mục task này; kiểm phạm vi/data preservation/UI source fidelity/common patterns, toàn bộ route có nội dung, desktop/mobile Light/Dark, Copy/tabs/native semantics/filters/downloads; người kiểm không viết code của maker.

Không commit/push/deploy hoặc chỉnh Figma. Các dirty changes hiện có là baseline, không hoàn nguyên. Không quét lại Figma nếu dùng bằng chứng source đã có ngày.

## Hoàn tất

AGENTS/rules/skill/docs đồng bộ chuẩn đã duyệt; UI toàn website áp dụng phù hợp từng loại, không mất nội dung/data/source. Build và kiểm tra liên quan PASS, verifier độc lập PASS, Knowledge recap có attribution đúng. Sau khi thông tin duyệt được lưu bền và website hoàn tất, dừng server demo riêng và xóa đúng thư mục demo theo chỉ dẫn người dùng trước đó; kiểm tuyệt đối đường dẫn, không xóa repo hoặc thư mục demo khác. Server website chính chạy để user review nếu cần.

## Kết quả thực tế — 26/11/2026

- Website Builder: build PASS, 31 static routes; 17 bài có nội dung và 12 route tài liệu chờ bài. Lượt full suite ban đầu có 50 PASS/5 assertion cũ; đã sửa các assertion và xác minh lại trong 16 test liên quan PASS. Không coi đây là lượt full 55/55 cuối cùng.
- Rules Verifier độc lập: Source/Rules/UI/Knowledge PASS; 130 quan sát runtime không lỗi, 17/17 kiểm tra tương tác cuối và 18/18 trường hợp chi tiết PASS. Báo cáo chính: `verifier-report.md`; các lỗi của lượt kiểm đầu đã được sửa và được thay thế rõ trong `interaction-final-audit.json`.
- Bảo toàn 4.962 đường dẫn nguồn/asset; 20 bản Markdown sinh lại khớp chính xác nguồn chuẩn; 17 bài giữ hàng bảng/ID gốc và fenced code. Catalog và helper sản phẩm giữ nguyên.
- Agent Core đã xóa đúng `E:\Test-Codex\Docs-SMA-27102026\SDS-UI-Demos\2026-11-25-radio-seven-blocks` (106 file), sau khi xác minh đường dẫn tuyệt đối, không có reparse point, không còn listener demo cổng 4323 và không có dependency runtime tới demo. Kiểm sau xóa: demo không còn; repo chính tồn tại. Các thư mục demo khác được giữ nguyên.
- Preview website chính còn chạy tại `http://127.0.0.1:4321/`; HEAD trang Radio Button trả HTTP 200. Không commit, push, deploy hoặc chỉnh Figma.
