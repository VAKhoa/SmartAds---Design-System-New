# Quy tắc giao diện website SDS Docs

File này áp dụng cho **website tài liệu** trong `SDS-docs/website/`. Đây là quy tắc triển khai của website đang có, không phải bộ token hay component SDS đã phát hành cho sản phẩm SmartAds. Đọc cùng `SDS-docs/content/rules/SDS-rules.md` trước khi thêm hoặc sửa UI. Các giá trị ở đây mô tả quyết định hiện tại của website; khi người dùng gửi node Figma mới và yêu cầu đổi thiết kế, đối chiếu node đó rồi cập nhật code và quy tắc liên quan.


## Cấu trúc nội dung đã duyệt — 26/11/2026

Nguồn phê duyệt: brief `SDS-workspace/ui-builds/2026-11-approved-docs-structure/brief.md`, ghi lời duyệt **“Áp dụng cả UI website”** sau demo R2/R3. Quy tắc này thay cấu trúc 7 khối và các hướng dẫn mục lục cũ khi mâu thuẫn; không đổi trạng thái bài hoặc phê duyệt dữ liệu sản phẩm.

### Khung chung mọi trang

- Title/subtitle ngắn → **SourceFileLinks gốc** → nội dung phù hợp loại trang. Giữ eyebrow “Tài liệu nguồn”, help, icon/card và “Mở file Markdown”; không outer box/arrow tự dựng. Card chính lấy từ Markdown của bài; route chưa có bài không dựng nguồn giả.
- Không metadata strip, Foundation Journey hoặc section API. Status/tag giữ dữ liệu hiện có, không dựng thành hàng metadata mới.
- **Mục lục trang “On this page”** (cập nhật 27/11/2026 theo lời duyệt người dùng; thay quy định “không TOC” ngày 26/11/2026): `PageToc` trong `DocsShell` sinh cây tự động từ H2 (nút cha) và H3 (nút con, thụt lề) đang hiển thị của bài; bỏ qua heading trong card/catalog lồng (`article` con, `li`, `figure`), `details` chi tiết nguồn, preview iframe, khối SourceFileLinks, title và điều hướng. Heading dùng id sẵn có (Markdown sinh từ `prepare.mjs`); thiếu id thì sinh slug cùng quy tắc (bỏ dấu tiếng Việt, `đ` → `d`, thêm `-1`, `-2` khi trùng). Chỉ render khi bài có **≥2** mục H2/H3; ít hơn thì không render và layout không chừa cột. Chi tiết vị trí, hành vi và trạng thái: mục **Mục lục trang (On this page)** bên dưới.
- Mỗi khối tối đa một câu dẫn; ưu tiên mẫu, bảng và hành động. Ngày nguồn, ngữ cảnh binding và ngoại lệ hữu ích có thể đặt trong chi tiết nguồn; định danh kỹ thuật chỉ giữ ở dữ liệu truy vết không hiển thị theo mục “Định danh Figma và bản hiển thị”. Không xóa audit để làm bài ngắn.
- Dùng chung hierarchy typography, table, token badge, code tabs, copy/feedback, controls và source details. Khác loại dữ liệu được giữ geometry riêng.

### Component: sáu khối

| Khối | Nội dung |
| --- | --- |
| 1 · Header/source | H1, mô tả ngắn, SourceFileLinks gốc; Quick Usage lấy mã thật nếu có, không tạo default/version/package. |
| 2 · Playground | Một box theo mục “Playground”: preview và thuộc tính ở trên, mã HTML/CSS/JavaScript và “Copy code” ở dưới; cùng một source. |
| 3 · Biến thể | Matrix và states có nguồn → bảng Thuộc tính Figma → Ví dụ thực tế với caption “Ví dụ minh họa”, Preview/HTML/Copy khớp nhau. |
| 4 · Cấu tạo & token | Anatomy đánh số khi có dữ liệu; số đo px/rem (cơ sở 16px); mapping Vai trò / Component Token / Semantic Token / Giá trị. Tier không có ghi —. |
| 5 · Hướng dẫn dùng | Khi dùng/không dùng; Nên/Không nên là hai box đầy đủ nền, viền, padding, màu xanh/đỏ theo vai trò, tiêu đề chữ và mẫu trực quan. |
| 6 · Trợ năng | Text ngắn về nhãn, mô tả, focus/bàn phím và lý do chưa khả dụng; không bảng ARIA/API/contrast hoặc tuyên bố đạt WCAG. |

Bảng **Thuộc tính** chỉ có Thuộc tính / Bộ áp dụng / Giá trị / Mô tả; giữ exact tên Figma. Không thêm default API, native attributes/events hoặc props framework dưới tên khác. Chi tiết tích hợp vẫn được lưu ở Markdown nguồn.

| Loại component | Viewer tài liệu | Điều kiện |
| --- | --- | --- |
| Atomic | `layoutMode: 'split-theme'` | Light/Dark song song chỉ render mode có nguồn. |
| Form Control | `layoutMode: 'split-theme'` | Validation Default/Error/Success/Disabled chỉ khi nguồn có; không đồng nhất validation với hover/focus. |
| Overlay / Complex | `layoutMode: 'toggle-theme'`; Viewport; Trigger hoặc Inline Preview | Cô lập preview để không che Controls; viewport viewer không thành breakpoint sản phẩm. |

Product Light theo D9; theme dark của website không tạo Dark sản phẩm. Thiếu nguồn ghi ngắn, không tạo state/tổ hợp mới. Giá trị mở đầu của viewer không phải default API/Figma. Matrix/Playground giữ text, SVG, màu, geometry và ngoại lệ nguồn. Chỉ ví dụ có caption được đổi text slots theo ngữ cảnh generic; không gọi đó là workflow SmartAds đã triển khai. Preview/HTML/Copy phải cùng text, checked, disabled, ID/name và tên truy cập.

### Foundation và các nhóm khác

Trình tự có điều kiện: giới thiệu ngắn → specimen/catalog/dữ liệu chính → cách dùng → chi tiết nguồn. Không ép Foundation vào sáu khối Component. Color giữ ramps/Primitive/Alias/contrast/gradient; Spacing giữ scale, px–rem và Table Cell; Typography giữ font/specimen/styles; Logo/Icon giữ tìm/lọc/copy/tải và asset nguồn; Layout giữ captures/annotation cùng giới hạn viewport và số đo. Không bỏ đặc thù để làm các trang giống hệt nhau.

