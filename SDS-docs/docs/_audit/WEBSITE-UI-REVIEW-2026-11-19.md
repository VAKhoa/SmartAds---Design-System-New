---
title: Review UI website tài liệu SDS
updated: 20/11/2026
status: draft
---

# Review UI website SDS — 19/11/2026

Nguồn: code website hiện tại, AGENTS.md, website-ui-rules.md và snapshot token đang có trong repo. Không đọc/sửa Figma lượt này. MUI Getting Started và shadcn Docs chỉ tham khảo tổ chức tài liệu, progressive disclosure và component composition; không lấy màu/font/nội dung hay thêm package của hai thư viện.

## Áp dụng visual đã duyệt — 20/11/2026

**Cập nhật sau áp dụng, ngày 20/11/2026:** người dùng yêu cầu loại bỏ thanh tab “Tra cứu Foundation theo nhiệm vụ” khỏi toàn website. Yêu cầu này thay thế phần duyệt `FoundationJourney` ở mục 01 bên dưới; bảng ánh xạ và kết quả kiểm cũ được giữ làm lịch sử tại thời điểm áp dụng. Hiện điều hướng nội dung dùng mục lục “Trên trang này”/mục lục bên phải; thẻ tài liệu nguồn và tab Preview/Code vẫn giữ. Lượt gỡ thanh tab được kiểm và báo riêng, không dùng kết quả lịch sử để quy kết cho thay đổi mới.

**Kiểm riêng lượt gỡ thanh tab:** Website Builder báo build PASS30 route và kiểm tập trung **5/5 PASS** (31 giây: bốn bài visual, một UI consistency phủ 14 trang tại 1440/390px × light/dark). Thanh tab không còn trên 14 trang; thẻ nguồn vẫn trước mục lục/nội dung ở sáu Foundation; catalog, bảng dài và Logo Preview giữ hoạt động. Rules Verifier độc lập đang kiểm. Các kết quả này được agent báo về Agent Core; Knowledge Keeper không tự chạy build/trình duyệt.

Người dùng xác nhận: “Ok tôi đồng ý với demo này và bạn hãy áp dụng cho website ... xử lý và xóa bỏ demo ... khi làm xong”. Phần duyệt này áp dụng cho giao diện website tài liệu. Trạng thái `draft`/`beta`, giới hạn nguồn Figma và quyết định token sản phẩm vẫn theo từng bài; duyệt visual không phát hành thư viện component/token.

| Demo đã duyệt | Nơi áp dụng / pattern dùng chung | Giới hạn giữ lại |
| --- | --- | --- |
| 01 — Foundation theo nhiệm vụ | `FoundationJourney` trên sáu route Foundation, liên kết các section có thật theo mục đích, ví dụ, tra cứu, triển khai và nguồn. | Không tạo usage hay section nguồn giả để đủ năm bước; `SourceFileLinks` vẫn ngay dưới title/subtitle, giữ bộ icon file Markdown và không có mũi tên cuối thẻ. |
| 02 — Catalog một điểm bắt đầu | `TokenCatalog` cho Spacing (20 variable nguồn), Typography (21 Text variable), Colors (293 Alias); toolbar search/filter/count của Icons và Logo giữ cùng ngôn ngữ. Token badge nền xám chứa tên Figma 13px và CSS variable 11px, có copy. | Dãy Primitive chỉ hiện bậc/HEX như yêu cầu trước. Tên CSS tra cứu theo `scripts/css-name.mjs`, không phê duyệt API mới; không gộp hai spacing variable cùng slug. |
| 03 — Preview/Code chung | `CodeSnippetTabs` và `SmartAdsLogoPreview` tại `/foundation/logo/`, section `logo-code-preview`. Một component có nguồn với hai variant Light/Dark, cùng HTML/CSS giữa preview và mã copy. | Viewer chỉ đọc với syntax, số dòng, copy, tab bàn phím và xem song song; không gọi là editor/runner. Logo tĩnh không cần JS; điều khiển variant thuộc viewer docs. |
| 04 — Bảng dài và mật độ | `DocsTableControls` dùng cho bảng React/Markdown từ tám hàng, sticky header trong vùng cuộn và lựa chọn Thoáng/Gọn. | Giữ dữ liệu, số cột, min-width, tỷ lệ đặc thù; không thêm toolbar cho bảng ngắn hoặc đổi giá trị thiết kế. |
| 05 — Metadata mở khi cần | `SourceDetails` tiếp tục dùng chung cho ID/binding/nguồn; Token badge ưu tiên tên và giá trị. | Không mất ID trong source Markdown/snapshot; không biến ID thành giá trị dùng trong CSS. |

