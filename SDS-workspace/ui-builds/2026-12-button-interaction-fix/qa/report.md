# Button — kiểm định 4 browser comments, 01/12/2026

**PASS trong phạm vi task.** Đã đóng lỗi nhiều state-content khi hover/press, khoảng dư bên phải Lưu/Hủy/Do–Don't, và thiếu ngữ cảnh ví dụ. Không còn finding runtime mở. Token scan vẫn có **68 findings**, được chấp nhận có bằng chứng/phân loại, **0 allowlist**; không gọi scan sạch.

Verifier chỉ đọc implementation/source và ghi trong `qa/`. Không gọi Figma/OAuth, sửa sản phẩm/token/snapshot, commit/push/deploy hoặc điều khiển desktop. Preview cuối: http://127.0.0.1:4321/components/button/ .

## Lỗi đã tái hiện và sửa

| Feedback | Trước sửa | Sau sửa và evidence |
| --- | --- | --- |
| Hover/press sinh thêm nội dung | Ở748×966, Playground một DOM button nhưng Default130px → hover260px/2faces → down390px/3faces. Lưu82px → down164px với Hover+Press; focus+Space cũng chồng Focus+Press | Một `.sa-button-content`, một logical label/tree; mutual-exclusive CSS precedence Disable > Press > Focus > Hover > Default. Root/content identity và node counts không tăng. `dynamic-before.json`, `native-dynamics-2ab4.json`, `docs-fix.json`, `final-handoff.json` |
| Dư bên phải Lưu/Hủy | Thay Label nhưng text slot vẫn42px: Lưu ink20/32,297px; Hủy20/31,484px | Text HUG theo glyph; Lưu69,703px và Hủy70,516px rộng, cao48px. Inset20/20px; outer12 + inner8 nguyên nguồn. `geometry-before.json`, `geometry-after.json`, `final-handoff.json` |
| Do/Don't dư khoảng/khó hiểu | OK glyph23,203px trong slot42px, inset20/38,797px; specimen và caption chung chung | Cùng ngữ cảnh biểu mẫu chỉnh sửa: Do “Lưu thay đổi”, Don't “OK” kèm giải thích không rõ lưu hay chỉ đóng. Width132,906/63,203px, inset20/20px; source Light trong docs hai theme. `shots/sa-guideline-*`, `geometry-after.json` |
| Ví dụ thiếu ngữ cảnh | Lưu/Hủy và icon-only chỉ gắn caption nguồn tổng quát | Có scenario chỉnh sửa và vai trò Lưu/Hủy, icon-only có accessible name rõ. Preview/copy/handoff dùng chung overlay và canonical renderer, không coi là workflow SmartAds đã duyệt. `docs-fix.json`, `final-handoff.json` |

Nguyên nhân CSS cũ: show-selector state có specificity cao hơn hide-selector chung, nên các pseudo-class cùng active giữ nhiều face. Playground còn có forced static Default. Nguyên nhân khoảng dư là cố định text width42px khi override, không phải padding gốc. Builder sửa nguồn renderer/recipe; không đổi padding để che lỗi hoặc thêm button/state-copy rời. Catalog tĩnh vẫn dùng đúng selected source tree, không áp tương tác runtime lên mẫu đối chiếu.

## Kiểm định sau sửa