Introduction, FAQ, Glossary và Resource dùng khung chung và copy gọn theo nhiệm vụ; không bịa Playground, props hoặc ARIA. FAQ giữ các câu hỏi; Glossary giữ thuật ngữ Product Design và các hàng tra cứu. Resource có Markdown chính, còn danh mục file vẫn từ JSON.

### Contract Markdown ↔ viewer

- Sau H2 `Playground`: `<!-- sds-playground -->`; sau H2 `Biến thể`: `<!-- sds-variants -->`; sau H3 `Ví dụ thực tế`: `<!-- sds-examples -->`.
- Date Picker chia catalog thành ba nhóm hiển thị riêng: `sds-variants` cho 11 trigger, `sds-date-picker-panels` cho 10 panel, `sds-date-picker-cells` cho 14 cell. Giữ cùng inventory 35 và source native cho preview/copy; không lặp toàn bộ catalog ở từng marker hoặc chỉ để primitive trong dropdown mặc định ẩn.
- Khối cuối `Chi tiết nguồn` có `<!-- sds-component-source -->`. FE không render lặp code nguồn trong body chính; helper đọc **toàn bộ Markdown**. Mọi chi tiết nguồn vẫn mở được qua file Markdown gốc.
- Avatar/Checkbox giữ nguyên fenced `html`, `css`, `js`, đúng thứ tự và nội dung; không thêm fence trước chúng làm sai parser. Không bọc các fence nguồn trong HTML details. Không hardcode vị trí viewer theo heading “Bốn/Hai component set”.
- Giữ marker catalog Foundation (đặc biệt `<!-- smartads-color-primitives -->`), bảng nguồn và anchor còn được consumer sử dụng; phối hợp content/FE trước khi đổi.


## Playground

**Người dùng duyệt ngày 03/12/2026.** Áp dụng cho section Playground của mọi trang component đang có (Button, Button Group, Alert, Avatar, Checkbox, Radio Button, Date Picker) và **mọi trang component mới**. Trang mới dùng `ComponentPlayground` → `PlaygroundBox`, không dựng viewer riêng, và được thêm vào danh sách trang của `tests/playground.spec.js`. Khung “Ví dụ thực tế” và các viewer khác không thuộc quy tắc này.

- **Một box, rộng 100% cột nội dung.** Đầu box: tên mẫu; icon “Phát lại” (chỉ trang có hành vi cần chạy lại, có `aria-label` và tooltip). Không có thanh tab Preview ở đầu và không có nút “Xem song song / Xem từng tab”.
- **Hàng trên:** preview chiếm phần lớn bên trái; thuộc tính bên phải trong box (cột 280px), mỗi dòng gồm nhãn và select, có đường kẻ ngăn; cột cuộn riêng khi dài. Cao tối thiểu 360px, cao hơn khi mẫu cần.
- **Từ 768px trở xuống:** thuộc tính chuyển xuống dưới preview (cao tối đa 360px, cuộn trong).
- **Cuối box là vùng mã:** tab HTML / CSS / JavaScript (mũi tên, Home, End chuyển tab) và **một** nút “Copy code” cho tab đang mở. Vùng mã nền xám, **cao cố định 240px**, cuộn bên trong, không làm trang cuộn ngang. Kết quả sao chép báo bằng vùng `aria-live`.
- **Mã viết như mã của Dev:** thụt lề 2 khoảng trắng; HTML mỗi phần tử con một dòng, thẻ dài tách mỗi thuộc tính một dòng (phần tử trộn chữ với thẻ con giữ trên một dòng để không đổi khoảng trắng hiển thị); CSS mỗi khai báo một dòng; JavaScript giữ định dạng nguồn. Chỉ định dạng ở bản hiển thị và sao chép (`src/lib/code-format.js`); không sửa file native. Mã đổi theo thuộc tính đang chọn.
- **“Copy code” sao chép đúng nội dung đang hiển thị:** đã định dạng và đã qua lớp che định danh (mục dưới); preview và source native vẫn giữ nguyên hook nguồn.
- Giữ nhãn xác minh, ghi chú nguồn, link Figma, theme sản phẩm Light, nhãn cho mọi select và focus nhìn thấy được.

## Căn giữa component trong preview

**Người dùng yêu cầu ngày 03/12/2026.** Áp dụng cho vùng preview của Playground/workbench, ví dụ và catalog ở mọi trang component hiện có và mới; dùng wrapper chung của viewer, giữ bố cục Playground và vùng mã theo mục trên.

- Mẫu vừa vùng xem được căn giữa theo cả chiều ngang và chiều dọc. Tính theo toàn bộ footprint hiển thị, gồm panel đang mở, không chỉ kích thước trigger hoặc frame gốc có nội dung tràn.
- Mẫu rộng hoặc cao hơn vùng xem giữ nguyên kích thước nguồn và có vùng cuộn focus được; cạnh trái, cạnh trên và phần cuối nội dung đều phải tới được bằng cuộn/bàn phím. Chỉ căn giữa ở trục còn đủ chỗ; không tạo offset âm làm mất nội dung khi quá khổ.
- Chỉ điều chỉnh wrapper/body của tài liệu preview; không đổi căn lề, thứ tự icon, khoảng cách, kích thước hoặc bố cục bên trong component sản phẩm. State và source native vẫn theo Figma. Theme Light/Dark của docs không thay mode sản phẩm.
- Kiểm cả mẫu đóng/mở và mẫu nhỏ/quá khổ, ở viewport rộng/hẹp; không dùng ảnh screenshot làm component hoặc scale mẫu để giả căn giữa.

## Định danh Figma và bản hiển thị

**Quy tắc chuẩn từ 01/12/2026 theo yêu cầu người dùng, áp dụng toàn website hiện có và nội dung mới.** Quy tắc này thay mọi hướng dẫn cũ cho phép người đọc mở định danh Figma trong `SourceDetails`.