Logo Light sử dụng các SVG nguồn node `123:497`, export 02/11/2026; Dark node `15828:129796` có asset nguồn nhưng metadata không ghi ngày export riêng. Giữ nhóm native 294.75 × 90px và kích thước nội tại của từng lớp SVG; đây là dùng lại dữ liệu đã xuất, không phải lần kiểm Figma live mới. Website không phụ thuộc đường dẫn hoặc file của demo ngoài repo. Sau kiểm định PASS, Agent Core đã xóa riêng thư mục demo `sds-visual-review` ngoài repo ngày20/11/2026 bằng cách đưa vào Windows Recycle Bin; thao tác gồm35 file, kiểm tra đường dẫn gốc không còn tồn tại. Có thể khôi phục từ Recycle Bin nếu cần.

### Kiểm lượt áp dụng 20/11

- Website Builder báo `npm run build` PASS, 30 route, sau các chỉnh cuối. Lượt Playwright đầy đủ 32/32 của quá trình áp dụng chạy trước các chỉnh cuối về phần mở đầu Spacing, responsive viewer và specificity badge; tách biệt với lượt review 19/11 bên dưới.
- Sau khi thu gọn phần mở đầu Spacing theo mục đích tra cứu và sơ đồ Table Cell có binding, xếp viewer song song thành dọc dưới 1200px và sửa badge Spacing về 13px/11px, Website Builder báo build lại PASS30 và bộ kiểm tập trung cuối **7/7 PASS** (35,8 giây): bốn bài `approved-visual.spec.js`, hai bài Spacing và một bài UI consistency phủ cả 14 trang.
- Bốn bài mới kiểm liên kết hành trình trên sáu trang Foundation/thẻ nguồn, tìm-lọc-copy token và xử lý tên CSS trùng, sticky header/mật độ trên bảng Markdown và React, cùng Logo Preview dùng đúng source/asset ở các độ rộng 1440/1280/960/768/390/320px. Đây là phạm vi kiểm giao diện website docs; không phải xác nhận mọi pixel/state Figma.
- Rules Verifier độc lập báo **PASS**: kiểm trình duyệt 84 tổ hợp (14 trang × 1440/390/320px × light/dark), 14 route trống vẫn không có nội dung; badge13/11 của Spacing/Text/Colors, sticky/mật độ của bảng Markdown Glossary và React Spacing, sáu hành trình Foundation có anchor hợp lệ. Logo Preview khớp HTML copy, cả hai variant tải đủ bốn SVG và giữ hình học rộng220px ở các viewport/theme đã kiểm. Không thấy thay đổi token/asset nguồn hoặc tham chiếu runtime tới demo ngoài repo. 84 là số tổ hợp được verifier kiểm, không phải 84 bài Playwright.
- Các kết quả trên là Website Builder và Rules Verifier báo về Agent Core, không phải lần Knowledge Keeper tự chạy. Agent Core xác nhận đã kiểm đường dẫn tuyệt đối/không phải reparse point rồi đưa riêng thư mục demo35 file vào Recycle Bin; kiểm `ExistsAfter=False`. Những artifact khác ở thư mục cha không nằm trong phạm vi xóa.

## Phạm vi

14 trang có nội dung: Overview, Design System?, Principles, Getting Started, AI Agents, FAQ, Glossary, Resource/Figma, Colors, Typography, Spacing, Layout, Icons và Logo. 14 route trống gồm 11 Components và 3 Patterns được giữ trống. Các trang dùng chung DocsShell, SourceFileLinks và navigation đã có; không cần làm lại shell.

## Lệch đã tìm thấy và xử lý

| Thành phần | Trước | Kết quả |
| --- | --- | --- |
| Table | Markdown radius 8px/padding 13×16; Typography/Spacing radius 9px/padding 13×14; header 13px hoặc 11px. | Một nguồn docs-primitives.css: radius 8px, padding 12×16, header 12px/600, body 13px, cùng hover/theme/focus. Min-width và tỷ lệ cột giữ theo dữ liệu. |
| Token badge | Typography có 13/11; Markdown token chỉ inline code; Spacing badge 12px. | Shared TokenBadge 13/11 cho Typography; Markdown Token/Variable Figma cell dùng cùng class và canonical CSS name; Spacing copy badge 13px, tên nguồn phụ 11px. |
| Chi tiết nguồn | JSX/CSS riêng ở Typography và Spacing; metadata Typography 10px. | Shared SourceDetails; cùng panel và focus, metadata 11px; Markdown dùng cùng class, dữ liệu ID giữ nguyên. |
| Section head | Typography margin 18/padding 14; Spacing margin 24/padding 16. | Shared section header 24/16 và heading 24px/20px. |
| Catalog field / xem thêm / empty | Icons và Logo lặp CSS, padding/radius/font khác nhau. | Shared field 42px, xem thêm 40px, empty state 13px/radius 8px. Preview icon/logo giữ khác biệt theo asset. |
| Test route | Introduction test cũ coi Layout/Icons/Logo là trang rỗng; kiểm icon bắt cả mũi tên trong văn bản. | Cập nhật assertion đúng hiện trạng; icon audit chỉ bắt ký tự dùng như icon trang trí, giữ kiểm SVG Tabler và pseudo-element. |