- **Native sâu tại module2ab4:** 7 tổ hợp (Label/Lưu/Hủy/Lưu thay đổi/OK/icon-only/disabled), **71 snapshot** thực mouse hover/down/up/leave, keyboard focus/hover/Space-down/up/Enter/blur. Mỗi bước so geometry, paint, font và mask với static source peer tương ứng, kiểm một content/label, identity/DOM count và hai instance độc lập. Disabled không focus/click. `native-dynamics-2ab4.json`.
- **Final66b2:** xác nhận text của module chỉ khác2ab4 ở hàm chuẩn hóa optionKey; options rỗng/undefined và thứ tự Boolean keys cho cùng HTML/CSS namespace. Sau sửa này **8 viewport/theme cases**748/320/390/1440 × Light/Dark đạt, gồm pointer/key trên Playground/Lưu/icon-only, content count/identity/geometry, SourceFileLinks, PageToc phải, Product Light, caption và mở HTML không tràn. Hai example actual clipboard HTML/CSS khớp canonical/preview; một catalog inert specimen giữ exact state ở pointer bounds, trang giới hạn24 mẫu và tổng3045. `docs-fix.json`, `final-handoff.json`.
- **Handoff66b2 thực:** 5 canonical recipe buttons ×7 hành động = **35 snapshot**; hover/down/up/leave/Space/Enter giữ một content/tree/geometry, native activation đúng3 click/sequence. Tất cả HTML/CSS recipe hiện có trong bundle;40 SVG/font/license dependencies nonempty và exact SHA. Actual Public Sans600 tải ngoài docs, không dựa stylesheet shell. `final-handoff.json`, `shots/handoff-66b2.png`.
- **Nguồn tĩnh được bảo toàn:** SHA toàn input vẫn a489; từng field sets/3045variants/families/variables/layout/assets/slots/proofs/fonts và metadata đều bằng baseline trước sửa. Không rerun toàn3045 static scenes hoặc Figma. Overlay riêng chỉ thay văn cảnh/text slots. `source-preservation-before.json`, `final-handoff.json`.
- **Maker attribution:** build cuối18 bài/31 routes PASS; 10 targets đầu9PASS/1 namespace failure, rồi2 targets gồm corrected control và equivalent-options regression PASS. Không gọi là một lượt clean10/10. Các prototype cũ có fixture encoding error rồi targeted geometry PASS; giữ đúng attribution. Logs/raw reports đã mirror `maker-checkpoint/`.

## Token review hiện tại

`token-review.json` chấp nhận có công khai toàn68 findings = **15 A/B definitions +46 observed fallbacks +6 demo host +1 parser false positive**,0 allowlist. Trong46 fallback có31 occurrence gate E,10 NOT_FOUND và5 UNBOUND. Đã độc lập map CSS class/condition về canonical logical node, đúng source state peer, raw style/asset binding; từng literal khớp observed source. Không tự chuyển sang token được scanner gợi ý vì trùng màu. Gate E/remote/unbound vẫn là giới hạn nguồn, không được nâng thành token chuẩn đã phê duyệt. Scanner `#NaNNaNff` là regex đọc template rgba JavaScript; CSS render thực hữu hạn. Old50 findings thuộc bundle trước, chỉ là lịch sử.

## Hash và giới hạn

- Source: `a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580`.
- Overlay: `8e002e202a6255e38e70518d8193507d002c9c6561e638fdd5051cfb23d76413`.
- Renderer cuối: `66b20743b9fbe935e31f9470ead853d34120f3497f203999754aaa4acd98d229`.
- Handoff HTML/CSS: `e180dc4c2e6472ea8fc5ec3e0540ba5599898e54256538e44706c43d222d977e` / `28c21ea55d6795ee59b14bcd1f7ef8b07fa6f2d159f9fde1444dadccaa73c27a`.

Bản kiểm3045 static scenes trước chứng minh hình học tĩnh trong ngưỡng, đã bỏ sót concurrent pseudo-states và auto-width của label override; không mô tả nó là QA tương tác toàn diện. Lượt này kiểm các representative tuples và đường code chung, không khẳng định đã chạy tương tác mọi3045 variant. Matrix source/data không đổi. Button vẫn in-review, Product Light/0package phát hành; docs responsive không phê duyệt breakpoint sản phẩm. Inert catalog cố ý không nhận click; fixture dùng pointer tại bounds thay vì đòi activation. Các ảnh/run giữa lúc rebuild và assertion hover inert cũ chỉ là interim, không thay kết quả cuối.

Knowledge/content attribution cuối đã đọc và PASS: INDEX, CHANGELOG, topics components/website và source/DIAGNOSIS phân biệt35 snapshots của5enabled recipes với Disabled/deep71 tại2ab4; final66b2 chỉ đổi optionKey đã được đối chiếu. Số68 findings, source dates27/30, biên tập01/12, in-review/ProductLight/0package và ownership Maker/Verifier đều đúng. `knowledge-attribution-check.json` giữ5file hashes, không có finding mở. Không chạy thêm test sau khi các gate đã đạt.