- Không render định danh node, component, variant, variable, style, collection hoặc file Figma, kể cả chuỗi `VariableID`, `StyleID`, mã nguồn dạng số/cặp số, UUID/hash và hậu tố property-key nội bộ `#123:456`. Phạm vi gồm prose, heading, bảng, caption, nút/controls, tooltip/title, accessible name, search/result, details đang mở, iframe và code pane hiển thị. Không chuyển ID vào details hoặc chỉ dùng CSS che chữ.
- Giữ tên token Figma dễ hiểu, tên CSS variable/class, giá trị màu/kích thước/tỷ lệ/thời gian, state và tên thuộc tính hữu ích. Nhãn property chỉ bỏ hậu tố định danh nội bộ; raw key dùng cho binding không đổi. DOM/HTML id và reference thực sự phục vụ component vẫn được giữ; không coi mọi số hoặc chuỗi trông giống ID là định danh Figma.
- Giữ nguyên đầy đủ Figma href, kể cả node-id trong URL, để mở đúng thiết kế; nhãn link dùng tên thiết kế hoặc vai trò dễ đọc. Giữ khối Tài liệu nguồn, SourceFileLinks và link Markdown gốc. URL hoặc data attribute không hiển thị được phép chứa định danh truy vết.
- Snapshot, manifest, Markdown gốc, comment và source audit được giữ raw IDs cho AI/kiểm chứng. Bản render FE phải có projection theo ngữ nghĩa, tách rõ display label và raw source key/ref. Không sửa hàng loạt source tables, code fences, dữ liệu compiler/parser hoặc generated outputs chỉ để che ID.
- Preview và code bàn giao phải cùng hành vi/style/asset. Code pane dùng display projection không in metadata Figma; clipboard, download và native source được giữ audit attributes/wire keys phục vụ AI/debug hoặc runtime (riêng “Copy code” của Playground chép đúng bản hiển thị, xem mục “Playground”). Không buộc pane và raw clipboard giống nhau từng byte, không ép strip thuộc tính native; giữ selector, DOM reference và mã chức năng thật. Không in raw source key/ID trong feedback copy, toast, tooltip, thông báo lỗi, empty state hoặc fallback text. Không xóa vector, asset, giá trị hay đổi token để đáp ứng quy tắc này.
- Viết hướng dẫn tra cứu theo tên token/style/component, thuộc tính, giá trị và link thiết kế. Kiểm toàn bộ route có bài ở light/dark, mở details/code tabs và các kết quả tìm kiếm; kiểm text, tooltip, accessible names và iframe. Không yêu cầu raw source/URL mất ID hoặc biến route trống thành bài mới.

## Thứ tự nguồn khi làm UI

Website giữ Next.js/React và cấu trúc đã duyệt trong file này. Code component sản phẩm từ Figma, snippet copy và handoff phải là HTML/CSS/JavaScript thuần theo [component-code-rules.md](component-code-rules.md). Quy tắc màu/font/icon của docs không tự áp dụng cho component sản phẩm; preview phải chạy source component được bàn giao.

1. Yêu cầu mới nhất của người dùng và node Figma cụ thể được giao cho màn/component đó.
2. Figma SmartAds Design System trong `SDS-docs/ds.config.json` cho variable, style và asset thương hiệu. `SDS-docs/variable-figma-export/` chỉ là snapshot ngày 02/11/2026; kiểm tra Figma hiện tại khi cần khẳng định giá trị mới.
3. Quy tắc dự án `SDS-docs/content/rules/SDS-rules.md` và các quyết định đã duyệt. D1 là tiền tố `sa`; D4 đã chọn thang tên cỡ chữ theo số px nhưng chưa áp dụng vào Figma. D2, D5–D8 và phần còn lại của D3 vẫn mở; không tự biến đề xuất thành quy tắc sản phẩm.
4. Các pattern website đang dùng trong `src/components/`, `src/styles/globals.css` và `src/styles/figma-resources.css`. Nếu Figma không quy định một chi tiết, dùng pattern hiện có và nói rõ phần suy luận.

Không lấy giá trị màu, font hoặc nội dung thương hiệu từ website mẫu. Không chỉnh tay `src/styles/figma.generated.css`, `src/data/*.generated.json`, `.next/` hoặc `out/`. Với một giá trị mới từ Figma, lưu node/variable/style ID trong source audit hoặc metadata không hiển thị để truy vết; bản trình bày theo mục “Định danh Figma và bản hiển thị”. Các biến `--sa-docs-*` và `--sa-resource-*` chỉ dành cho website docs; không gọi chúng là token sản phẩm SDS.

## Bố cục đầu trang và tài liệu nguồn

- Mọi route **đã có nội dung** trong Introduction, Foundation và Resource dùng cùng `.sa-page-toolbar`, `.sa-title-block` (title, trạng thái và subtitle), rồi đặt một khối `SourceFileLinks` ngay sau title/subtitle, trước nội dung chính. Giữ cùng heading “Tài liệu nguồn”, card, khoảng cách, light/dark và thứ tự trên desktop/mobile. Route chưa có bài chính tiếp tục để trống, không tạo card nguồn giả.
- `DocsShell` tự lấy file Markdown chính từ `document.file` và `document.sourceHref`. Trang AI Agents đặt file bài chính trước ba file tham chiếu bổ sung. Typography và Spacing dùng cùng khối nguồn của shell, không thêm link Markdown thứ hai trong nội dung.
- Resource / Figma có file chính `content/pages/resource/figma.md` cho title, subtitle và hướng dẫn; danh sách thẻ Figma vẫn lấy từ `website/src/data/figma-files.json`. Khi tạo trang mới, thêm đúng một Markdown nguồn chính và để script prepare sinh URL `/source/docs/...`; không sửa bản sao trong `public/source/`.
- Giữ bộ SVG icon file Markdown hiện có (sheet, corner và code; đúng variant light/dark) trong thẻ nguồn. Không thay bằng chữ `.md` hoặc thêm mũi tên ở cuối thẻ. Đây là yêu cầu được giữ khi áp dụng visual đã duyệt ngày 20/11/2026.

## Typography

| Thuộc tính | Quy tắc website |
| --- | --- |
| Font family | Chỉ dùng Public Sans; file font cục bộ và license ở `public/fonts/public-sans/`, khai báo trong `src/styles/public-sans.css`. Code, phím tắt và nút cũng dùng font này. |
| Font weight | Chỉ dùng `400`, `500`, `600`, `700`, đúng bốn weight có file font normal/italic cục bộ. Body thường `400`; điều khiển/chú thích nhấn nhẹ `500`; heading, tên card, nhãn nhóm và mục cần nhấn `600`; tiêu đề trang/header thương hiệu `700` khi pattern hiện tại yêu cầu. Không dùng `550` hay `650`. |
| Cỡ chữ body content | Chọn trong dãy `11, 12, 13, 14, 16, 18, 20, 24, 28, 32px`. Bài viết thường `16px`; H2 `24px` desktop, `20px` mobile; H3 `18px`; tiêu đề trang `32px` desktop, `28px` mobile. Cỡ nhỏ chỉ dùng cho metadata, bảng, code hoặc nhãn. |
| Line-height | Nội dung trong `.sa-main` là `200%`; header, sidebar và điều hướng ngoài nội dung là `120%`. Giữ các giá trị này khi thêm thành phần mới. |
| Màu chữ | Chữ đen chính light `#1F1F1F`; chữ menu dark `#FAFAFA`. Các mức chữ phụ và link lấy từ biến theme đang dùng; không đổi tất cả chữ phụ thành màu chính. |