## Những phần giữ riêng có chủ đích

- Typography specimen phải dùng font/size/line-height gốc; không áp typography docs cho mẫu chữ.
- Dãy Primitive chỉ hiện bậc và HEX theo yêu cầu; không biến lại thành badge/bảng.
- Bảng Color Alias giữ cùng lưới bốn cột; Spacing sáu cột và min-width riêng; bảng glossary ba cột diễn giải không bị ép cùng cấu trúc token.
- Ảnh Layout, overlay và logo giữ tỷ lệ nguồn, các tag Light/Dark mô tả nền preview theo heuristic đã ghi.
- Code có toolbar/tabs giữ cấu trúc vì ý nghĩa khác code Markdown đơn; viewer component dùng `CodeSnippetTabs`, còn snippet không có component thật không tự thêm Preview giả.

## Đề xuất tại mốc review 19/11 — đã duyệt ngày 20/11

Bảng này giữ lý do ban đầu của các đề xuất; phạm vi áp dụng sau duyệt được ghi trong bảng ánh xạ ở đầu báo cáo.

| Ưu tiên | Đề xuất | Lợi ích / giới hạn |
| --- | --- | --- |
| P1 | Đưa search/filter lên đầu các catalog và giữ cùng ngôn ngữ nhãn/count. | Giảm thời gian tra cứu; cần duyệt chi tiết nếu thay bố cục từng catalog. |
| P1 | Giảm trùng phần mở đầu Foundation, ưu tiên “Dùng khi nào → mẫu → token → triển khai → nguồn”. | Dễ đọc theo nhiệm vụ như tài liệu tham khảo; không tự bổ sung usage chưa có bằng chứng Figma. |
| P2 | Dùng một Preview/Code frame chung khi các component sản phẩm bắt đầu có code HTML/CSS/JS. | Cùng công cụ copy và accessibility; hiện 14 route còn trống, không dựng nội dung giả. |
| P2 | Sticky header cục bộ cho bảng rất dài và mật độ hàng tùy loại dữ liệu. | Tốt khi tra token; cần kiểm nested scroll và mobile trước khi áp dụng, không tự thêm toolbar nặng. |
| P2 | Một quy tắc catalog metadata chung và ẩn phần kỹ thuật ít dùng. | Tăng khả năng quét nội dung; giữ source trace để audit. |

Các đề xuất chỉ dành cho website docs; không phát hành token/component mới hoặc thay quy tắc thương hiệu.

## Kiểm tra lịch sử review 19/11

- `npm run build`: PASS, 30 route, gồm Glossary mới.
- `npm run test:e2e`: PASS **32/32** sau shared patterns và sửa specificity badge/metadata; suite bao gồm các bài cũ và bài all-route mới. Hai assertion Introduction cũ được sửa theo route hiện có và phân biệt icon trang trí với ký tự mũi tên trong nội dung.
- Lượt visual phát hiện bảng diễn giải Glossary mobile bị hẹp cột. Đã đặt min-width 560px cho bảng Markdown trong vùng scroll sẵn có (Color Alias vẫn 880px); build lại PASS30 và chạy `tests/docs-ui-consistency.spec.js` PASS **1/1** sau thay đổi cuối. Không chạy lại toàn32 sau thay đổi nhỏ này.
- Regression mới đi qua toàn14 trang có nội dung ở 1440/390px × light/dark; xác nhận source layout, không page overflow, header cùng12px/600/padding12×16, token badge13/11 và metadata ít nhất11px. Các bài Foundation riêng kiểm các viewport từ320 đến1920px, copy/download/keyboard/inspect.
- Đã xem ảnh desktop/mobile: `website/test-results/shared-typography-1440-light.png`, `shared-typography-390-dark.png`, `shared-glossary-1440-light.png`, `shared-glossary-390-dark.png`, cùng ảnh Color/Spacing của suite. Ảnh bảng chụp với scrollLeft=0 để thấy cột đầu. Chữ mẫu Typography, asset logo và ảnh Layout giữ đặc thù.
- Kiểm tự động ở mốc review này phủ route/responsive/theme và tương tác đã có; không tuyên bố đã xác minh mọi state theo Figma hoặc toàn bộ pixel của mọi trang. Các đề xuất tại bảng trên đã được duyệt ngày 20/11; kết quả của lượt áp dụng mới được ghi riêng, không đổi giá trị token nguồn.
