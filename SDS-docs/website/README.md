# Website SmartAds Design System

Website dùng **Next.js + React, JavaScript/JSX và CSS thuần**, xuất HTML/CSS/JS tĩnh. Hiện có 22 bài: 7 Introduction, Resource / Figma, sáu Foundation và tám Components (Button, Button Group, Alert, Checkbox, Radio Button, Avatar, Date Picker, Label); 10 route chưa có bài tiếp tục để trống. Colors và Typography ở trạng thái draft; Spacing ở trạng thái beta; Layout ở trạng thái draft theo snapshot viewport/grid và node Figma (breakpoint sản phẩm chưa duyệt); Icons ở trạng thái draft với catalog SVG public MingCute; Logo ở trạng thái draft với 177 biến thể SVG xuất từ Figma và PNG render tương ứng. Components / Avatar đọc từ `content/pages/components/avatar.md` (code HTML/CSS/JavaScript thuần nằm trong bài; preview trực tiếp bốn bộ component của Figma `11667:52598` tại `/components/avatar/`, chạy chính code đó). Components / Checkbox đọc từ `content/pages/components/checkbox.md` (draft; code HTML/CSS/JavaScript thuần trong bài; viewer Preview/Code tại `/components/checkbox/` hiển thị đủ 64 variant `primitive-checkbox` `3768:315` và 96 variant `_input-checkbox` `449:4138` của frame Figma `11728:182184`, chạy chính code đó). Radio Button có catalog đủ 80 variant và Preview/HTML/CSS/JS từ node Figma `11700:7676`, đối chiếu live ngày 25/11/2026 bằng tài khoản `info@smartads.tech`; trang ở trạng thái in-review. MUI và shadcn chỉ là tham khảo bố cục.

Khi sửa giao diện, đọc [quy tắc UI của website](../content/rules/website-ui-rules.md) cùng `SDS-docs/content/rules/SDS-rules.md`. File đó ghi nguồn giá trị, màu, typography, layout, state và cách kiểm tra; các quy tắc này chỉ áp dụng cho website docs.

Components / Radio Button tại `/components/radio-button/` dùng bài `content/pages/components/radio-button.md`, đặt gần Checkbox trên sidebar. `RadioReference` là wrapper của `ComponentReference`; `ComponentWorkbench` hiển thị Playground chọn tổ hợp có thật, ma trận 80 mẫu và ví dụ nhóm native. Adapter `src/lib/component-docs.js` dùng `src/lib/radio-component.js` và `src/data/radio-figma.json` (80 node, 33 SVG nguyên bản, không URL MCP tạm) cho Preview và code copy. Product Light được giữ trong docs dark; input có label giữ width 324/328px và cuộn trong vùng mẫu ở màn nhỏ. SVG giữ màu live, không bị neutral mapping snapshot cũ tô lại. JavaScript tích hợp là tùy chọn, không chạy trong iframe. Binding ID đầy đủ từng layer và responsive sản phẩm chưa được nguồn xác định.

Khi tạo bài cho một mục sidebar, đọc [content-guide.md](../content/guides/content-guide.md) để chọn đúng thư mục, tên file Markdown, frontmatter và nguồn Figma. Mọi trang đã có nội dung có một file Markdown chính; `DocsShell` đặt card mở file đó ngay dưới title/subtitle và script build sinh URL `.md`. AI Agents có thêm ba file tham chiếu; route chưa có nội dung không hiện card nguồn.

Bản đã triển khai: https://smart-ads-design-system-new.vercel.app/. Trang AI Agents có khối **Cách sử dụng** để sao chép URL này cho AI agent. Nút **Sao chép trang** trong toolbar sao chép Markdown của trang đang xem.

Component sản phẩm từ Figma, snippet và handoff dùng **HTML/CSS/JavaScript thuần** theo [component-code-rules.md](../content/rules/component-code-rules.md). React/JSX của docs shell/viewer vẫn giữ nguyên; preview chạy cùng source component được bàn giao. Export website thành HTML tĩnh không thay thế yêu cầu code component thuần.


## Cấu trúc đã duyệt 26/11/2026

Nguồn quy tắc duy nhất: [website-ui-rules.md](../content/rules/website-ui-rules.md), mục “Cấu trúc nội dung đã duyệt”; contract Markdown có các marker `sds-playground`, `sds-variants`, `sds-examples`, `sds-component-source`. Bài Component dùng sáu khối; catalog Foundation giữ dữ liệu và công cụ riêng. SourceFileLinks gốc ngay dưới title/subtitle. Helpers đọc full Markdown, còn UI không render lặp code trong phần nguồn cuối; người đọc mở Markdown gốc để xem đầy đủ. Không metadata strip, Foundation Journey hoặc section API. Mục lục trang “On this page” (`PageToc`, cập nhật 27/11/2026 theo lời duyệt người dùng) là cột phải sticky, chỉ hiện từ 1280px trên trang có ≥2 heading H2/H3; quy tắc ở mục “Mục lục trang (On this page)” của website-ui-rules.md. Đây là phê duyệt UI docs, không thay trạng thái bài, dữ liệu sản phẩm hoặc quyền Figma.

## Chạy website

Khuyến nghị Node.js 24 và npm. Mở terminal trong `SDS-docs/website`:

```powershell
npm ci
npm run dev
```

Mở http://127.0.0.1:4321/. Ctrl+C để dừng. Component và CSS cập nhật trong dev. Sau khi sửa Markdown, chạy `npm run prepare:content` trong terminal khác hoặc khởi động lại dev.

```powershell
npm run build
npm run preview
```

Build tự chuẩn bị nội dung/theme và xuất vào `out/`. Dừng dev trước khi chạy preview vì cùng cổng 4321. Không mở HTML bằng file://. Tìm kiếm hoạt động ở cả dev và preview.

## Đồng bộ nội dung khi nguồn thay đổi