Thang cỡ chữ trên là quy ước **website docs**, không thay các text style gốc trong Figma. Không thêm cỡ `15`, `21`, `23px` hoặc weight trung gian để sửa một trang đơn lẻ. Nếu node Figma mới yêu cầu ngoại lệ, ghi rõ nguồn và phạm vi ngoại lệ trước khi áp dụng.

## Màu và theme

Ưu tiên biến Figma đã được sinh trong `figma.generated.css`, sau đó dùng biến ngữ nghĩa của website trong `globals.css` hoặc `figma-resources.css`. Khi một màu xuất hiện ở nhiều thành phần, đặt một biến có tên theo **vai trò**, không lặp hex ở từng selector. Giữ light/dark cùng một vai trò để đổi mode nhất quán.

| Vai trò hiện có | Light | Dark | Nơi kiểm tra |
| --- | --- | --- | --- |
| Nền body/header | `#FFFFFF` | `#09090A` | `--sa-docs-bg` và header. |
| Primary cho chữ/link/viền/focus | `#048845` | `#8CC8A9` | `--sa-docs-primary`; dark lấy Figma primitive `color/primary/200`, `VariableID:6:25`. |
| Nền nút primary / chữ trên nền | `#048845` / `#FFFFFF` | `#57AF82` / `#09090A` | `--sa-docs-primary-fill` / `--sa-docs-on-primary-fill`; dark fill lấy `color/primary/300`, `VariableID:6:26`. |
| Tiêu đề nhóm sidebar | `#737373` | `#A1A1A1` | `.sa-sidebar-heading`. |
| Chữ mục sidebar | `#1F1F1F` | `#FAFAFA` | `.sa-nav-list a`, `.sa-resource-link`. |
| Mục sidebar hover/selected | `#F4F4F4` | `#1F1F22` | State của menu. |
| Tag sidebar: nền / viền / chữ | Xem mục **Tag sidebar** | Xem mục **Tag sidebar** | `.sa-nav-tag[data-tag]` trong `sidebar-tags.css`. |
| Viền header/sidebar | Theo `--sa-docs-border` | `#222222` | Hai đường chia bố cục. |
| Nút chuyển trang: nền/chữ | `#F5F5F5` / `#171717` | `#262626` / `#FAFAFA` | Nút ở toolbar và cuối bài. |
| Nút GitHub: nền/chữ | `#000000` / `#FFFFFF` | `#FFFFFF` / `#1F1F1F` | Header; icon SVG theo mode từ Figma. |

Nút **GitHub MingCute** trong sơ đồ kết nối của Foundation / Icons dùng cùng nền/chữ, kích thước 36px, icon GitHub theo mode và trạng thái hover/active như nút GitHub ở header. Giữ nhãn “GitHub MingCute” hiển thị cả trên mobile để phân biệt với nút GitHub của repository SDS ở header. Sơ đồ ba bước là minh họa quy trình GitHub → gói SVG → asset SmartAds của website tài liệu, không phải component sản phẩm hay frame Figma.

Dark mode dùng vai trò riêng cho chữ/link/focus và nền nút đầy để giữ tương phản; không dùng cùng một màu cho cả hai vai trò. Các màu khác của panel, chữ phụ, border và thẻ Resource đã có biến `--sa-docs-*` hoặc `--sa-resource-*`; xem selector hiện hành trước khi thêm màu mới. Màu dark của trang docs có thể khác giá trị Base trong snapshot Figma vì đây là quyết định UI của website. Không sửa snapshot để làm cho nó khớp website.

## Tag sidebar

Mục menu sidebar có **tag trạng thái** nhỏ (pill, chỉ chữ, không icon) cạnh tên tab, hiển thị ở sidebar desktop và menu mobile. Tag nói trạng thái của **tab trong menu**; khác `status` ở tiêu đề trang (Bản nháp, Chờ duyệt, Beta, Ổn định), giữ nguyên và độc lập.

- **Bốn loại** (nguồn chữ, giá trị hợp lệ và mặc định: `src/lib/sidebar-tags.js`): `in-review` hiển thị **In Review** (vàng), `beta` hiển thị **BETA** (xanh dương), `new` hiển thị **New** (xanh lá), `error` hiển thị **Error** (đỏ danger).
- **Chỉ In Review đang được dùng.** Mọi tab đã có bài (19 tab: Getting Started 7, Figma file, Foundation 6, Components 5 gồm Avatar, Checkbox, Radio Button, Button, Button Group) có tag In Review. Tab chưa có bài (Badge, Card, Input…) không có tag. BETA, New, Error đã có style và logic nhưng chỉ gắn khi người dùng yêu cầu cụ thể cho từng tab; không tự gắn.
- **Dữ liệu:** trường `tag` tùy chọn trong frontmatter bài (`in-review`, `beta`, `new`, `error`). Thiếu `tag` thì `prepare.mjs` ghi `in-review`; giá trị khác làm `prepare` báo lỗi. Sidebar đọc `src/data/sidebar-tags.generated.json` (file sinh, không sửa tay).
- **Vị trí và kích thước:** tag nằm cuối hàng, căn giữa theo chiều dọc, cách mép phải `10px`, chữ `11px` weight 500, padding `2px 6px`, viền `1px`, bo tròn theo `--sa-radius-lg`, cao tối đa `20px` nên hàng giữ `32px` desktop và `44px` mobile. Link dành `84px` bên phải cho tag; tag không đè chữ và không làm sidebar `240px` tràn ngang.
- **Cấu trúc và truy cập:** tag là phần tử anh em của link (không nằm trong thẻ `a`), `aria-hidden`, không nhận chuột (bấm vào tag là bấm link). Link giữ tên truy cập là tên tab (ví dụ "Avatar") và có `aria-describedby` trỏ tới tag nên trình đọc màn hình đọc thêm trạng thái ("In Review"). Id tag có tiền tố `desktop` hoặc `menu` để không trùng giữa sidebar và menu mobile.
- **Màu:** lấy từ token SDS qua gate A/B, tên CSS theo `scripts/css-name.mjs`, khai báo trong `scripts/theme-tokens.mjs` để `figma.generated.css` sinh ra. Không thêm hex mới, không dùng `color/gray/*`.

