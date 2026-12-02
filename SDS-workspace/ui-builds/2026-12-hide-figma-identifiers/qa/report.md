# Ẩn định danh Figma — QA độc lập, 02/12/2026

**PASS — đã đóng các residual hiện hành trên build57430 (19bài/32staticpages).** Không còn finding mở trong phạm vi kiểm. `aggregate.json` tổng hợp10gate độc lập; kết quả full sweep ban đầu được giữ đúng attribution và các vùng bị ảnh hưởng đã kiểm lại riêng, không tuyên bố clean full60 rerun. Verifier chỉ đọc implementation/source, chỉ ghi `qa/`; không Figma/API, source-data/asset edit, commit/push/deploy.

## Phạm vi thực tế

Navigation hiện có **30 route =19 bài +11 route trống**, gồm Button Group do user thêm sau baseline18/29. Lượt full browser có **60 route/theme observations**:38 cho19bài Light/Dark và22 cho11route trống,246 scan actions. Đã mở source details, từng code tab, kiểm readable text/tooltip title/alt/ARIA/resolved labels/select options, iframe text, catalog search/filter/load-more. SourceFileLinks và Figma href của từng bài được giữ, raw Markdown HTTP khớp file gốc. Có ảnh Typography/Layout/Button/Button Group và Button390/1440 Light/Dark trong `shots/`.

| Gate | Bằng chứng và kết quả hiện tại |
| --- | --- |
| Full route sweep | `ui-sweep-first.json`:60observations/246actions; Radio còn24surface hits ban đầu, không claim clean sweep |
| Radio/search closure | `ui-closure.json`:2Radio L/D cases +8global-search queries,34actions,0residual/error/request failure; panes sạch trong khi clipboard/raw wire values giữ |
| Late typed-context closure | `ui-context-closure.json`:8Avatar/Group/Checkbox/Radio L/D cases,112actions. Avatar imageHash đã ẩn và Avatar/Checkbox giữ câu “khớp Figma1:1”;40hits ở Group CSS comments được kiểm lại/đóng ở gate kế tiếp |
| Final Group CSS closure | `group-css-final.json`:L/D panes0IDs; clipboard vẫn raw provenance, CSS ngoài comments tương đương sau normalize line-end whitespace.4/4checks gồm actualfullregistry giữ ratio/time/HEX/SHA/CSS/productDOMids, knownimageHash được xử lý có ngữ cảnh, current165overlay exact4dbc. Không sửa nativeCSS |
| Independent generated HTML | `generated-html-scan.json`:19HTML,0raw-ID/hash residual,30opaque source references/26typed hashes,0unclassified;2actual ratio-value checks PASS. Scanner này độc lập registry nhưng không thay browser dynamic CSS panes |
| Current Button regression |4cases1440/390 ×L/D,28actual mouse/key snapshots, một root/content/tree; raw Boolean keys vẫn xóa đúng hai glyph và raw clipboard HTML/CSS khớp renderer66b2 trong khi pane được projection.4PASS rows trong `regression-before-box-fixture-correction.json` |
| Other native controls | `regression-controls.json`:Checkbox visible-box toggle, Radio ArrowRight/Space, search keyboard close PASS3/3. Native search firstEscape clears filled query, secondEscape closes; fixture đã sửa kỳ vọng, không sửa app |
| Source preservation | `preservation.json`:4.978 old protected files exact;1Radio exception chỉ bỏ ID khỏi legacy preview caption, khôi phục một substring tái tạo đúng baseline SHA nên CSS/JS/renderRadio khác không đổi.18old MD/16fences/1.044table rows/43Figmahrefs nguyên; thêm34ButtonGroup native/data/assets +1article giữ từ first-seen snapshot |
| Final source export | `final-source-smoke.json`:19raw Markdown +3AI reference files =22HTTP exact-byte checks PASS trên final stable57430 |
| Rules/skill/guides |7current sources trỏ policy chuẩn “Định danh Figma và bản hiển thị”, thay allowance cũ mởID trong SourceDetails; codepane projection tách rawclipboard/source. Rules hashes trong preservation.json; helpercaller audit trong caller-review.json. Knowledge được đồng bộ theo verdict này |

## Findings và giới hạn đã ghi rõ

1. Radio metadata trong HTML pane (data-sa-source/input value) chỉ được alias ở bản hiển thị; cả80variant được map. Raw native CSS/JS/HTML, real DOM IDs/classes/values và clipboard giữ semantics.
2. Avatar Figma imageHash là identity opaque; detector numeric/Variable/Style ban đầu chưa phân loại. Đã bổ sung exact typed-provenance check từ raw Markdown, không dùng blanket40-hex deletion. Hash nguồn và ảnh giữ nguyên.
3. Một lần full-copy base89 đã ghi đè extension map và làm23Group audit references xuất hiện lại. Current165-entry/7.563B overlay SHA `4dbc381213347274dcc35beb0c9a8c2f2d45a1511da2c570130d536fbff3ebbf` được quan sát từ thay đổi concurrent không do team nhận thực hiện, lưu tại `recovery/current-overlay-first-seen.json`. Không claim khôi phục bytewise bản7491B/63479 cũ; bảo toàn current165 và kiểm coverage hiện tại/guard thay vì ghi đè lại.
4. Global bare lookup từng làm mất comparison ratio1:1 ở Avatar/Checkbox. Default text nay tách typed reference, contextual inline-code/provenance table/comment processing. Independent rawMD→19HTML guard kiểm cả residuals và giá trị hợp lệ, không chỉ registry membership.
5. CSS comment Group đã đóng:32exact-comment display mappings được tạo từ nativeCSS/inventory/audit context và chỉ áp bằng sourceScope của Group. L/D actualpane0IDs; clipboard/rawnativeCSS giữ nguyên. Fixture so noncommentCSS ban đầu bắt khác space của blank lines do viewer thêm, đã normalize line-end whitespace; đây không phải sửa app hoặc sửa CSS chức năng.

Các exception hợp lệ: raw snapshot/manifest/Markdown/native clipboard/data attributes và URL href/src có thể giữ trace; UI không in chúng qua code pane/tooltip/ARIA/toast. CSS variables/classes, legitimate product HTML IDs/ref, HEX, px, tỷ lệ và thời gian phải giữ. Không coi every colon pair/opaque checksum là Figma ID. Button Group chỉ được kiểm presentation/preservation trong task này, không phê duyệt completeness của nguồn257variants hoặc biến draft/in-review thành released.

Maker attribution:13targets đầu PASS,3Radio closure PASS,10typed-context targets PASS ở45694 và5scoped-comment targets PASS ở57430; đây là các lượt khác nhau, không gộp thành một clean rerun. Initial canaries dùng detector hẹp đã bỏ sót opaque hash/comments/value substitution; browser/static gates độc lập giữ kết quả thật, không đổi FAIL thành PASS. Logs/raw reports được mirror trong `maker-checkpoint/`. Task token scanner0files/0findings là N/A, không phải token quality PASS. Không kiểm thêm sau khi các gate đã đạt; Knowledge attribution cuối được ghi riêng trong `knowledge-attribution-check.json`.
