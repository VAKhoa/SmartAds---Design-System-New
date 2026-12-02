# Kiểm độc lập cấu trúc SDS Docs — 26/11/2026

**Verdict: PASS sau sửa.** Người kiểm chỉ đọc implementation; chỉ ghi script, JSON và ảnh vào thư mục task. Preview được kiểm: `http://127.0.0.1:4321`, bản build cuối do Website Builder cung cấp. Không đọc/sửa Figma, không commit/push/deploy.

## Kết quả có hiệu lực

| Phạm vi | Kết quả | Bằng chứng |
| --- | --- | --- |
| Toàn bộ route tài liệu | PASS: 29 đường dẫn = 17 có bài + 12 trống; 1440/390px × Light/Dark. Thêm shell tại 1920/1440/1280/960/768/390/320px × hai theme. Tổng 130 observations, 0 lỗi runtime/page error/overflow. | `runtime-audit.json` |
| Khung chung | PASS: title/subtitle → SourceFileLinks gốc; đúng card/icon/help/Markdown; route trống không dựng bài hoặc nguồn giả; không TOC, Foundation Journey hoặc metadata strip. | `runtime-audit.json`; `SourceFileLinks.js` và CSS khớp baseline |
| Component | PASS: ma trận Avatar 130 (54+12+60+4), Checkbox 160 (64+96), Radio 80 (32+48), không trùng key. Radio giữ kích thước đủ 80 node source. Preview/copy HTML ví dụ đồng nhất; CSS/JS Avatar/Checkbox khớp source fenced; tab bàn phím/copy, Radio Arrow/disabled và Checkbox Space/label/chọn độc lập PASS. | `interaction-final-audit.json` — 17/17 nhóm |
| Chi tiết Component | PASS: 18/18 tổ hợp = ba component × 1440/390/320px × Light/Dark; bảng Thuộc tính Figma đúng bốn cột; controls chọn tổ hợp nguồn; Do/Don't có fullbox, specimen và asset nạp đúng; Trợ năng chỉ text; product preview vẫn Light. | `details-audit.json`; ảnh `qa-guidelines-*` |
| Không cắt source trên mobile | PASS: specimen bắt đầu trong vùng cuộn; sau cuộn đến cuối vẫn thấy hết cạnh phải. Giữ width nguồn, thay docs wrapper; ảnh cuối đưa scrollLeft về 0. | `details-audit.json`; `qa-playground-final-radio-button-390-light.png`, `qa-playground-final-checkbox-320-dark.png` |
| Foundation | PASS: Color 161 Primitive/20 ramps, 293 Alias/9 bảng; Spacing 13 mức + 7 ngoại lệ, px/rem và binding Table Cell; Typography 77 specimen/21 variable; Logo 177, Icons 2.263 tên/26 nhóm/2 style; Layout ba capture và annotation toggle. Copy/tìm/lọc và tải SVG/PNG mẫu PASS. | `interaction-final-audit.json`; `catalog-baseline.json` / `source-preservation-result.json` |
| Asset tải | PASS: đủ 354 target SVG/PNG của 177 Logo và 4.526 target SVG của Icons; 0 file đích thiếu. Vector/ảnh/manifest khớp baseline. Download qua browser kiểm mẫu, không giả nhận đã click từng file. | `asset-link-audit.json`; `source-preservation-result.json` |
| Nội dung/source | PASS: 17 bài giữ mọi hàng bảng/ID gốc, cập nhật ngày biên tập 26/11; 11 fenced HTML/CSS/JS nguyên byte. 4.962 đường dẫn bảo vệ còn đủ. 20 thay đổi chỉ là Markdown mirror được build sinh lại và **từng file khớp byte với canonical**; không blanket-ignore public/source. Không có asset/helper/export/token/rename-map thay đổi ngoài baseline. | `content-final-audit.json`; `source-preservation-result.json` |
| Rules/README/skill/knowledge | PASS cấu trúc, marker contract, helper lineage, D9/D10 và attribution nguồn; current facts 17 bài/12 route, Checkbox, không TOC. Lịch sử kiểm/Figma giữ ngày riêng. Đã đọc bản Knowledge cuối: 130 observations/17 nhóm tương tác/18 cases đúng phạm vi; tách full suite ban đầu 50/55 khỏi 16 targeted PASS; không nhận là Knowledge Keeper tự chạy runtime. `git diff --check` vùng docs/report PASS. | `AGENTS.md` §5; `website-ui-rules.md` mục cấu trúc duyệt; FE skill; README/guides; `_knowledge/{INDEX,CHANGELOG,topics/website,topics/components}.md` |
| Build/regressions của maker | Website Builder báo build PASS, 31 static routes (gồm route hệ thống; không nhầm với 29 đường dẫn tài liệu); 16 targeted unique tests cuối PASS, bao gồm các failure cũ đã sửa. Verifier không chạy lại build hoặc tự quy kết đã chạy full suite. | Báo cáo Website Builder về Agent Core, 26/11/2026 |

## Failure đã xử lý

1. Heading anchor do `prepare.mjs` thêm khiến regex không bọc Do/Don't và không đổi tên Thuộc tính Figma. Maker sửa xử lý heading, giữ anchor; targeted recheck và 18-case audit PASS.
2. Avatar guideline dùng URL ảnh dành cho code copy. Maker ánh xạ URL trong docs preview; ảnh nguyên bản giữ nguyên, final frame asset check PASS.
3. Playground mobile center một component rộng cố định làm cắt trái Radio. Maker dùng safe centering và vùng cuộn bàn phím của docs, giữ geometry source. Origin/end bounds và ảnh cuối PASS.
4. Verifier sửa chính script kiểm: Windows file URL, số select thay đổi theo bộ component, primitive không có text, Checkbox phải dùng label/Space, Icons label chọn theo combobox. Đây không phải lỗi native source của sản phẩm.

**`interaction-final-audit.json` là kết quả cuối có hiệu lực.** Các FAIL trong `interaction-audit.json` là bằng chứng lượt đầu và đã được `interaction-recheck-audit.json` thay thế; không còn failure mở. `details-audit.json` cuối có đủ 18 PASS và 0 failure. Ảnh `qa-playground-final-*` chụp source tại đầu vùng cuộn; ảnh `qa-playground-recheck-*` có thể ở cuối vùng cuộn sau phép đo.

## Giới hạn và bàn giao

- Đây là kiểm rollout UI/rules theo source local và baseline đã chụp trước task, không phải lần đối chiếu Figma mới. Không xác nhận lại các binding/state/viewport sản phẩm ngoài nguồn cũ.
- Product Light theo D9; docs Dark độc lập. Hover/Focus specimen là ảnh trạng thái từ helper hiện có; optional JavaScript bị CSP chặn trong iframe, native examples được kiểm riêng. Không thêm API/default/version/workflow sản phẩm.
- Draft/in-review/beta và giới hạn Logo/Icon/Layout/component vẫn giữ; PASS website không phát hành thư viện hay phê duyệt dữ liệu sản phẩm. Các dirty changes có trước task được bảo toàn, không coi toàn bộ git diff là thay đổi của rollout này.
- **Demo cleanup ready: YES.** Không còn blocker Source/Rules/UI/Knowledge; recap và attribution cuối đã ghi và kiểm. Agent Core thực hiện dọn đúng thư mục demo đã được người dùng giao; verifier không xóa demo. Preview website chính giữ chạy để review.