| Tag | Light: nền / viền / chữ | Dark: nền / viền / chữ |
| --- | --- | --- |
| In Review | `color/yellow/50` `#FFF7E8` / `color/yellow/200` `#FDD993` / `color/neutral/950` `#1F1F1F` | `color/opacity/yellow/10` / `color/yellow/600` `#E49D12` / `color/yellow/100` `#FDE6B6` |
| BETA | `color/blue/50` `#ECEFFE` / `color/blue/200` `#A6B7F8` / `color/neutral/950` | `color/opacity/blue/10` / `color/blue/400` `#6482F3` / `color/blue/100` `#C3CFFA` |
| New | `color/green/50` `#ECFFEA` / `color/green/200` `#99D194` / `color/neutral/950` | `color/opacity/green/8` / `color/green/500` `#229A16` / `color/green/100` `#BAE0B7` |
| Error | `surface/danger-muted` `#FCECEB` / `border/error-muted` `#F2A6A1` / `color/neutral/950` | `color/opacity/red/10` / `border/error` `#E33E32` (Light và Dark cùng trỏ `color/red light/500`) / `color/base/white` `#FFFFFF` |

**Vì sao chọn các token này (25/11/2026, snapshot `variable-figma-export/` 02/11/2026, gate theo `tokens/generated/tokens.json`):**

- **Chữ Light** dùng `color/neutral/950` (gate A) cho cả 4 tag: token trung tính, đạt `14.39` đến `15.74` trên cả 4 nền, thống nhất một màu chữ. Chữ theo màu chỉ đạt `4.5:1` ở bậc đậm hơn: `color/yellow/800` `5.30`, `color/green/700` `6.20`, `color/blue/600` `5.04`, `color/red light/700` `6.32` trên nền bậc 50 tương ứng; bậc 500 đến 600 thấp (`color/yellow/600` `2.16`, `color/green/600` `4.16`, `color/red light/500` `3.67`, `color/red light/600` `4.31`). Trong các bậc đậm đạt tương phản, chỉ `color/blue/600` qua gate (B); `color/yellow/800`, `color/green/700` là gate E (orphan), `color/red light/700` gate E (orphan, naming). Muốn đổi chữ sang màu phải chọn lại token qua gate và đo lại.
- **In Review, BETA, New dùng Base** (`color/yellow|blue|green/*`, `color/opacity/*`), theo tiền lệ màu website docs. Không dùng Semantic nhóm vàng/warning vì mode Dark của Alias đảo vai: `surface/warning-muted` Dark trỏ `color/green/900` `#0E4109` (cả `surface/warning` Dark cũng trỏ `color/green/500`), nên không dùng được cho tag vàng trong theme dark.
- **Error dùng Semantic ở chỗ cần.** Mọi `color/red light/*` (Base đỏ) là gate E (naming), nên nền Light là `surface/danger-muted` (gate B) và viền Light `border/error-muted` (gate B); viền Dark là `border/error` (gate B), giá trị Dark của Alias này bằng Light (`#E33E32`, trỏ `color/red light/500` còn tồn tại, không alias treo). Đây là token Alias duy nhất tag dùng ở theme dark; các tag khác ở Dark chỉ dùng Base. Chữ Dark là `color/base/white` (gate A) vì không có token chữ đỏ nhạt nào qua gate (`color/red light/100` gate E; `border/error-disable`, `component/icon/common/danger-disable` sai vai trò). Không dùng token Button (`component/button/*`) cho tag: sai vai trò và giá trị Dark của `component/button/border/danger/*` từng trỏ `color/red dark/*` đã xóa.
- **Tương phản** (WCAG 2.x, đo 25/11/2026). Light: nền đặc, chữ/nền In Review `15.48`, BETA `14.40`, New `15.74`, Error `14.39`. Dark: ghép alpha thật của nền (`#FAAD141A` = `26/255`, `#3D63F01A` = `26/255`, `#229A1614` = `20/255`, `#E33E321A` = `26/255`, không làm tròn giữa chừng) lên nền sidebar `#09090A` và nền hover/selected `#1F1F22`; chữ/nền In Review `14.11`/`11.03`, BETA `12.07`/`9.73`, New `12.87`/`10.36`, Error `18.58`/`15.04` (nền sidebar / nền hover). Viền Dark so với nền tag đã ghép: In Review `7.50`/`5.86`, BETA `5.34`/`4.31`, New `5.08`/`4.09`, Error `4.42`/`3.58`; viền là trang trí nhưng giữ tối thiểu `3:1` (BETA đổi `color/blue/600` sang `color/blue/400`, New đổi `color/green/600` sang `color/green/500`, vì bậc cũ chỉ `2.60` và `3.46` trên nền hover). Viền Light (bậc 200 trên nền trắng) thấp hơn `3:1`, chỉ trang trí; chữ mới là thông tin. Test `tests/sidebar-tags.spec.js` kiểm lại từ màu computed: chữ tối thiểu `4.5:1` ở cả hai theme, viền Dark tối thiểu `3:1`. Trình duyệt trả alpha computed đã làm tròn (`0.1`, `0.08`) nên số test in ra cao hơn số trên khoảng `0.01` đến `0.05` (vd In Review Dark `14.16`/`11.07`); số trên là số chuẩn.
- **State:** tag giữ màu riêng ở rest, hover và selected của link (nền link đổi `#F4F4F4` Light, `#1F1F22` Dark); focus-visible của link giữ nguyên. Kiểm cả Light và Dark, sidebar desktop và menu mobile, ở `1440`, `768`, `390`, `320px` không tràn ngang.
- **Thêm loại tag hoặc đổi màu:** sửa `sidebar-tags.js`, `sidebar-tags.css`, `theme-tokens.mjs`, bảng trên và `tests/sidebar-tags.spec.js` cùng lúc. Màu phải là token qua gate A/B và đạt `4.5:1`; token thiếu thì ghi `needs-value`, không tự tạo giá trị.

## Khoảng cách, kích thước và bố cục

