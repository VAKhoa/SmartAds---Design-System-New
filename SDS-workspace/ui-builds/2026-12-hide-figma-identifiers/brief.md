# Ẩn định danh kỹ thuật Figma khỏi giao diện tài liệu

01/12/2026 · Người dùng yêu cầu rà toàn bộ website hiện có và loại bỏ ID/Node/VariableID khỏi phần FE cho người đọc; dữ liệu cần thiết được giữ trong source cho AI. Đồng thời cập nhật AGENTS.md và các rule Markdown.

## Phạm vi

- Rà mọi route có bài, kể cả Foundation, Components, Introduction và Resource; không tạo nội dung cho route trống.
- Không hiển thị Figma node/component/variant/variable/style/collection IDs hoặc property-key suffix nội bộ `#123:456` trong văn bản, bảng, caption, tooltip, aria-label, controls, source details có thể mở và code viewer. Không chỉ chuyển ID vào details hoặc ẩn bằng CSS.
- Giữ tên token Figma dễ hiểu, CSS variables/classes, giá trị màu, kích thước, tên thuộc tính và state hữu ích. Không xóa số liệu/HEX/tỷ lệ/thời gian hoặc DOM id/HTML id thực sự phục vụ sản phẩm chỉ vì trông giống ID.
- Giữ dữ liệu truy vết trong snapshot/manifest/Markdown gốc/comment hoặc data attributes không hiển thị nếu còn cần; giữ link Figma đầy đủ để mở đúng thiết kế (URL được phép chứa node-id nhưng nhãn link không in mã). Khối Tài liệu nguồn và link Markdown giữ nguyên.
- Source Markdown có thể giữ bằng chứng audit nhưng bản render FE phải dùng projection rõ ràng. Không xóa dữ liệu parser/native compiler cần, không sửa generated outputs bằng tay hoặc làm hỏng copy/preview/CSS selectors/handoff.
- Không đọc/sửa Figma, không đổi token, asset, layout hoặc interaction đã duyệt. Không commit/push/deploy.

## Phân công

1. Rules/Content Handler: sở hữu AGENTS.md, skills-source/sds-fe-website-builder/SKILL.md, các rules/guides/pages cần điều chỉnh prose và Knowledge. Quy tắc mới thay các quy tắc cũ cho phép đọc ID trong SourceDetails. Không sửa website/ (kể cả README; Builder sở hữu README). Không phá code fences/tables/parser nguồn; phối hợp projection với Builder.
2. Website Builder: sở hữu website/ (source/scripts/tests/README). Sửa tận shared renderer/component hoặc presentation helper có phạm vi semantic, xử lý cả iframe/code preview và search/result text. Không global regex xóa mọi số/chữ; giữ data provenance và Figma hrefs. Chạy build và tests liên quan sau content freeze, preview local giữ chạy.
3. Rules/UI Verifier: chỉ đọc implementation/content; chỉ ghi qa/ trong task. Lập inventory route; so source trước/sau giữ dữ liệu/asset/native hành vi. Browser sweep toàn bộ route có nội dung Light/Dark, mở source details/code tabs, catalog filters/search, kiểm text/tooltip/accessible names và iframe visible DOM. Không yêu cầu URL/data attrs mất ID; không coi HTML id hợp lệ của sản phẩm là Figma ID. Báo route/count + residual findings và kiểm rules mới nhất nhất quán.

## Điều kiện hoàn tất

Không còn định danh Figma thô trong nội dung FE có thể đọc; tên token/CSS/giá trị/property hữu ích còn đúng, Figma/Markdown links hoạt động, preview/copy/native interactions không hỏng. Rules/skill/AGENTS nhất quán; build + kiểm độc lập PASS. Báo rõ phạm vi kiểm và ngoại lệ có lý do, lưu recap Knowledge.

## Kết quả điều phối — 02/12/2026