`npm run build` chỉ render Markdown hiện có; nó không biết một quy tắc, skill, snapshot Figma, lệnh hoặc route vừa đổi có làm bài trên website lỗi thời hay không. Với **mọi thay đổi trong repo**, rà `../content/pages/` theo [bảng tác động](../content/guides/workspace-guide.md#bảng-kiểm-tra-tác-động-khi-folder-thay-đổi), tìm tên/giá trị/lệnh cũ, cập nhật bài liên quan và `updated` trong frontmatter. Với quy tắc UI hoặc quy trình AI, kiểm tra trang AI Agents, Getting Started và FAQ; đồng thời xem các trang khác nếu nội dung của chúng phụ thuộc thay đổi đó. Sau đó build, mở route bị ảnh hưởng và báo trang đã sửa hoặc đã kiểm tra nhưng vẫn đúng.

## File và chức năng

| File / thư mục | Chức năng và cách dùng |
| --- | --- |
| `package.json` | Thư viện và lệnh chạy. |
| `package-lock.json` | Khóa phiên bản cho npm ci. |
| `../content/rules/website-ui-rules.md` | Quy tắc UI riêng của website docs; đọc trước khi sửa font, màu, layout hoặc state. |
| `../content/guides/content-guide.md` | Bảng ánh xạ từng mục sidebar tới file Markdown và quy trình tạo bài. |
| `../docs/_audit/`, `../docs/_knowledge/` | Báo cáo audit, nhật ký Figma, mô tả vai sub agent (`_audit/agents/`) và kho tri thức phái sinh (`_knowledge/`). Website **không** hiển thị các thư mục này; chỉ đọc khi cần số liệu hoặc quyết định. Mở `../docs/_audit/FIGMA-CHANGELOG.md` trước để biết Figma đã đổi gì. |
| `next.config.mjs` | Cấu hình Next, static export và tắt tự sinh `website/AGENTS.md` để giữ một điểm vào AI agent ở gốc dự án. |
| `jsconfig.json` | Alias @/ tới src/. |
| `src/app/layout.js` | HTML gốc, font cục bộ, metadata, theme. |
| `src/app/page.js` | Route Overview. |
| `src/app/introduction/[slug]/page.js` | Sinh 6 route còn lại. |
| `src/app/[section]/[slug]/page.js` | Hiển thị sáu Foundation và tám Components. Các wrapper `AvatarReference` / `CheckboxReference` / `RadioReference` / `ButtonReference` / `ButtonGroupReference` / `AlertReference` / `DatePickerReference` / `LabelReference` gọi `ComponentReference` chung; giữ trống 10 route Foundation/Components/Patterns chưa có bài. Mọi trang có nội dung dùng khối Markdown nguồn gốc ở đầu trang. |
| `src/app/resource/figma/page.js` | Trang tổng hợp file Figma, dùng cùng toolbar, title/subtitle và khối Markdown nguồn ở đầu trang. |
| `src/app/not-found.js` | Trang 404. |
| `src/lib/navigation.js` | Danh sách 7 mục Introduction, 21 mục Foundation/Components/Patterns và ánh xạ Colors tới `foundation/sds-color.md`; Typography, Spacing, Layout, Icons và Logo dùng đường dẫn chuẩn trong `foundation/`. `Foundation / Overview` đã bỏ; Radio Button nằm gần Checkbox trong Components. |
| `src/lib/figma-resources.js` | Route Resource, đường dẫn Markdown chính và kiểm tra URL Figma. |
| `src/components/DocsPage.js` | Đọc dữ liệu bài và đưa vào khung. |
| `src/components/DocsShell.js` | Header, sidebar, search, theme, khối Markdown nguồn ngay sau title/subtitle, copy Markdown, điều hướng, footer. Sidebar đọc tag từ `src/data/sidebar-tags.generated.json`. |
| `src/components/SidebarTag.js`, `src/lib/sidebar-tags.js`, `src/styles/sidebar-tags.css` | Tag trạng thái ở mục sidebar (In Review, BETA, New, Error): component, chữ/giá trị hợp lệ/mặc định/kiểm `tag`, và style Light/Dark. Xem mục "Tag trạng thái sidebar". |
| `src/components/SourceFileLinks.js` | Card Markdown chính dùng chung cho mọi trang có nội dung; AI Agents có thêm ba file tham chiếu. |
| `src/components/AiSiteUsage.js` | Khối URL website đã triển khai và nút sao chép trên trang AI Agents. |
| `src/components/Logo.js` | Ghép 4 SVG nguyên gốc theo tỷ lệ node Figma 123:497. |
| `src/components/Icon.js` | Icon chức năng UI. |
| `src/components/FigmaResources.js` | Thẻ file Figma và các trạng thái hiển thị. |
| `src/components/ColorShowcase.js` | Phần giới thiệu Color và ví dụ Alias Light theo vai trò; Dark của sản phẩm ngoài phạm vi theo D9/D12. |
| `src/components/ColorReference.js`, `PrimitiveScaleGallery.js` | Đặt 161 Primitive tại mục “Danh mục màu gốc” của Markdown thành các dãy màu; mỗi ô chỉ hiện bậc/tên gốc và HEX từ snapshot 16/11/2026. Dãy số xếp tăng dần, màu alpha có nền ô kiểm và chữ theo tương phản light/dark của website docs. Phần Alias được scope riêng để mọi bảng dùng chung lưới bốn cột và cuộn ngang bằng bàn phím trên màn nhỏ. |
| `src/components/TypographyReference.js` | Trang Typography với 77 specimen, 21 Text variables, thông số và binding ID đọc từ snapshot Figma lúc build. |
| `src/components/SpacingReference.js` | Trang Spacing đọc collection `Spacing` từ snapshot, đối chiếu 13 mức numeric với ID Figma và liệt kê ngoại lệ. |
| `src/components/SpacingExplorer.js`, `src/components/SpacingValue.js` | Bảng copy giá trị/token, cặp px/rem, sơ đồ Table Cell dựa trên ba binding Figma và code tabs của trang Spacing. |
| `src/components/LayoutReference.js`, `src/components/LayoutExplorer.js`, `src/components/LayoutCapture.js` | Trang Layout đọc Markdown nguồn, hiển thị Grid/Body Layout, số đo frame và ảnh UI thật của Drawer, Create Campaign, Dashboard với lớp chú thích bật/tắt. Chú thích/sơ đồ chỉ phục vụ website tài liệu, không phải code component sản phẩm. |
| `src/components/IconReference.js`, `src/components/IconConnectionGuide.js`, `src/components/IconExplorer.js` | Trang Icons đọc Markdown nguồn, hiển thị sơ đồ ba bước GitHub → gói SVG → asset SmartAds với nút GitHub, rồi tìm/lọc 2.263 tên MingCute, đổi Regular/Filled, sao chép tên/SVG/HTML và tải SVG. |
| `src/components/LogoReference.js`, `src/components/LogoExplorer.js` | Trang Logo: Markdown nguồn, catalog 177 biến thể, lọc/tìm kiếm, xem trước và tải SVG/PNG. |
| `src/data/figma-files.json` | Danh sách các file Figma; sửa file này khi thêm tài nguyên. |
| `../content/pages/index.md` | Nội dung Overview. |
| `../content/pages/introduction/design-system.md` | Nội dung Design System?. |
| `../content/pages/introduction/principles.md` | Nguyên tắc đề xuất, chờ review. |
| `../content/pages/introduction/getting-started.md` | Hướng dẫn bắt đầu theo vai trò. |
| `../content/pages/introduction/ai-agents.md` | Hướng dẫn AI agent và skill hiện có. |
| `../content/pages/introduction/faq.md` | Câu hỏi thường gặp. |
| `../content/pages/introduction/glossary.md` | Thuật ngữ. |
| `../content/pages/resource/figma.md` | Title, subtitle và hướng dẫn trang Resource / Figma; danh sách thẻ vẫn ở JSON. |
| `../content/pages/foundation/` | Bài Colors nằm tại `sds-color.md`, Typography tại `typography.md`, Spacing tại `spacing.md`, Layout tại `layout.md`, Icons tại `icons.md`, Logo tại `logo.md`; các bài khác xem bảng trong `content-guide.md`. |
| `../content/pages/components/` | Mỗi component có một file Markdown chính; hiện có `avatar.md` (draft), `checkbox.md` (draft, Figma `11728:182184` đọc 25/11/2026) và `radio-button.md` (in-review, nguồn live 25/11/2026); các component khác chờ nội dung. |
| `../content/pages/patterns/` | Mỗi pattern có một file Markdown chính; hiện chờ nội dung. |
| `src/styles/globals.css` | CSS thuần, responsive, trạng thái, theme sáng/tối. |
| `src/styles/figma-resources.css` | Giao diện thẻ Resource / Figma ở light và dark mode. |
| `src/styles/color-showcase.css` | Giao diện dãy màu Primitive và ví dụ Alias Light, responsive trong cả hai theme của website tài liệu. |
| `src/styles/typography-reference.css` | Giao diện trang Typography, responsive và light/dark. |
| `src/styles/spacing-reference.css` | Giao diện trang Spacing, responsive và light/dark; lớp numeric `--sa-space-*` chỉ phục vụ website docs. |
| `src/styles/layout-reference.css` | Giao diện minh họa Layout, ảnh Figma và lớp annotation tuyệt đối, responsive và light/dark. |
| `src/styles/icon-reference.css` | Giao diện catalog MingCute, tìm/lọc, nút copy/tải, responsive và light/dark. |
| `src/styles/logo-reference.css` | Giao diện danh mục Logo, responsive, trạng thái bàn phím và light/dark. |
| `src/styles/figma.generated.css` | CSS sinh từ snapshot Figma; không sửa tay. |
| `src/data/docs.generated.json` | HTML, Markdown, mục lục và search index tự sinh; không sửa tay. |
| `src/data/color.generated.json` | Danh mục color rút từ `variable-figma-export/` khi prepare; không sửa tay. |
| `src/data/mingcute.generated.json` | Danh mục icon public sinh từ metadata của `@mingcute/svg`; không sửa tay. |
| `src/data/ai-source-files.js` | Ba file tham chiếu bổ sung cho bài chính trên trang AI Agents. |
| `src/data/layout-campaign.json`, `src/data/layout-dashboard.json` | Số đo frame Figma có node ID và ngày đọc cho minh họa Layout; không phải token/breakpoint đã phát hành. |
| `public/figma/layout/` | Ba PNG export chỉ đọc từ file SmartAds: `drawer-variants.png` (`8454:44595`, bản xuất cả bảng, chỉ hiện vùng Drawer), `create-campaign-1440.png` (`12055:211379`), `dashboard-1440.png` (`14416:251235`). Giữ ảnh nguyên tỷ lệ; viền và nhãn đo là overlay của docs, không sửa vào ảnh nguồn. |
| `public/figma/avatar/` | `avatar.png` (400 × 400, byte gốc của image fill imageHash `85d4b947…` dùng cho mọi avatar ảnh trong frame `11667:52598`, xuất chỉ đọc 25/11/2026 bằng `download_assets`) và `source.json` (file key, node, hash, kích thước, ngày). Viewer Avatar nạp ảnh này trong iframe (CSP `img-src 'self'`); tab HTML ghi `src="avatar.png"` như code bàn giao. |
| `public/mingcute/` | 4.526 SVG public và giấy phép Apache-2.0 sinh từ gói `@mingcute/svg@3.1.0` lúc prepare; không sửa tay, không gồm Pro. |
| `public/source/` | Bản sao `.md` nguyên văn được sinh khi prepare/build để URL file hoạt động; không sửa tay. |
| `scripts/prepare.mjs` | Kiểm tra frontmatter (gồm `tag` tùy chọn, mặc định `in-review`, giá trị sai làm script lỗi), sinh `src/data/sidebar-tags.generated.json`, chuyển bài Markdown hiện có (gồm Resource / Figma), sinh danh mục color và MingCute, sao chép file gốc và ba file quy tắc để mở bằng URL, gọi sinh theme. |
| `scripts/generate-mingcute-catalog.mjs` | Đối chiếu metadata Regular/Filled, sinh manifest 2.263 tên và copy SVG/giấy phép từ gói MingCute public đã khóa phiên bản. |
| `scripts/extract-logo-library.mjs` | Từ SVG root của node `123:153`, tách 177 biến thể với `width/height` cùng tỷ lệ `viewBox`, thay ba vnEgo bằng vector node riêng, render PNG 4× và ghi kết quả tương phản; cần truyền lại file SVG root khi tái tạo. |
| `scripts/logo-source/vnego-*.svg` | Ba vector gốc từ Publisher set `2391:619`, node `11112:362370`, `11112:362369`, `11112:362368`; nguồn cho các bản vnEgo không có nền frame. |
| `scripts/analyze-logo-contrast.mjs` | Phân tích tương phản logo trên nền Light/Dark; CLI chỉ đọc manifest và PNG, xuất báo cáo JSON ra stdout. |
| `public/brand/logo-library/manifest.json` | Nguồn, kích thước nội tại, tag nền và kết quả tương phản của 177 cặp SVG/PNG; PNG trong catalog được render từ SVG, còn `smartads-full-light.*` là bản xuất trực tiếp có nền của node `123:497`. |
| `tests/typography-reference.spec.js` | Kiểm tra đủ 77 styles và 21 variables trên route Typography, responsive và dark mode. |
| `tests/avatar-reference.spec.js` | Kiểm tra viewer Avatar bám Figma 1:1: bốn bộ; đường kính 4xs đến 2xl; chấm trong avatar 4,2 đến 16px; bộ chấm đứng riêng 12 variant (phần tô 6/8/10/12/14/16px, viền trắng 1/1/2/2/2/2px); State × Online (viền tương phản 0,5px/1px/ẩn, vòng focus chỉ ở Online=true, lớp phủ Disable); ảnh Figma tải được (naturalWidth 400); nhóm 104/136/152/176; 60 variant; tab CSS/JS khớp khối code trong `avatar.md`; bộ Size xuống dòng đều ở 1440/768/390; bàn phím và không tràn ngang. |
| `tests/checkbox-reference.spec.js` | Kiểm tra viewer Checkbox bám Figma 1:1: đếm 64 variant `primitive-checkbox` và 96 variant `_input-checkbox` (64 có nhãn, 32 chỉ ô chọn); ô 20/16/14/12px, bo 6/4/4/4px; màu Default/Hover/Focus/Disable, vòng focus 2px 10%, dấu tích/trừ/số; khung có nhãn 324 × 36 và 328 × 38, ô lệch 2px, cách nhãn 8px, nhãn 300px, badge 34 × 16, Flip Right; phông Public Sans 400/500/700 nạp được; bộ lọc `aria-pressed` và bàn phím; md5 HTML/CSS/JS sao chép (bảng “Ví dụ trong bài”) bằng md5 ba khối code trong `checkbox.md`; CSP chặn script không đổi và CSS preview chỉ khác bản gốc ở ba phép viết lại `:hover`/`:focus-visible`/`:indeterminate`; không tràn ngang ở 1440/768/390/320; trong iframe, mọi vùng thực sự cuộn ngang (lưới nhãn của `_input-checkbox` và “Ví dụ trong bài”) có `tabindex="0"`, `role="region"`, tên và cuộn được bằng phím mũi tên, nhãn 300px không co. |
| `tests/logo-reference.spec.js` | Kiểm tra tỷ lệ và PNG 4× của 177 logo, tên/tag vnEgo, tải file, responsive và dark mode. |
| `tests/layout-reference.spec.js` | Kiểm tra source Markdown, Grid/Body Layout, frame Create Campaign/Dashboard, responsive và dark mode. |
| `tests/icon-reference.spec.js` | Kiểm tra catalog MingCute, tìm/lọc, hai style, copy SVG/HTML/tên, tải SVG, responsive và dark mode. |
| `public/source/docs/` | Bản sao tự sinh của các bài Markdown; không sửa tay. |
| `scripts/generate-theme.mjs` | Đọc tập con variables/styles từ ../variable-figma-export/ theo danh sách trong `scripts/theme-tokens.mjs`; tên CSS qua `../scripts/css-name.mjs`. Gồm các primitive màu thay cho hex hard-code trong CSS docs (`--sa-color-primary-200|300|500`, `--sa-color-neutral-950`, `--sa-color-neutral-400|700`, `--sa-color-base-white`). |
| `scripts/theme-tokens.mjs` | Danh sách token Figma được đưa vào theme (dùng chung với `../scripts/build-tokens.mjs`). Có 19 token màu riêng cho tag sidebar: 16 Base (yellow 50/100/200/600, blue 50/100/200/400, green 50/100/200/500, `color/opacity/{yellow/10,blue/10,green/8,red/10}`) và 3 Semantic cho Error (`surface/danger-muted`, `border/error-muted`, `border/error`); chữ dùng lại `color/neutral/950` và `color/base/white`. Không dùng token Button. |
| `scripts/serve.mjs` | Server Node xem bản build tĩnh. |
| `public/brand/smartads-symbol.svg` | Biểu tượng SmartAds xanh gốc. |
| `public/brand/ai-file-*.svg` | Các lớp icon file Markdown ở hai mode, tải từ Figma `361:864` và `361:2170`. |
| `public/brand/smartads-wordmark.svg` | Chữ SmartAds gốc. |
| `public/brand/smartads-powered-by.svg` | Chữ Powered by gốc. |
| `public/brand/smartads-fpt-online.svg` | Logo FPT Online gốc, dùng chung cho light và dark vì hai bản xuất giống hệt nhau. |
| `public/brand/source.json` | Nguồn Figma, node, kích thước tài nguyên. |
| `public/brand/smartads-favicon.svg` | Biểu tượng SmartAds xanh không chữ, SVG nguyên gốc từ Figma node 123:499, dùng làm favicon. |
| `scripts/site-info.mjs` | Lấy thời gian sửa gần nhất của mã nguồn, cấu hình và assets; sinh phiên bản và mốc Last update UTC+7. |
| `scripts/dev.mjs` | Chạy Next dev cùng bộ theo dõi thời gian cập nhật mã nguồn. |
| `src/data/site.generated.json` | Dữ liệu footer tự sinh; không sửa tay. Phiên bản hiện tại là 0.0.1. |
| `playwright.config.js` | Chrome, server test cổng 4322. |
| `tests/introduction.spec.js` | Test trang, liên kết, logo, search, bàn phím, clipboard, theme, mobile. |
| `tests/figma-resources.spec.js` | Test trang Resource / Figma và giao diện ở nhiều kích thước. |
| `tests/button-group-reference.spec.js` | Button Group: bản chép handoff đúng checksum, đủ 257 variant trong 9 bộ, kích thước, asset qua HTTP, copy HTML/CSS/JS chạy độc lập, focus/bàn phím/`aria-expanded`/Esc, cấu trúc trang, không lộ ID, không tràn ngang. Đặt `SDS_CAPTURE=1` để ghi ảnh vào thư mục task. |
| `tests/alert-reference.spec.js` | Alert: bản chép handoff đúng checksum, đủ 117 variant trong bốn bộ (nhãn đã đọc / suy / `[UNVERIFIED]` khớp 56 / 57 / 4), toast tĩnh theo Animation, Playground đổi bốn bộ và copy HTML/CSS/JS đúng source, toast chạy thật (tự đóng 5 giây, tạm dừng khi rê chuột, Interactive không tự đóng, Esc), reduced motion, cấu trúc trang, không lộ ID, không tràn ngang 1920–320 Light/Dark. `SDS_CAPTURE=1` ghi ảnh vào `SDS-workspace/ui-builds/2026-12-alert/out/website-check/`. |
| `tests/label-reference.spec.js` | Label: bản chép handoff đúng checksum, 72 variant trong năm bộ (đều đã đọc), mỗi badge tạm và mỗi avatar là một phần tử, mục sidebar ngay sau Input, không lộ định danh, Playground đổi bộ/boolean và ví dụ đếm ký tự, không tràn ngang 1440–320 Light/Dark. `SDS_CAPTURE=1` ghi ảnh vào `SDS-workspace/ui-builds/2026-12-label/out/website-check/`. |
| `tests/sidebar-tags.spec.js` | Kiểm tra tag sidebar: 22 tab có bài có In Review, tab chưa có bài không có tag, chữ và màu computed của 4 loại (fixture) ở Light/Dark, tương phản tối thiểu 4.5:1, hover/selected/focus, menu mobile, tên truy cập, không tràn ngang ở 1440/768/390/320, `tag` sai làm `prepare` lỗi, không bài thật nào dùng beta/new/error. `SDS_CAPTURE=1` ghi ảnh vào `SDS-workspace/ui-builds/2026-11-sidebar-status-tags/out/`. |
| `.gitignore` | Bỏ qua thư viện/output/cache khi dùng Git. |
| `node_modules/` | Thư viện npm; không sửa tay. |
| `.next/` | Cache/build Next, có thể sinh lại. |
| `out/` | HTML/CSS/JS và assets dùng cho static hosting. |
| `test-results/`, `playwright-report/` | Ảnh và kết quả kiểm tra tự sinh. |

## Ví dụ vận hành

### Mở file quy trình từ AI Agents

Mở `/introduction/ai-agents/`: card đầu là Markdown của bài AI Agents, sau đó là ba file tham chiếu `AGENTS.md`, `SDS-docs/content/rules/SDS-rules.md` và `SDS-docs/content/guides/workspace-guide.md`. Trình duyệt mở URL `.md` tương ứng, hiển thị file gốc thay vì một viewer trong trang AI Agents. Dùng Back của trình duyệt để quay lại. Khi sửa các file nguồn, chạy lại `npm run prepare:content` trong lúc dev hoặc `npm run build` cho bản preview/export. Ba file bổ sung được khai báo tại `src/data/ai-source-files.js`.

### Thêm file vào Resource / Figma

Menu **Resource → Figma file** mở trang nội bộ `/resource/figma/`. Card “Tài liệu nguồn” ngay dưới title/subtitle mở `content/pages/resource/figma.md`; các thẻ bên dưới mở file Figma trong tab mới và lấy dữ liệu từ `src/data/figma-files.json`. Danh sách hiện có hai file SmartAds đã được cung cấp; không tự đồng bộ toàn bộ tài khoản Figma. Quyền xem hoặc duplicate do chủ file thiết lập trong Figma.

Chỉ cần sửa `src/data/figma-files.json` để thêm, sửa, xóa hoặc đổi thứ tự thẻ. Mỗi phần tử có dạng:

```json
{
  "id": "ten-file-duy-nhat",
  "title": "Tên file hiển thị",
  "description": "Mô tả ngắn về mục đích sử dụng.",
  "url": "https://www.figma.com/design/FILE_KEY/TEN_FILE",
  "thumbnail": ""
}
```

- `id`: duy nhất, không trùng file khác. Thứ tự trong mảng là thứ tự hiển thị.
- `url`: dán link HTTPS thật của Figma. Để trống nếu chưa có link: thẻ hiện “Chưa có liên kết” và không thể mở. Link không phải Figma cũng được vô hiệu hóa.
- `thumbnail`: để trống để dùng logo Figma như mẫu. Nếu có ảnh bìa, đặt ảnh trong `public/resources/` và dùng đường dẫn `/resources/ten-anh.png`. Ảnh đang tải hoặc bị lỗi sẽ hiển thị logo dự phòng.
- Mảng rỗng `[]`: trang hiển thị “Chưa có file Figma”. Không cần API, database hay thao tác import trên trình duyệt.

Ví dụ prompt: **“Thêm file Figma [URL] tên [Tên file], mô tả [Mô tả] vào Resource / Figma của SDS; cập nhật figma-files.json và kiểm tra link.”**

Ở chế độ dev, lưu JSON để xem thay đổi. Với bản static/Live Server, chạy `npm run build` rồi tải lại trang để cập nhật thư mục `out/`.

| File | Vai trò |
| --- | --- |
| `src/data/figma-files.json` | Nguồn danh sách file do bạn quản lý. |
| `src/app/resource/figma/page.js` | Route trang tổng hợp. |
| `src/components/FigmaResources.js` | Lưới thẻ, ảnh dự phòng, trạng thái rỗng và không có link. |
| `src/lib/figma-resources.js` | Metadata trang, tìm kiếm, kiểm tra URL Figma. |
| `src/styles/figma-resources.css` | Token màu riêng của trang, light/dark, hover, active, focus, responsive. |
| `public/brand/figma/` | Các mảnh logo Figma gốc và nguồn asset. |
| `tests/figma-resources.spec.js` | Kiểm tra điều hướng, màu, focus, ảnh, tìm kiếm và responsive. |

Mẫu thẻ lấy từ Figma `sQYYGDipDACa8UIqgdWWZq`, node `9:4767`: preview 140px, khoảng cách lưới 24px, bo góc 10px. Lưới tự giảm số cột theo không gian còn lại. Hover/focus hiện “Open in Figma”; thiết bị cảm ứng luôn hiện nhãn hành động. Chữ dùng Public Sans; text trong body content có line-height 200%.

Sửa FAQ: mở `../content/pages/introduction/faq.md`, thay câu trả lời và updated, chạy `npm run prepare:content`, xem lại trang FAQ ở dev. Frontmatter bắt buộc gồm title, section, updated, status; `tag` là tùy chọn (thiếu thì In Review). Giữ draft cho nội dung chưa duyệt.

Sửa khoảng cách/độ rộng sidebar: sửa `src/styles/globals.css`. Sửa tìm kiếm/menu: sửa `src/components/DocsShell.js`. Người dùng giao việc cho Agent Core; Agent Core giao sub agent `website-builder`, agent này đọc `skills-source/sds-fe-website-builder/SKILL.md` ở gốc repo, sửa phần tương ứng và kiểm tra lại (quy trình: `SDS-docs/docs/_audit/agents/agent-core.md`).

`../content/guides/` là hướng dẫn vận hành dự án; `../content/pages/` là nội dung trên website. Không tạo bản sao bài viết thủ công.

## Figma và theme

Nguồn Figma cRZ5kIi4kD6j9lh1dbh5mh, snapshot 02/11/2026. Header dùng logo đầy đủ của node 123:497, ghép SVG nguyên gốc đúng tỷ lệ, giữ màu và lưu cục bộ.

Theme dùng Public Sans và các vai trò primary riêng theo mode: light `#048845`; dark `#8CC8A9` cho chữ/link/focus, `#57AF82` cho nền nút đầy với chữ `#09090A`. Script giữ tên nguồn, đổi / thành -, thêm prefix --sa- và ghi ID Figma trong CSS. Biến --sa-docs-* và kích thước bố cục là quyết định riêng cho website, không phải token sản phẩm đã phát hành. Không tự sửa Figma hoặc áp dụng rename map.

Bảng token trên website dùng cùng hierarchy: tên Figma và CSS variable là thông tin chính, kế đến là giá trị và alias/ngữ cảnh. Định danh kỹ thuật Figma không hiển thị trong prose, bảng, details, tooltip, accessible name, tìm kiếm hoặc code pane. `SourceDetails` chỉ giữ thông tin nguồn hữu ích và tên binding; control chỉ chứa ID bị bỏ. Tên CSS phải được sinh theo `../scripts/css-name.mjs`; không tự đặt alias khác trong component hiển thị.

`scripts/figma-presentation.mjs` sinh registry có phạm vi từ snapshot/manifest và bảng ánh xạ audit lâu dài `src/data/figma-presentation-labels.json`. `src/lib/figma-presentation.js` dùng registry để project đúng định danh đã biết sang tên dễ đọc; không xóa mọi cặp số có dấu hai chấm. `prepare.mjs` giữ Markdown/parser gốc, project HTML, heading, search index và bản sao trang dễ đọc. `figma-display.js` cung cấp cùng quy tắc cho React. Href Figma, URL asset, data attributes, DOM IDs, CSS class/variables, HEX, số đo, tỷ lệ và thời gian được giữ.

Code pane là bản trình bày: bỏ metadata chẩn đoán và thay source hook bằng nhãn dễ đọc. Clipboard và Preview vẫn dùng native source gốc, gồm audit attributes/wire keys cần cho runtime hoặc AI; chúng không bắt buộc giống pane từng byte. Không thay Button renderer hay source token/asset để che định danh. `tests/figma-presentation.spec.js` kiểm các canary và contract pane/clipboard/preview này.

Bare numeric pairs và checksum không được thay trong prose chỉ vì trùng registry: field ID dùng `reference`, cột audit được xác định theo header và inline reference dùng ngữ cảnh nguồn; tỷ lệ/thời gian được giữ. Nhập thêm nhãn bằng `node scripts/merge-figma-presentation-labels.mjs <incoming-map.json>`: merge chỉ thêm key, từ chối nhãn xung đột. `figma-presentation-required.json` giữ các key của overlay 165 mục first-seen để prepare dừng nếu bị thay bằng bản base thiếu extensions. First-seen snapshot không xác nhận nguồn tác giả hoặc biến nhãn trình bày thành tên Figma đã duyệt.

### Visual đã duyệt ngày 20/11/2026

| Nguồn dùng chung | Cách áp dụng |
| --- | --- |
| `src/components/TokenCatalog.js` | Catalog Text variables, spacing Figma và Color Alias Light: search/filter/count, badge tên Figma 13px + CSS variable 11px và copy. Color Alias bật `showColorSwatch` để hiện ô màu vuông 20×20px cạnh HEX và tắt `showSourceDetails`; metadata vẫn giữ ở source. Các catalog khác giữ metadata mở rộng. Hai variable spacing có tên CSS trùng được giữ riêng theo ID và vô hiệu hóa copy tên trùng để chờ đối chiếu. Icons/Logo giữ bộ lọc theo loại tài sản, cùng nhãn số kết quả và hành động xóa bộ lọc. |
| `src/components/DocsTableControls.js` | Bảng Markdown và React từ tám hàng có mật độ Thoáng/Gọn và sticky header trong vùng cuộn giới hạn chiều cao; dữ liệu và tỷ lệ cột không đổi. Toolbar được dọn khi đổi route. |
| `src/components/CodeSnippetTabs.js` | Viewer **chỉ đọc** với Preview/HTML/CSS/JavaScript, số dòng, màu cú pháp, copy và xem song song. Preview cách ly CSS docs, dùng đúng chuỗi HTML/CSS trong tab (hoặc `previewDoc` do trang tự dựng, như Avatar, vẫn chặn script); không gọi viewer là editor/runner cho component tương tác. |
| `src/components/ComponentReference.js`, `src/components/ComponentWorkbench.js`, `src/lib/component-docs.js` | Khung chung tám trang Component: wrapper `AvatarReference` / `CheckboxReference` / `RadioReference` / `ButtonReference` / `ButtonGroupReference` / `AlertReference` / `DatePickerReference` / `LabelReference` chọn bài và loại component. `ComponentReference` đọc marker `sds-playground`, `sds-variants`, `sds-examples`, `sds-component-source`; render Playground, ma trận, ví dụ cùng source và giữ chi tiết nguồn cuối trong disclosure. `ComponentWorkbench` dùng select native để chọn tổ hợp đã có nguồn; ba ma trận cũ hiển thị đồng thời theo set/kích cỡ, Button dùng catalog phân trang 24 mẫu. Ví dụ Preview/HTML có caption cho text slots minh họa. `component-docs.js` nối helpers/compiler canonical với viewer; không duy trì bộ CSS sản phẩm thứ hai. CSS docs chung ở `src/styles/component-reference.css`. |
| `src/lib/avatar-preview.js`, `src/lib/checkbox-preview.js`, `src/lib/radio-component.js` | Nguồn vanilla cho adapter chung. Avatar và Checkbox đọc nguyên khối fenced HTML/CSS/JS trong Markdown; Radio giữ source renderer và manifest SVG có ngày. Avatar giữ bốn set, ảnh Figma 400 × 400 và `src="avatar.png"` trong HTML copy. Checkbox giữ 64 primitive + 96 input. Preview tĩnh dùng selector/state chỉ của viewer, không thêm vào code bàn giao; iframe có CSP chặn script, font Public Sans local và Product Light. `AvatarPreview.js`, `CheckboxPreview.js`, `RadioPreview.js` là viewer cũ còn trong repo, không phải đường render hiện tại. |
| `src/components/SmartAdsLogoPreview.js` | Viewer thực tế ở `/foundation/logo/#logo-code-preview`, dùng các SVG gốc node `123:497` / `15828:129796`, giữ tỷ lệ nhóm 294.75 × 90px. Logo tĩnh không cần JavaScript; nút chọn variant thuộc viewer. Light export 02/11/2026; metadata Dark không ghi ngày riêng. |
| `src/styles/approved-docs.css`, `src/styles/component-reference.css` | Typography, bố cục và pattern dùng chung của cấu trúc duyệt 26/11/2026; khối Do/Don’t đầy đủ, Playground, controls, ma trận và ví dụ component. |
| `src/styles/avatar-preview.css`, `src/styles/checkbox-preview.css`, `src/styles/radio-preview.css` | Stylesheet viewer cũ còn trong repo; khung Component hiện tại dùng `component-reference.css`. |
| `src/styles/docs-explorers.css` | Style dùng chung của catalog, table toolbar và code viewer. Split preview/code xếp dọc dưới 1200px để giữ đủ chiều rộng logo. |

Các pattern đã được duyệt cho website tài liệu; không đổi trạng thái draft của nguồn dữ liệu hoặc phát hành API token/component sản phẩm. Asset website được lưu cục bộ theo nguồn: thương hiệu/Logo trong `public/brand/`, ảnh Avatar trong `public/figma/avatar/`, catalog MingCute trong `public/mingcute/`; không tham chiếu bản demo ngoài repo.

Theo yêu cầu ngày 20/11/2026, toàn website không dùng thanh tab “Tra cứu Foundation theo nhiệm vụ”. Khối Markdown nguồn giữ icon gốc, ngay dưới title/subtitle; không có TOC trong body, còn mục lục trang “On this page” là cột phải sticky từ 1280px (cập nhật 27/11/2026 theo lời duyệt người dùng, thay quyết định bỏ cột mục lục ngày 26/11/2026; xem mục “Mục lục trang (On this page)” trong [website-ui-rules.md](../content/rules/website-ui-rules.md)); các tab Preview/Code giữ theo nguồn. Spacing tiếp tục dùng phần mục đích gọn cùng sơ đồ Table Cell có binding nguồn.

## Kiểm tra

### UI dùng chung

`src/components/DocsPrimitives.js` chứa `SourceDetails` và `TokenBadge` cho website docs. `src/styles/docs-primitives.css` sở hữu base table (Markdown/Typography/Spacing), badge 13px/11px, metadata nguồn, heading section và control/empty state của catalog Icons/Logo. Đổi một pattern tại nguồn chung; stylesheet trang chỉ giữ layout/geometry đặc thù. Markdown renderer dùng cùng class và gọi canonical `cssVarName` cho các ô có header Token/Variable Figma. Không coi tên CSS tra cứu là API sản phẩm đã phát hành.

Audit phạm vi và đề xuất visual: `../docs/_audit/WEBSITE-UI-REVIEW-2026-11-19.md`. `tests/docs-ui-consistency.spec.js` kiểm 14 route Introduction/Resource/Foundation ở desktop/mobile và light/dark; tám trang Components có bài kiểm riêng. `tests/approved-visual.spec.js` phục vụ kiểm cấu trúc mới. Kết quả thực chạy được ghi trong báo cáo task, không suy PASS từ việc có test.

```powershell
npm run build
npm run test:e2e
```

Test cần Chrome cài trên máy; tự chạy server preview riêng. Bản đang triển khai trên Vercel được ghi ở đầu file; build cục bộ phục vụ review và không tự deploy khi chạy test. Khi xuất bản dùng `out/`, cấu hình domain và xem lại metadata trong `src/app/layout.js`.

## Sidebar theo Figma

Sidebar tham chiếu file sQYYGDipDACa8UIqgdWWZq, node 319:375: nhóm Getting Started giữ 7 trang Introduction; Resource / Figma file mở trang tổng hợp `/resource/figma/`. Foundation, Components và Patterns lấy danh sách từ `plannedNavigation` trong `src/lib/navigation.js`; 24 mục có đường dẫn riêng, trong đó Layout, Logo và Radio Button được bổ sung theo yêu cầu. `Foundation / Overview` đã bỏ vì trang chủ `Introduction / Overview` đảm nhiệm phần giới thiệu; mục chưa có file Markdown chính giữ trang trống. Xem `content-guide.md` trước khi tạo bài. Menu không có icon; mỗi mục đã có bài có thêm tag trạng thái chỉ có chữ (mục "Tag trạng thái sidebar" bên dưới). Logo rộng 110px; mọi chữ giao diện, kể cả code và phím tắt, dùng Public Sans.

Không còn Astro, Starlight, Pagefind hoặc cấu hình TypeScript trong mã nguồn website. Các thư mục `node_modules`, `.next`, `out` và `test-results` là thư viện hoặc kết quả sinh tự động của công cụ hiện tại. Chỉ sửa `src`, `public`, `scripts` và các file cấu hình khi phát triển.

## Tag trạng thái sidebar

Mục sidebar đã có bài có tag nhỏ (pill, chỉ chữ) cạnh tên tab: **In Review** (vàng), **BETA** (xanh dương), **New** (xanh lá), **Error** (đỏ). Tag này khác `status` ở tiêu đề trang (Bản nháp, Chờ duyệt, Beta, Ổn định), vẫn giữ nguyên.

- **Trường `tag` trong frontmatter** của bài: tùy chọn, giá trị `in-review`, `beta`, `new` hoặc `error`. Thiếu `tag` thì mặc định `in-review` (bài hoặc tab mới tạo tự có In Review, không cần ghi). Giá trị khác làm `npm run prepare:content` (và build) báo `Invalid tag`. `beta`, `new`, `error` chỉ dùng khi người dùng yêu cầu cụ thể; hiện chưa bài nào dùng. Hiện 22 tab có tag In Review: Getting Started 7, Figma file, Foundation 6, Components 8 (Avatar, Checkbox, Radio Button, Button, Button Group, Alert, Date Picker, Label). Tab chưa có bài (Badge…) không có tag.
- **Luồng dữ liệu:** `scripts/prepare.mjs` ghi `tag` vào `docs.generated.json` và sinh `src/data/sidebar-tags.generated.json` (id bài → tag); `DocsShell` đọc file nhỏ này cho cả sidebar desktop và menu mobile. Không sửa file sinh bằng tay.
- **Code:** chữ, giá trị hợp lệ, mặc định và `resolveSidebarTag` ở `src/lib/sidebar-tags.js`; component `src/components/SidebarTag.js`; style Light/Dark `src/styles/sidebar-tags.css`; màu là token SDS khai báo trong `scripts/theme-tokens.mjs` (bảng màu và tương phản: `../content/rules/website-ui-rules.md`, mục Tag sidebar). Tag là phần tử anh em của link nên text link vẫn là tên tab; link có `aria-describedby` trỏ tới tag.
- **Test:** `tests/sidebar-tags.spec.js` (`npx playwright test tests/sidebar-tags.spec.js`). Chạy `SDS_CAPTURE=1` để ghi ảnh 1440/390, Light/Dark.
- **Thêm tag khác cho một bài khi người dùng yêu cầu:** thêm `tag: beta` (hoặc `new`, `error`) vào frontmatter của bài đó, chạy `npm run prepare:content` rồi build; không cần sửa code.

## Icon

Icon chức năng của **website docs** dùng [Tabler Icons](https://tabler.io/icons) qua gói `@tabler/icons-react`. `src/components/Icon.js` ánh xạ tên chức năng sang named imports Tabler; Markdown có thể dùng `span data-icon` với tên đã khai báo, được `scripts/prepare.mjs` render thành SVG Tabler khi build. Trang [Foundation / Icons](/foundation/icons/) phục vụ **icon sản phẩm SmartAds** từ [MingCute](https://www.mingcute.com/) public: `@mingcute/svg@3.1.0` sinh catalog và file tải local khi prepare. Sơ đồ ba bước giải thích luồng GitHub → cài gói SVG → asset SmartAds; nút **GitHub MingCute** có giao diện cùng vai trò với nút GitHub ở header và dẫn tới [repository chính thức](https://github.com/mingcute-design/mingcute-icons). Bài Markdown hướng dẫn cài đúng phiên bản và sao chép SVG vào dự án HTML/CSS/JS thuần. Không thay bộ icon của docs shell theo catalog này. Với sản phẩm, copy SVG inline hoặc HTML thuần từ trang Icons; alias `--sa-icon-*` vẫn ở trạng thái đề xuất. Logo SmartAds giữ SVG thương hiệu Figma; sidebar docs không có icon (tag trạng thái chỉ có chữ).

## Public Sans / primary

Font source: Google Fonts Public Sans. Local font files and license: public/fonts/public-sans/. CSS: src/styles/public-sans.css (400, 500, 600, 700; normal and italic). No Fontsource dependency. Primary roles in `src/styles/globals.css`: light `--sa-docs-primary` and `--sa-docs-primary-fill` = `#048845`; dark primary text/link/focus = `#8CC8A9` (`color/primary/200`, `VariableID:6:25`), dark filled action = `#57AF82` (`color/primary/300`, `VariableID:6:26`) with `#09090A` text. Đây là quyết định cho website docs, không đổi generated CSS hay semantic token sản phẩm.

## Header

Nhãn search responsive giữ một dòng và dùng ellipsis khi thiếu chiều rộng; icon/`Ctrl K` không co. Dưới breakpoint mobile hiện có, nút giữ cách hiển thị chỉ icon và tên truy cập/shortcut. Kiểm hồi quy: `npm run test:e2e -- tests/header-search-responsive.spec.js`.

Header theo Figma node 319:785 (light) và 326:1497 (dark): logo 110px, các nút tìm kiếm/GitHub/chuyển giao diện cao 36px. Icon tìm kiếm và vòng tròn chuyển chế độ dùng Tabler. Nút GitHub mở repository SmartAds trên GitHub trong tab mới; icon trắng và đen 20×20px lấy đúng từ node Figma 325:1491 và 326:1909, lưu cục bộ trong `public/brand/`. GitHub đổi từ nền đen chữ trắng sang nền trắng chữ đen, có trạng thái hover, active và focus.

Vùng bài viết dùng padding trái/phải 320px từ màn hình 1920px. Padding giảm theo các mốc 1600px (240px), 1440px (160px), 1200px (96px), 960px (64px), rồi giảm tiếp trên tablet/mobile để giữ nội dung đọc được. Sidebar rộng 240px; ở màn nhỏ hơn 768px, menu chuyển vào nút mở menu trên header.

Tiêu đề nhóm sidebar dùng Public Sans 12px, đậm 600, màu `#737373` ở light mode và `#A1A1A1` ở dark mode. Chữ trong mục menu lần lượt là `#1F1F1F` và `#FAFAFA`. Toàn bộ chữ trên website dùng Public Sans; body content có line-height 200%, còn header/sidebar giữ 120%. Cỡ chữ body content dùng dãy `11, 12, 13, 14, 16, 18, 20, 24, 28, 32px` cho website docs, chưa phải thang typography sản phẩm SDS. Chữ đen chính dùng `#1F1F1F`, còn các màu chữ phụ giữ theo ngữ cảnh. Nền trang và sidebar ở dark mode là `#09090A`; mục sidebar đang chọn hoặc hover là `#1F1F22`. Hai nút chuyển trang cuối bài cao 36px, bo góc 8px theo Figma node 331:3390.

Các nút chuyển trang trong vùng nội dung (cặp nút nhỏ trên thanh công cụ và cặp nút cuối bài) dùng nền `#F5F5F5` / chữ `#171717` ở light mode theo Figma node 323:1461; nền `#262626` / chữ `#FAFAFA` ở dark mode theo node 333:3494. Header lấy cùng màu nền với body ở cả hai mode.

Trong dark mode, đường viền dưới header và bên phải sidebar là `#222222`. Thanh cuộn riêng của sidebar dùng bản mảnh, rộng 8px trên trình duyệt WebKit/Chromium và `thin` trên Firefox, cho cả light và dark mode.

Dark logo dùng các SVG gốc từ SmartAds Design System node 15828:129796 trong header, mobile menu và footer, không có nền trắng. Phần FPT Online dùng chung asset với light mode vì hai SVG gốc giống hệt nhau. Các icon chức năng dùng Tabler, riêng icon GitHub của nút header dùng hai SVG gốc từ Figma theo yêu cầu thiết kế.

## Button — nguồn và kiểm tra

Components / Button tại `/components/button/` dùng bài `content/pages/components/button.md` và `ButtonReference` trên khung `ComponentReference`. Dữ liệu có đủ 3.045 variant thực: `button-main-system` 1.440, `button-state` 1.600, `Interaction` 2 và `_focus-ring` 3. Full geometry/variables đọc 27/11/2026; Auto Layout supplement và một phần asset context đọc 30/11/2026. Hai bộ cuối là helper trang trí, không được biến thành nút native.

`src/lib/button-component.js` là compiler pure JavaScript canonical dùng chung cho website và native handoff. Input truyền qua đối số; không phụ thuộc React/Next hoặc thư mục task lúc chạy/build website. Compiler chỉ sinh HTML/CSS cho mẫu/trang đang xem và các state peer thực có (608 nhóm × 5 state); không dựng 3.045 mẫu cùng lúc. `ComponentCatalogMatrix` tìm theo tên/node ID, lọc theo bộ/thuộc tính và phân trang tối đa 24 mẫu trong một iframe; ba component cũ giữ ma trận hiện có.

Preview Playground, ví dụ và HTML/CSS copy dùng cùng compiler: mỗi nút có một cây nội dung, CSS chuyển thuộc tính trên các node đó theo thứ tự Disable → Press → Focus → Hover → Default, với điều kiện loại trừ nhau. Không sao chép cây nội dung theo state; chỉ các decoration nguồn như focus ring xuất hiện khi cần. Chỉ matrix dùng `staticState` để giữ nguyên cây/trạng thái nguồn đã chọn. Boolean chỉ tác động đúng reference được xác minh, không tăng số variant. `src/data/button-recipes.json` là overlay ví dụ minh họa riêng, không sửa snapshot Figma: text thay thế dùng intrinsic width theo `WIDTH_AND_HEIGHT`, giữ nguyên padding Auto Layout. Ví dụ giữ hai tab Preview/HTML và hành động **Sao chép CSS** của cả recipe; không dùng riêng CSS Playground để chạy ví dụ nhiều loại nút. Lưu/Hủy và Do/Don't có cùng ngữ cảnh biểu mẫu chỉnh sửa; icon-only có nhãn truy cập. Product Light theo D9 giữ riêng với docs Dark.

38 SVG giữ nguyên bytes và intrinsic theo certificate từng nhóm; mask chỉ được bật sau kiểm shape/alpha/màu/geometry/boundary, không sửa path hoặc thay bằng MingCute. Asset stop dùng `renderTargetNodeId`, giữ riêng provenance `sourceImageNodeId`; wrapper có paint/Boolean riêng vẫn được render (đặc biệt node `12929:15964`). Hai fill xanh dương trên vector cao 0 không đóng góp pixel nhưng vẫn giữ trong dữ liệu audit; không bỏ nét stroke có diện tích thật. Không ship PNG thử nghiệm bị loại.

`scripts/import-button-source.mjs <đường-dẫn-button-source.json>` nhập manifest nguyên byte vào `src/data/button-source.json`, ghi hash/kiểm CSS tiêu thụ A/B vào `src/data/button-import.json`, kiểm/copy asset và Public Sans 600 theo manifest. E/NOT FOUND chỉ giữ trace và observed literal, không phát hành token hoặc theo alias chain sang CSS không qua gate. Normal build đọc input lâu dài trong website. Font-face và asset URL được ghi rõ trong CSS native; handoff mirror đủ file cùng OFL để chạy ngoài docs qua static server.

`scripts/check-button-native.mjs <manifest>` kiểm standalone độc lập docs; `--target-assets asset-28,asset-33,asset-34` kiểm các nhóm có rủi ro riêng. Script giữ scope partial khi certificate chưa đầy đủ và không tự cấp approval. Kết quả native/UI/build thực chạy được ghi trong task QA; sự tồn tại của script không phải kết luận PASS.

## Căn giữa component trong preview

Playground, ví dụ và catalog của cả tám trang component dùng `specimenStage` trong `src/lib/component-docs.js`: một wrapper riêng cho toàn bộ component, căn giữa ngang/dọc khi vừa vùng xem. Khi mẫu lớn hơn khung, auto margin trở về đầu ở trục thiếu chỗ và vùng mẫu cuộn nội bộ tới đủ bốn cạnh; kích thước và bố cục bên trong component giữ nguyên. Caption Light nằm ngoài vùng căn giữa. Không đưa wrapper này vào mã copy hoặc native source; cấu trúc PlaygroundBox, Thuộc tính bên cạnh và code 240px được bảo toàn.

## Date Picker — nguồn và kiểm tra

Components / Date Picker tại `/components/date-picker/` dùng bài `content/pages/components/date-picker.md` và `DatePickerReference` trên khung `ComponentReference` / `ComponentWorkbench` chung. Sidebar đặt Date Picker sau Input. Catalog gồm 35 variant (11 trigger, 10 panel, 14 calendar cell), đọc trực tiếp Figma ngày 03/12/2026 bằng tài khoản `info@smartads.tech`; dữ liệu bền ở `src/lib/date-picker/inventory.json`, `coverage.json` và `token-contract.json`. Normal build không đọc thư mục task.

Ba nhóm hiển thị trực tiếp dưới heading Date Picker / Primitive — panel lịch / Primitive — calendar cell dùng các marker `sds-variants`, `sds-date-picker-panels`, `sds-date-picker-cells`. Mỗi nhóm là một scope của catalog dùng chung, lần lượt 11/10/14 mẫu; không nhân đôi toàn bộ 35 mẫu hoặc bắt người đọc tìm primitive qua dropdown bộ component.

`primitive-source.json` ghi lần đọc mới bộ calendar cell: inventory vẫn 14, nhưng Date layer của From/To có kích thước tường minh 40×40px, thay cho suy luận height auto 36,8px trước đó. Pseudo-layer tròn và connector 20×40px giữ kích thước riêng, căn giữa cả khi row nguồn cao 36,8px; hit target và panel geometry không bị kéo giãn. Runtime dùng một vòng tròn không connector cho lựa chọn đang chờ/ngày đơn và đầu mút ở ranh giới tuần; phần giữa khoảng dùng các góc trái/phải và màu ngoài tháng đã xác minh. Đây là xử lý range của ví dụ, không thêm variant Figma.

Lượt đọc bổ sung cùng ngày tại bộ `_date-picker` xác nhận Hover/Focus/Press đều giữ nhãn trước, icon ở phải; CSS không đảo icon khi hover/focus/active. `alignment-source.json` ghi ba context mới thay thế thông tin icon-leading trong cache lịch sử. Panel mở vẫn căn phải với trigger; From date nối dải bên phải, To date nối bên trái. Docs chỉ căn giữa toàn bộ composite nhìn thấy.

Ở runtime PC và Mobile, Placeholder giữ 142px khi đóng / 143px khi mở. Sau Apply, nhãn khoảng ngày chuyển sang kích thước Default tối thiểu 214px và hug nội dung dài để chữ/icon luôn nằm trong viền; Cancel/Escape phục hồi cùng nhãn và kích thước đã xác nhận. Đây là xử lý hiển thị của bản triển khai, không thêm variant Figma; 11 trigger trong catalog vẫn giữ đúng width nguồn.

Các panel đầy đủ khóa allocation nội tại theo source: preset 146px; cặp lịch 625px ở Input Months Style 1 và 641px ở các bộ hai tháng còn lại. Period months có thêm divider đầu 1px nên tổng là 788px; Input có tổng 771/787px. Preset, content và calendar pair không chia đều `flex:1`; footer nằm trong đúng content 625/641px. `tests/date-picker-full-panel.spec.js` kiểm cả các cột, hai lịch, 14 nhãn thứ, date grids, hai input và Cancel/Apply bên trong panel, cùng catalog/Playground/ví dụ; outer bbox riêng lẻ không đủ chứng minh không clipping.

`src/lib/date-picker/native/date-picker.js` là compiler và module hành vi HTML/JavaScript thuần; `date-picker.css` giữ style sản phẩm Light. Playground, ma trận, ví dụ, mã sao chép và trang độc lập `/date-picker/` dùng cùng compiler; không có bản React mô phỏng. `scripts/prepare-date-picker.mjs` sinh HTML/CSS/JS ở `public/date-picker/` từ nguồn đó khi prepare. Năm SVG trong `public/date-picker/assets/` giữ nguyên bytes và tỷ lệ từ Figma; font Public Sans ở `public/fonts/public-sans/`. Khi bàn giao ngoài website, giữ các đường dẫn `/date-picker/` và `/fonts/` tại static server hoặc đổi prefix theo nơi đặt file.

Mã module xuất `renderDatePicker`, `renderCalendarPanel`, `renderCalendarCell` và `initDatePickers(document)`. Hàm init trả cleanup và tránh gắn listener trùng; nhiều instance độc lập. Chọn hai ngày rồi Apply phát `sa-date-change` với `detail.start/end` dạng ISO date; Cancel, Escape hoặc bấm ngoài hủy bản chọn nháp. Mũi tên, Home/End và Page Up/Down di chuyển focus; Shift + Page Up/Down đổi năm. Phép tính UTC kiểm leap day và chặn ngày tràn tháng khi đổi tháng. Trường nhập dùng `dd/mm/yyyy`, validation có thông báo và không áp dụng giá trị sai. Những hành vi này là chính sách của ví dụ triển khai, chưa xác minh prototype/nghiệp vụ SmartAds; preset dùng ngày hiện tại của trình duyệt tính theo UTC. Không tạo min/max date hoặc biến thể Error/Disabled/Dark.

Ma trận giữ nguyên text, highlight ngày 30→5 và footer 26/10/2024→04/11/2024 của specimen; khi mở bằng trigger, bản chọn nháp tương tác dùng hai ngày footer. Geometry PC/Mobile giữ theo nguồn và cuộn nội bộ ở viewer hẹp; chưa xác minh breakpoint sản phẩm. Theme docs Dark không đổi màu component. Giá trị A/B dùng CSS custom property canonical với fallback nguồn; E/NOT FOUND giữ literal đã đọc. Không đưa raw Figma IDs hoặc URL asset MCP tạm vào mã bàn giao.

Kiểm tra phạm vi: `npm run build` và `npx playwright test tests/date-picker-reference.spec.js`. Trang độc lập có hai instance để kiểm hành vi ngoài docs shell; không dùng sự tồn tại của test làm kết luận PASS. Kết quả thực chạy và kiểm đối chiếu độc lập nằm trong task Date Picker.

## Playground chung

Section Playground của cả tám trang component dùng `ComponentPlayground` (`src/components/ComponentWorkbench.js`) → `src/components/PlaygroundBox.js`: preview trái, thuộc tính phải (từ 768px trở xuống nằm dưới), vùng mã cao 240px với tab HTML/CSS/JavaScript và một nút “Copy code”; icon “Phát lại” ở đầu box khi model có `replay`. `src/lib/code-format.js` định dạng mã khi hiển thị và sao chép (file native không đổi); “Copy code” chép đúng bản đang hiển thị, đã che định danh Figma. Khung “Ví dụ thực tế” vẫn dùng `CodeSnippetTabs`. Quy tắc: `../content/rules/website-ui-rules.md` mục “Playground”. Kiểm: `tests/playground.spec.js` (box, 240px, định dạng, Copy code, vị trí thuộc tính, không tràn ngang; thêm trang component mới vào danh sách) và `tests/code-format.spec.js` (định dạng ổn định, không đổi DOM/quy tắc CSS). `SDS_CAPTURE=1` ghi ảnh vào `SDS-workspace/ui-builds/2026-12-playground-layout/out/`.

## Label — nguồn và kiểm tra

Components / Label tại `/components/label/` dùng bài `content/pages/components/label.md` (draft) và `LabelReference` trên khung `ComponentReference`; sidebar đặt ngay sau Input. Một Playground chọn năm bộ: `primitive-label` và bốn **bộ nội bộ** `_content-label`, `_count-character`, `_hint-text`, `_password-strength`; catalog 72 variant thực có.

- **Handoff:** `src/lib/label/native/` chép nguyên văn từ `SDS-workspace/ui-builds/2026-12-label/out/native/` (`label.css`, `label.html`, `label.js`, `avatar.css`); `inventory.json` và `verification-status.json` chép từ `source/`. `model.js` dựng mẫu theo `tools/build-html.mjs`, thêm boolean Figma làm thuộc tính Playground.
- **Asset:** `public/label/assets/` (SVG và `avatar.png`); font dùng `/fonts/public-sans/`. Bộ fluid được đặt trong khung rộng đúng metadata chỉ ở preview và ma trận, không vào mã sao chép của Playground.
- **Avatar:** dùng `avatar.css` của task, chỉ ghép vào CSS khi mẫu có avatar; CSS nằm trong iframe preview cách ly nên không đụng viewer Avatar.
- **Badge TẠM:** class `sa-label__badge--draft`, ghi chú “Badge tạm – sẽ thay bằng component Badge” và comment trong mã. Khi có component Badge của người dùng phải nhắc và thay (vị trí: `source/spec.md` §9 của task).
- **Đếm ký tự trong preview:** `label.js` tìm ô nhập bằng `document` toàn cục nên không thấy ô trong iframe; `enhanceLabels` trong `model.js` gắn lại cùng hành vi cho tài liệu preview.

## Alert — nguồn và kiểm tra

Components / Alert tại `/components/alert/` dùng bài `content/pages/components/alert.md` và `AlertReference` trên khung `ComponentReference`. Một Playground có bộ chọn bốn bộ (`alert-plain-inline`, `toast-alert`, `inline-alert`, `_notification-alert`; bộ cuối là bộ nội bộ và được ghi rõ); phần Biến thể chia theo bốn mục H3 của bài, catalog 117 variant phân trang 24 mẫu.

- **Handoff:** `src/lib/alert/native/` là bản chép nguyên văn từ `SDS-workspace/ui-builds/2026-12-alert/out/native/` (`alert.css`, `alert.html`, `alert.js`, `button-slot.css`, `button-slot.html`); checksum được kiểm trong test. Không sửa tay; đổi ở task rồi chép lại.
- **Dữ liệu:** `src/lib/alert/inventory.json`, `verification-status.json` (56 đã đọc · 57 suy từ biến thể cùng bộ · 4 `[UNVERIFIED]`) và `button-slot.json` (markup nút Button lồng bên trong) chép từ `source/` của task. `model.js` dựng mẫu theo số liệu đó (mirror `tools/build-html.mjs`); ô `[UNVERIFIED]` hiện ghi chú thay vì mẫu, ô suy hiện nhãn trong ma trận và dòng ghi chú trong Playground.
- **Asset và font:** 14 SVG ở `public/alert/assets/` (CSS/HTML nạp `/alert/assets/`); font Public Sans dùng `/fonts/public-sans/`. Nút hành động là component Button nên mã CSS có kèm `button-slot.css`. Mỗi nút nhúng là một `<button class="sa-button sa-button--<type> sa-button--xs">`, hover / focus-visible / active / disabled viết bằng CSS trên chính nút (02/12/2026).
- **Hành vi:** preview gắn `initAlerts` của handoff vào tài liệu iframe (`enhanceAlerts` trong `model.js`). Single/Multi line tự đóng sau 5 giây, tạm dừng khi rê chuột hoặc focus; Interactive không tự đóng; Esc hoặc nút đóng tắt ngay. Nút chỉ có biểu tượng làm mới (Tabler `refresh`, tên truy cập và tooltip "Phát lại") nạp lại preview để toast hoặc khối đã đóng hiện lại: ở đầu box Playground (`PlaygroundBox`) và cạnh nút Sao chép trong khung Ví dụ (`CodeSnippetTabs`); nút này thuộc viewer docs (prop `replay`), không nằm trong mã sao chép. `viewerCss` chỉ để preview (không vào mã sao chép): chiều rộng tối thiểu của khối inline có nút hành động.
- **Nhãn định danh:** từ 02/12/2026 handoff native không còn mã node Figma; các mã của bộ và variant trong dữ liệu và bài vẫn có nhãn trong `src/data/figma-presentation-labels.json` (và bản nguồn của task ẩn định danh); giữ nguyên các mục đã có của Button và Button Group.

## Button Group — nguồn và kiểm tra

Components / Button Group tại `/components/button-group/` dùng bài `content/pages/components/button-group.md` và `ButtonGroupReference` trên khung `ComponentReference`. CSS/JavaScript của Button Group độc lập với Button (không dùng `button-component.js`); riêng recipe 6 của handoff (split Type=Group) chèn nút Button có sẵn nên cần CSS Button qua `button-slot.css`.

| File | Vai trò |
| --- | --- |
| `src/lib/button-group/native/button-group.{css,html,js}` | Bản chép nguyên văn handoff HTML/CSS/JS (01/12/2026). Không sửa tại đây; nguồn đổi thì chép lại và cập nhật checksum trong test. |
| `src/lib/button-group/native/button-slot.{html,css}` | Nút của component Button cho riêng split Type=Group: một `<button>` với trạng thái bằng CSS trên chính nút, sinh ở task. CSS nạp `../figma/button/`, website đổi thành `/figma/button/` (asset ở `public/figma/button/`). |
| `src/lib/button-group/inventory.json` | Kiểm kê 9 bộ, 257 variant thật có, đọc Figma 01/12/2026. |
| `src/lib/button-group/verification-status.json` | Trạng thái từng variant: 60 đã đọc, 106 suy từ biến thể cùng bộ, 88 `[UNVERIFIED]`, 3 helper. Model báo lỗi build nếu lệch với mẫu đang vẽ. |
| `src/lib/button-group/model.js` | Adapter docs: ghép class handoff theo variant, đổi tiền tố asset sang HTTP, selector state tĩnh cho ma trận. |
| `public/button-group/assets/` | 27 SVG nguyên bản. Font dùng `public/fonts/public-sans/` (trùng byte với bản handoff). |

Build chỉ đọc các file trong website. Preview và mã copy cùng nguồn; chỉ đổi `../assets/` thành `/button-group/assets/` và `../fonts/` thành `/fonts/`, ví dụ minh họa bỏ dấu ngoặc vuông ở nhãn. Preview chặn script trong khung, nên trang tài liệu gắn `initButtonGroups` vào khung preview để thử `aria-expanded` và Esc. 88 variant chưa có nguồn style (nút xóa, split, split primary Published, sync-fetch) hiện ghi chú `[UNVERIFIED]` thay cho mẫu; 106 variant suy từ biến thể cùng bộ vẫn vẽ và gắn nhãn “Suy từ biến thể cùng bộ, chưa đối chiếu Figma” ở ma trận và Playground; hai bộ helper (3 variant) hiện ghi chú.

Nhãn hiển thị cho định danh của Button Group (76 mục: bộ, variant, nút Button lồng bên trong và các node nêu trong CSS/HTML handoff) nằm cùng 89 mục của task ẩn định danh trong `src/data/figma-presentation-labels.json`, file mà `scripts/figma-presentation.mjs` đọc để dựng registry (không sửa tay `figma-identifiers.generated.json`). Cùng 76 mục cũng nằm trong bản nguồn `SDS-workspace/ui-builds/2026-12-hide-figma-identifiers/source/figma-presentation-labels.json`; khi đồng bộ hai file phải giữ các mục này, nếu không code pane lộ lại mã node. Lớp che dùng chung `src/lib/figma-presentation.js` đã bắt đuôi viết tắt `/\d{4,}` và định danh đứng trước dấu ":".

## Radio Button — source và kiểm tra

`RadioReference.js` gọi khung `ComponentReference` / `ComponentWorkbench` chung; adapter `src/lib/component-docs.js` đọc `src/lib/radio-component.js` và `src/data/radio-figma.json` cho `/components/radio-button/`. Dữ liệu source giữ 32 primitive + 48 input, tên/ID/kích thước Figma và 33 SVG export; `data-sa-state` chỉ phục vụ mẫu trạng thái tĩnh, bỏ khi dùng tương tác thật. Hai ngoại lệ Focus Radio Only và halo sm giữ theo source. `tests/radio-reference.spec.js` kiểm footprint/IDs, tổ hợp thật, SVG/focus ngoại lệ, font, source parity, nhóm native/keyboard/disabled, theme và viewport. Xem `docs/_audit/RADIO-BUTTON-SOURCE-2026-11-25.md` (từ SDS-docs) cho evidence và giới hạn binding; kết quả kiểm cũ ngày 25/11 không thay cho kiểm lại khung mới.