- Dùng spacing Figma đã xuất (`4`, `8`, `12`, `20px`) khi phù hợp. Với layout docs, ưu tiên các khoảng cách đang lặp lại (`16`, `24`, `32px`) trước khi tạo mức mới. Một thông số đặc thù của node Figma, logo hoặc một component có thể khác; ghi nguồn khi thêm.
- Trang Foundation / Spacing dùng bộ tên numeric `--sa-space-*` đã được duyệt cho website docs, đối chiếu 13 giá trị chính với collection `Spacing` trong snapshot ngày 02/11/2026. Đây chưa phải token package sản phẩm; giữ riêng các giá trị Figma ngoài bảng chính và không gộp `spacing/lg (Base)` 16px với `spacing/lg` 18px. Mọi kích thước cụ thể hiển thị trên trang này ghép `px` và `rem` theo cơ sở 16px (1rem).
- Trang Foundation / Layout chỉ trình bày grid style `Grid/Body Layout` 12 cột/gutter 12px/offset 20px từ snapshot Figma ngày 02/11/2026 và các số đo frame Create Campaign/Dashboard được chỉ rõ trong `content/pages/foundation/layout.md`. Các mode viewport Figma là mẫu kiểm tra, chưa phải CSS breakpoint sản phẩm. Sơ đồ trong docs được thu nhỏ để giải thích tỷ lệ, không phải screenshot hoặc component sản phẩm. Giữ cảnh báo Drawer `40%`/480px và sidebar collapsed 84px trong snapshot so với 60px ở frame; không tự sửa số nguồn hay phát hành token/breakpoint khi chưa được xác nhận.
- Ảnh minh họa Layout lấy từ export của **đúng file Figma SmartAds** và lưu tại `public/figma/layout/`. Bản 1440px của Create Campaign (`12055:211379`) và Dashboard (`14416:251235`) cùng node Drawer (`8454:44595`) phải ghi node nguồn ngay cạnh ảnh. Export Drawer chứa cả phần khác của bảng Figma; chỉ trình bày vùng Drawer trong khung xem, không gọi toàn ảnh là một component. Dùng `<img>` giữ tỷ lệ gốc và lớp annotation nằm `position: absolute` trong cùng khung tỷ lệ để đánh dấu **chỉ** các vùng đã đối chiếu; có điều khiển bật/tắt để đọc nguyên ảnh của hai frame màn hình. Annotation là UI giải thích của website, không phải Figma layer, token hoặc API component sản phẩm. Không dùng ảnh của một frame làm bằng chứng cho viewport/state khác, không bóp ảnh hoặc suy breakpoint từ tỷ lệ ảnh. Giữ alt/caption và link Dev Mode đến node gốc; kiểm tra legibility, light/dark và màn nhỏ.
- Ví dụ ứng dụng Spacing chỉ dùng component có binding Figma xác định. Hiện trang chỉ mô tả Table Cell với padding ngang 12px (0.75rem), padding dọc 8px (0.5rem) và content gap 8px (0.5rem) từ ba `VariableID:15044:691533–691535`. Sơ đồ không được trình bày như ảnh chụp UI sản phẩm.
- Header cao `64px`; logo header rộng `110px`. Các điều khiển search, GitHub và theme ở header cao `36px`. Sidebar desktop rộng `240px` và có scroll riêng. Sidebar không có icon; tag trạng thái ở mỗi mục chỉ có chữ, cũng không có icon (xem mục **Tag sidebar**).
- Nhãn nút search ở header luôn một dòng; khi thiếu chiều rộng, phần nhãn được co và hiển thị dấu ba chấm, icon và phím tắt `Ctrl K` giữ kích thước. Giữ cách hiển thị chỉ icon ở breakpoint mobile hiện có và tên truy cập/shortcut của nút; không cho text xuống hai dòng để vừa khung.
- Nút `Sao chép trang` trong toolbar và nút sao chép URL ở trang AI Agents cao `36px` theo Figma `361:833`, `361:2139`, `361:4834`, `361:4710`.
- Khung bài dùng chiều rộng đọc theo nội dung. Từ `1280px`, trang có mục lục thêm cột phải “On this page” (xem mục **Mục lục trang (On this page)**); dưới `1280px` không có cột này và khung bài giữ như trước. Không đặt TOC trong body. Dưới `768px`, sidebar chuyển thành menu mở từ header.
- Padding ngang `.sa-main`: `320px` từ 1920px; `240px` ở 1600–1919px; `160px` ở 1440–1599px; `96px` ở 1200–1439px; `64px` ở 960–1199px; `28px` ở 768–959px; `24px` ở 401–767px; `18px` đến 400px. Khi trang có cột mục lục (từ 1280px), padding ngang `.sa-main` giảm để bù 240px của cột: `200px` từ 1920px, `120px` ở 1600–1919px, `48px` ở 1280–1599px (cập nhật 27/11/2026). Kiểm tra tràn ngang khi sửa grid, bảng, code hoặc text dài.
- Bảng trong bài có khung scroll ngang và focus nhìn thấy bằng bàn phím; code block tự scroll ngang. Bảng token ưu tiên thứ tự **tên Figma + CSS variable → giá trị → alias/ngữ cảnh**. Định danh kỹ thuật không phải cột hoặc nội dung details cho người đọc; giữ metadata audit trong source và áp dụng projection theo mục “Định danh Figma và bản hiển thị”. Header, padding hàng, cỡ chữ và trạng thái hover/focus của các bảng token cùng loại phải dùng chung hierarchy; số cột và độ rộng được phép khác theo dữ liệu. Thẻ Resource dùng grid tự giảm số cột, preview cao `140px`, gap `24px`, radius `10px` theo node Figma `9:4767`.
- Khi thêm component, dùng radius và chiều cao của pattern gần nhất hoặc node Figma được giao. Không áp một radius mới cho toàn site chỉ vì một ví dụ. Những số lẻ trong tỷ lệ asset/logo được giữ nguyên để không bóp méo nguồn.

## Thành phần và trạng thái

### Pattern dùng chung của website docs (19/11/2026)