- Website Builder hoàn tất projection có phạm vi theo nguồn, thay đổi phần hiển thị thay vì xóa audit source; build cuối đạt 19 bài / 32 trang xuất tĩnh, preview `http://127.0.0.1:4321/`.
- Inventory thực tế sau khi có Button Group: 30 route điều hướng = 19 có nội dung + 11 trống. Baseline 18 bài trước đó là lịch sử, không phải số lượng hiện tại.
- QA độc lập: 60 lượt route/theme, 246 thao tác; phát hiện ID trong code pane Radio rồi kiểm lại bản sửa. Button có 28 ảnh trạng thái trong 4 trường hợp viewport/theme; smoke cuối Checkbox, Radio và Search đạt 3/3. Không còn finding mở theo báo cáo verifier.
- 22 URL source Markdown/AI reference khớp byte với nguồn; raw code fences, bảng audit, Figma href và nguồn component được bảo toàn. Caption Radio bỏ ID là thay đổi hiển thị được giải thích riêng trong QA.
- Rule/skill/AGENTS và Knowledge được đồng bộ. Clipboard/download có thể giữ metadata truy vết; khung code hiển thị đã xử lý riêng. Không đọc/sửa Figma, commit, push hoặc deploy.
- Chi tiết và giới hạn kiểm tra: `qa/report.md`; recap: `source/RULES-CONTENT.md` và `SDS-docs/docs/_knowledge/CHANGELOG.md`.

### Bổ sung và kiểm lại sau lượt kiểm tra trên

Rà semantic cuối phát hiện Figma imageHash trong Avatar. Khi bổ sung mapping, Maker ghi đè bảng nhãn mở rộng bằng bảng nền, làm mất 62 mapping cũ và khiến một số ID Button Group xuất hiện lại. Đây là lỗi gộp dữ liệu của Maker, không phải thay đổi Figma hay dữ liệu component. Các kết quả kiểm trước chỉ có giá trị ở bản build đã ghi; không suy thành PASS cho bản sau khi ghi đè.

Bảng nhãn 165 mục hiện tại được ghi nhận first-seen, giữ nguyên hash `4dbc…ebbf`; không gán tác giả hoặc tuyên bố nhóm khôi phục byte gốc khi chưa có bằng chứng. Maker bổ sung guard gộp tăng dần, kiểm xung đột/mất mapping; projection phân biệt tham chiếu Figma với tỷ lệ/thời gian. Các câu `1:1` ở Avatar/Checkbox được bảo toàn. Comment nguồn của tab CSS Button Group dùng mapping hiển thị riêng, giữ CSS/clipboard gốc.

**Kết luận cuối PASS, 02/12/2026:** build 57430 đạt 19 bài / 32 trang xuất tĩnh. Verifier kiểm độc lập 19 HTML đã sinh: 0 ID/hash còn sót, 0 trường hợp chưa phân loại, 2 câu tỷ lệ thực tế đạt. Các lượt kiểm lại Avatar/Group và CSS Light/Dark đạt; CSS pane sạch ID, clipboard còn dữ liệu truy vết, CSS ngoài comment không đổi. Guard trên registry thật giữ tỷ lệ/thời gian/HEX/SHA/HTML ID chức năng; 5.013 file source/asset và bằng chứng Markdown được bảo toàn theo QA. Không còn finding mở. Kết quả 60 lượt route/theme trước đó và các lượt kiểm lại sau sửa được phân biệt trong `qa/report.md`, không coi là một lượt quét mới toàn bộ trên build cuối.

- 02/12/2026 · Website Builder (theo yêu cầu người dùng "website-builder làm", chuyển qua Agent Core): thêm 76 mục nhãn Button Group vào `source/figma-presentation-labels.json` (89 → 165) và `website/src/data/figma-presentation-labels.json`; không đổi hoặc xóa mục nào của P9, không đổi logic. Khi đồng bộ lại hai file phải giữ các mục này.