- `website/src/styles/docs-primitives.css` là nguồn chung cho table, badge token, chi tiết nguồn, section heading và control/empty state của catalog. Không chép lại base CSS vào stylesheet từng trang; ở từng trang chỉ giữ geometry có lý do (min-width, tỷ lệ cột, kích thước specimen).
- Mọi bảng Markdown, Typography và Spacing dùng cùng header 12px/600, body 13px, padding ô 12px × 16px, khung radius 8px, hover và focus cùng biến theme; bảng dài cuộn nội bộ. Bảng Markdown có min-width 560px để cột diễn giải đọc được trên mobile; bảng token/specimen được phép đặt rộng hơn theo dữ liệu. Không ép các bảng khác dữ liệu phải cùng số cột hoặc cùng min-width.
- `DocsPrimitives.js` cung cấp `SourceDetails` và `TokenBadge` cho React. Markdown dùng cùng class khi render trong `prepare.mjs`. Badge token hiển thị tên Figma 13px và tên CSS 11px theo `scripts/css-name.mjs`; tên suy ra không tự trở thành API sản phẩm được phát hành.
- Header section của Typography/Spacing dùng `.sa-docs-section-head`: khoảng cách dưới 24px, padding dưới 16px, H2 24px desktop/20px mobile. Giữ heading/ảnh minh họa đặc thù khi chúng có vai trò khác.
- Catalog Icons/Logo dùng cùng field cao 42px, empty state và nút xem thêm cao tối thiểu 40px; kích thước preview asset và nội dung thẻ vẫn theo loại asset.

### Visual đã duyệt ngày 20/11/2026

- Theo yêu cầu cập nhật ngày 20/11/2026, không hiển thị thanh tab “Tra cứu Foundation theo nhiệm vụ” (`FoundationJourney`) trên bất kỳ trang nào. Điều hướng bằng sidebar, liên kết trong nội dung và mục lục trang “On this page” ở cột phải (cập nhật 27/11/2026 theo lời duyệt người dùng, thay quyết định bỏ cột mục lục ngày 26/11/2026; vẫn không có TOC trong body). Khối Markdown nguồn vẫn ngay dưới title/subtitle; giữ cấu trúc đặc thù của specimen, ảnh, catalog và các tab Preview/Code. Không tự thêm lại một thanh tab điều hướng Foundation tương đương.
- `TokenCatalog` đặt tìm kiếm, bộ lọc và số kết quả ở đầu vùng tra cứu. Mỗi token Figma dùng **Token badge (nhãn token)** nền xám: tên nguồn 13px và CSS custom property 11px trong cùng box; tên CSS do `scripts/css-name.mjs` tạo. `--sa-*` là tên biến, khác selector `.class-name`. Hành động copy có tên truy cập, focus và thông báo thành công/thất bại; không trình bày tên suy ra như một API đã phát hành. Catalog chỉ tra dữ liệu snapshot; không phải công cụ tạo token hoặc calculator.
- Section Playground của trang component dùng `PlaygroundBox` (mục “Playground”). Ở các nơi khác, `CodeSnippetTabs` là khung đọc mã với các tab Preview/HTML/CSS/JavaScript, tên file, số dòng, màu cú pháp, copy và xem song song; màn nhỏ xếp preview/code theo chiều dọc. Hỗ trợ điều hướng tab bằng bàn phím. Đây là viewer chỉ đọc, không gọi là editor hoặc code runner. Preview phải dùng cùng source HTML/CSS/JS với nội dung copy, được cách ly khỏi style của docs; không đưa wrapper React vào code bàn giao.
- Viewer đầu tiên dùng một component đã có nguồn: Logo SmartAds đầy đủ từ các SVG gốc, Light node `123:497` (export 02/11/2026) và Dark node `15828:129796` (metadata không ghi ngày export riêng). Giữ kích thước nội tại từng SVG, scale đồng nhất nhóm 294.75 × 90px. Logo tĩnh không cần JavaScript; tab JS giải thích điều đó, còn nút chọn variant thuộc viewer. Không gọi đây là đối chiếu Figma live hoặc phê duyệt toàn bộ thư viện component.
- `DocsTableControls` cung cấp mật độ **Thoáng/Gọn** và sticky header cho bảng dài (từ tám hàng dữ liệu), trong vùng cuộn nội bộ có thể focus; bảng ngắn không cần toolbar. Cột, nội dung, min-width và tỷ lệ riêng của từng bảng giữ theo dữ liệu. Không lưu lựa chọn mật độ như token thiết kế hoặc thay giá trị Figma.
- `SourceDetails` chỉ trình bày ngày nguồn, ngữ cảnh, tên/binding dễ hiểu và ngoại lệ hữu ích; không render định danh kỹ thuật. Raw IDs vẫn đầy đủ trong source Markdown/snapshot theo mục “Định danh Figma và bản hiển thị”.
- **Color Alias (03/12/2026):** catalog “Tra cứu Color Alias · Light” không render dropdown “Chi tiết nguồn” trên từng thẻ. Giữ metadata truy vết trong snapshot/source cho Agent. Mỗi giá trị HEX hợp lệ có swatch vuông 20×20px ngay cạnh, viền theo theme để màu trắng/đen vẫn phân biệt được; swatch lấy chính giá trị đang hiển thị, không tự đổi theo theme docs. Giá trị chưa resolve hoặc không phải HEX giữ text, không tạo màu giả. Các catalog khác giữ hành vi chi tiết nguồn hiện có.

### Mục lục trang (On this page)

Cập nhật 27/11/2026 theo lời duyệt người dùng (“Bỏ cấm, cập nhật rule” · “Cột phải, sticky” · “Phủ nhóm đang đọc” · “Mọi trang có ≥2 heading”). Áp dụng mọi trang dùng `DocsShell` có ≥2 heading H2/H3; route trống không có. Code: `website/src/components/PageToc.js`, `website/src/styles/page-toc.css`.

- **Cấu trúc:** `<aside class="sa-page-toc">` chứa `<nav aria-label="On this page">`, nhãn hiển thị “On this page” 12px/600, danh sách lồng `ul/li` (H2 là `li` cấp 1, H3 là `ul` con). Không icon, không số thứ tự.
- **Vị trí:** cột phải rộng `240px` (`--sa-docs-sidebar-width`), `position: sticky` dưới header, `max-height: calc(100dvh - header)` và tự cuộn khi dài; chỉ hiện từ `1280px`. Dưới `1280px` ẩn hẳn và layout không chừa cột.
- **Chữ:** mục 13px, line-height `120%` như điều hướng ngoài nội dung; H3 thụt thêm 12px. Màu nghỉ `--sa-docs-muted`, hover `--sa-docs-heading`, mục đang đọc `--sa-docs-link` weight 500 kèm `aria-current="location"`. Focus-visible viền 2px `--sa-docs-primary`.
- **Rail:** vạch dọc 2px `--sa-docs-border` bên trái cây; đoạn 2px `--sa-docs-primary` phủ đúng **nhóm đang đọc** (mục H2 active cùng các H3 con) và trượt/đổi chiều dài bằng transition `top/height` khi sang nhóm khác. Light/dark đổi theo biến, không hex riêng.
- **Hành vi:** bấm mục → cuộn mượt tới heading (tức thì khi `prefers-reduced-motion: reduce`), bù header bằng `scroll-margin-top: header + 24px`, cập nhật hash URL và chuyển focus tới heading (không viền). Scroll-spy theo `scroll` + `requestAnimationFrame`: mục active là heading cuối cùng có mép trên ≤ header + 24px + 8px dung sai (96px với header 64px) tính từ đỉnh viewport; cuối trang chọn mục cuối. Cây tự dựng lại khi DOM bài đổi (MutationObserver) và giữ mục active trong vùng cuộn của cột.
- Không thêm thư viện; không đặt lại TOC trong body hoặc dạng `details` trên mobile khi chưa được duyệt.

### Danh mục Logo

- Dùng SVG xuất từ đúng node Figma làm file tải vector; PNG catalog là bản render 4× từ SVG và phải ghi rõ không phải PNG gốc riêng của Figma. Ba variant vnEgo lấy vector trực tiếp từ node `11112:362370`, `11112:362369`, `11112:362368` thuộc set `2391:619`; tên hiển thị là `vnEgo · Brand`, `vnEgo · Gray`, `vnEgo · White`. Giữ `sourceGroupId` từ bản xuất để truy nguồn.
- Khi tách SVG từ bảng tổng, `width/height` phải cùng tỷ lệ với `viewBox`; không làm tròn hai chiều độc lập. Vùng preview có thể chuẩn hóa bằng khung 140 × 48px và `object-fit: contain`, còn file tải phải giữ nguyên tỷ lệ nét vẽ. Kích thước ghi trên thẻ là kích thước nội tại của SVG, không được gọi là kích thước frame Figma nếu chưa kiểm chứng node riêng.
- Tag Light/Dark trên trang Logo mô tả **nền xem trước**, dựa trên phép đo tương phản 3:1 cho ít nhất 70% pixel có alpha từ 0,7 trên `#ffffff` và `#1f1f22`. Bản không đạt cả hai nền phải gắn “Cần rà soát” và chỉ nêu nền ưu tiên. Đây là heuristic của docs, không phải quy định sử dụng thương hiệu Figma hay chứng nhận WCAG. Tạo lại số đo từ `website/scripts/analyze-logo-contrast.mjs` khi SVG/PNG đổi.

- Bắt đầu từ component và class hiện có, dùng prefix `sa`. Một thay đổi dùng chung phải được sửa ở component/style dùng chung; không chép CSS của cùng một nút vào nhiều trang.
- Với link, nút, menu và card tương tác, kiểm tra `rest`, `hover`, `active/pressed`, `focus-visible`, `disabled` nếu có, và `selected` nếu thành phần có trạng thái chọn. Không tự thêm state mà Figma hoặc hành vi sản phẩm chưa cần; ghi rõ state còn thiếu nguồn.
- Kiểm tra mỗi state ở light và dark mode. Dùng cùng logic tương tác và aria state cho cả hai mode. Focus phải nhìn thấy khi dùng bàn phím. Mobile menu và search dialog phải đóng/mở bằng bàn phím; thiết bị cảm ứng phải nhìn thấy hành động mở file Figma.
- Icon chức năng của shell tài liệu lấy từ `@tabler/icons-react` qua `src/components/Icon.js`. Trang Foundation / Icons tra cứu SVG public MingCute cho **sản phẩm SmartAds**: metadata, tên file và vector phải lấy từ phiên bản gói đã khóa; việc xem/copy/tải tại docs không đổi icon của shell. Logo SmartAds và icon GitHub ở header là SVG thương hiệu gốc từ Figma. Không thêm icon trong sidebar, kể cả trong tag trạng thái.
- Giữ semantic HTML, nhãn điều khiển, alt phù hợp, giảm chuyển động với `prefers-reduced-motion` và không để nội dung tràn ngang ở các viewport cần hỗ trợ. Không tuyên bố đạt một mức WCAG nếu chưa audit tương ứng.

## Quy trình áp dụng cho mỗi task UI

1. Đọc `SDS-docs/content/rules/SDS-rules.md`, file này và node Figma được giao. Xác định route, component, mode, state và viewport liên quan.
2. Tra giá trị đã có trong generated Figma CSS và các biến docs. Nếu phải thêm giá trị, ghi nguồn và đặt ở lớp website phù hợp; không sửa token sản phẩm hay file generated.
3. Sửa component/CSS, kiểm tra tương tác và đọc lại các selector ghi đè ở cuối `globals.css`. File hiện có nhiều lớp CSS lịch sử; đừng chỉ kiểm tra một khai báo đầu tiên.
4. Chạy `npm run build` trong `website/`. Với layout, theme, điều hướng hoặc state, chạy `npm run test:e2e` sau build. Xem màn được sửa ở light/dark và kích thước liên quan, gồm `1920`, `1440`, `1280`, `960`, `768`, `390`, `320px` khi thay đổi bố cục.
5. Kiểm tra các bài ở `SDS-docs/content/pages/` theo bảng tác động trong `SDS-docs/content/guides/workspace-guide.md`. Nếu quy tắc, cấu trúc hoặc cách vận hành website đổi, cập nhật trang AI Agents và các trang Introduction liên quan, không chỉ sửa file này. Cập nhật `updated` cho bài đã sửa, build và xem route; nếu không bài nào cần sửa, báo rõ đã kiểm tra những trang nào.
6. Báo file đã sửa, node/variable làm nguồn, phần đã kiểm và ngoại lệ hoặc quyết định còn chờ. Nếu một yêu cầu mới làm đổi quy tắc chung, cập nhật file này cùng code.

Các bài Playwright hiện kiểm tra font Public Sans, line-height, dãy cỡ chữ body, một số màu và kích thước header/sidebar, dark mode, route, tương tác và không tràn ngang. Đây là hàng rào tự động cho phần đã có; kiểm tra bằng mắt vẫn cần cho UI mới hoặc Figma node mới.
