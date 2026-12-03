# Sắp xếp bài Markdown cho SDS Docs

Mỗi mục đã có nội dung trong sidebar có **một file Markdown chính** dưới `SDS-docs/content/pages/`. File này là nguồn bài và metadata của website; trang Typography dùng thêm snapshot Figma để dựng catalog specimen, còn Resource / Figma dùng thêm JSON cho danh sách thẻ. Bản tại `public/source/docs/` và `out/source/docs/` được sinh từ Markdown để người đọc mở file `.md` gốc. Khối “Tài liệu nguồn” luôn nằm ngay dưới title/subtitle của trang đã có nội dung. Không viết hai bản nội dung cho cùng một mục và không sửa file trong hai thư mục output.

## Code trong bài Component

Code component từ Figma và code bàn giao dùng **HTML/CSS/JavaScript thuần** theo [component-code-rules.md](../rules/component-code-rules.md). Tổ chức ví dụ thành HTML, CSS và JavaScript khi có tương tác; ghi token/asset phụ thuộc, nguồn Figma, state/responsive và cách chạy độc lập. Preview dùng cùng source được copy, còn viewer/nút copy của website có thể giữ React. Không trình bày JSX hoặc TypeScript như code component sản phẩm.

## Cấu trúc trình bày

Áp dụng [website-ui-rules.md](../rules/website-ui-rules.md), mục “Cấu trúc nội dung đã duyệt” (26/11/2026) và contract marker. Nội dung Component đi theo sáu khối; Foundation giữ catalog đặc thù; Introduction/FAQ/Glossary/Resource viết theo nhiệm vụ. SourceFileLinks gốc ngay dưới title/subtitle; không metadata strip hoặc section API. Không viết TOC trong body: mục lục “On this page” do website tự sinh từ H2/H3 (từ 27/11/2026, xem mục “Mục lục trang (On this page)” trong website-ui-rules.md), nên đặt heading H2/H3 rõ nghĩa. Ngày `updated` là ngày biên tập, không thay ngày đọc Figma trong sources.

## Cây thư mục

```text
SDS-docs/content/pages/
├─ index.md                         # Introduction / Overview
├─ introduction/                    # 6 bài Introduction còn lại
├─ foundation/                      # Nền tảng thiết kế; đã có Colors, Typography, Spacing, Layout, Icons và Logo
├─ resource/                        # Resource / Figma: metadata và hướng dẫn trang
├─ components/                      # Một component = một file chính
└─ patterns/                        # Một pattern = một file chính
```

`AGENTS.md` ở gốc dự án và các file trong `SDS-docs/content/rules/`, `SDS-docs/content/guides/` là **quy tắc và hướng dẫn vận hành**, không phải bài Foundation/Component/Pattern. Trang AI Agents hiển thị file bài chính trước ba file tham chiếu đã chọn. Mỗi trang đã có nội dung có thẻ mở Markdown chính ngay dưới title/subtitle. `variable-figma-export/` là bản chụp dữ liệu Figma, không phải nơi viết bài. Resource / Figma dùng `resource/figma.md` cho title/subtitle và hướng dẫn, còn danh sách thẻ lấy từ `SDS-docs/website/src/data/figma-files.json`.

Định danh kỹ thuật có thể giữ trong Markdown gốc/tables/code phục vụ AI hoặc parser; bản render phải dùng projection theo `website-ui-rules.md`, mục “Định danh Figma và bản hiển thị” (01/12/2026). Viết prose theo tên token/style/thuộc tính và link thiết kế; không hướng người đọc tìm ID trong details, không đổi raw binding keys hoặc xóa dữ liệu compiler để che ID. Nhãn SourceFileLinks dễ đọc, href Figma và link Markdown gốc giữ nguyên.

## Tên file tương ứng với từng mục sidebar

Đường dẫn trong bảng tính từ `SDS-docs/content/pages/`. Tên file dùng chữ thường, dấu `-` thay cho khoảng trắng, giữ nguyên tên route hiện có.

| Nhóm | Mục sidebar | File Markdown chính |
| --- | --- | --- |
| Introduction | Overview | `index.md` |
| Introduction | Design System? | `introduction/design-system.md` |
| Introduction | Principles | `introduction/principles.md` |
| Introduction | Getting Started | `introduction/getting-started.md` |
| Introduction | AI Agents | `introduction/ai-agents.md` |
| Introduction | FAQ | `introduction/faq.md` |
| Introduction | Glossary | `introduction/glossary.md` |
| Resource | Figma file | `resource/figma.md` |
| Foundation | Colors | `foundation/sds-color.md` |
| Foundation | Typography | `foundation/typography.md` |
| Foundation | Spacing | `foundation/spacing.md` |
| Foundation | Layout | `foundation/layout.md` |
| Foundation | Icons | `foundation/icons.md` |
| Foundation | Logo | `foundation/logo.md` |
| Components | Button | `components/button.md` |
| Components | Button Group | `components/button-group.md` |
| Components | Badge | `components/badge.md` |
| Components | Card | `components/card.md` |
| Components | Input | `components/input.md` |
| Components | Date Picker | `components/date-picker.md` |
| Components | Dialog | `components/dialog.md` |
| Components | Select | `components/select.md` |
| Components | Checkbox | `components/checkbox.md` |
| Components | Radio Button | `components/radio-button.md` |
| Components | Switch | `components/switch.md` |
| Components | Alert | `components/alert.md` |
| Components | Avatar | `components/avatar.md` |
| Components | Tooltips | `components/tooltips.md` |
| Patterns | Forms | `patterns/forms.md` |
| Patterns | Data Tables | `patterns/data-tables.md` |
| Patterns | Navigation | `patterns/navigation.md` |

Mục `Foundation / Overview` đã được bỏ vì không có bài riêng và trùng mục đích với `Introduction / Overview` ở trang chủ. **Colors** có `foundation/sds-color.md`; **Typography** có `foundation/typography.md`; **Spacing** có `foundation/spacing.md` và quy ước numeric `--sa-space-*` đã được duyệt cho website docs; **Layout** có `foundation/layout.md` ở trạng thái draft, dựa trên snapshot viewport/grid và node Figma, chưa công bố breakpoint sản phẩm đã duyệt; **Icons** có `foundation/icons.md` ở trạng thái draft, catalog public MingCute `@mingcute/svg@3.1.0` với 2.263 tên và hai style; **Logo** có `foundation/logo.md` ở trạng thái draft với 177 biến thể SVG xuất từ node Figma `123:153` và PNG render từ từng SVG. Các bản PNG trong catalog Logo không phải bản xuất PNG gốc riêng của Figma; chưa xác minh được email qua `whoami` và chưa đối chiếu riêng mọi biến thể. Components có bảy bài Avatar, Checkbox, Radio Button, Button, Button Group, Alert và Date Picker; 10 mục Components/Patterns khác giữ trang trống cho tới khi có file chính tương ứng. Thêm file đúng đường dẫn trong bảng rồi build để route hiển thị bài viết và khối Markdown nguồn ngay sau title/subtitle. Icons dùng `/foundation/icons/` để tìm, lọc, copy và tải SVG từ gói MingCute; tên CSS alias ở đây chưa phải token sản phẩm đã duyệt.

**Button** có `components/button.md` tại `/components/button/` (in-review): 3.045 variant thực thuộc bốn set, full node-values/81 bindings/122 Light alias records ngày 27/11/2026, icon context và ba AutoLayout flags bổ sung 30/11/2026. Preview/copy và native handoff dùng cùng renderer JavaScript thuần `website/src/lib/button-component.js` cùng input bền `website/src/data/button-source.json`; không phụ thuộc thư mục task khi normal build. 3.800 glyph slots dùng 38 SVG nguyên byte có certificate theo nhóm; preserve Boolean boundary, helper trang trí và ngoại lệ source. Product chỉ Light; đây chưa phải thư viện sản phẩm phát hành. Source provenance gate độc lập PASS; kết quả native/runtime/UI được ghi riêng trong task Button.

**Radio Button** có `components/radio-button.md` tại `/components/radio-button/` ở trạng thái in-review. Nguồn live node `11700:7676` đọc 25/11/2026 sau khi xác minh `info@smartads.tech`: 32 primitive + 48 input. `RadioReference` gọi `ComponentReference` / `ComponentWorkbench` chung theo marker `sds-playground`, `sds-variants`, `sds-examples`; adapter `website/src/lib/component-docs.js` nối nguồn với Playground, ma trận và ví dụ; Preview/HTML/CSS/JS dùng chung source vanilla `website/src/lib/radio-component.js`, dữ liệu node và SVG ở `website/src/data/radio-figma.json`. Giữ Light, native group/keyboard và các ngoại lệ nguồn; không suy binding ID từng layer từ definitions cấp set.

**Checkbox** có `components/checkbox.md` tại `/components/checkbox/` ở trạng thái draft. Nguồn live node `11728:182184` đọc 25/11/2026 sau khi xác minh `info@smartads.tech`: 64 primitive + 96 input. Ba khối fenced `html`, `css`, `js` (đúng thứ tự) trong bài là nguồn duy nhất cho code người dùng copy và cho viewer: viewer đọc lại đúng ba khối này của `checkbox.md`, không giữ bản code riêng. Trang `/components/checkbox/` dùng `CheckboxReference` gọi `ComponentReference` / `ComponentWorkbench`: Playground chọn tổ hợp nguồn, ma trận đồng thời 64 primitive + 96 input và ví dụ Preview/HTML. `website/src/lib/component-docs.js` dùng helper `checkbox-preview.js`, không giữ bản source sản phẩm riêng. Hover/Focus/Indeterminate tĩnh chỉ thuộc preview, không thêm vào code bàn giao. Viewer cũ được dựng ngày 25/11/2026; cấu trúc chung được áp dụng theo duyệt 26/11/2026, bài vẫn `draft`. Giữ Light, input native, Indeterminate qua thuộc tính JS; giữ nguyên chữ Figma kể cả lỗi chính tả (`Checbox Only`, `Indeteriminate`, `icon/componet`).

## Tạo một bài mới

1. Chọn **một mục sidebar** và đúng tên file trong bảng. Nếu cần mục chưa có trong bảng, thêm nó vào `SDS-docs/website/src/lib/navigation.js` trước; không tự đặt URL khác cho cùng một chủ đề.
2. Đọc `SDS-docs/content/rules/SDS-rules.md`; với Foundation hoặc tên token, đọc skill `ds-conventions`. Lấy node/variable/style ID từ Figma được chỉ định trong `SDS-docs/ds.config.json`. Phân biệt dữ liệu đã quan sát với quy tắc đã duyệt.
3. Tạo file `.md` chính. Frontmatter cần `title`, `description`, `section`, `updated`, `status`, `sources`. `section` là `Foundation`, `Components` hoặc `Patterns` đúng với nhóm. `status` là `draft`, `in-review`, `beta` hoặc `stable`. Ngày dùng `dd/mm/yyyy` theo ngày sửa bài. Trường `tag` (tag trạng thái ở sidebar) là tùy chọn: xem mục **Tag trạng thái ở sidebar** bên dưới.
4. Viết nội dung bằng tiếng Việt, giữ thuật ngữ chuyên môn tiếng Anh. Bắt đầu phần thân từ `##`; tiêu đề `h1` đã do website hiển thị. Với component, ghi mục đích, anatomy, variant/state, hành vi, accessibility, cách dùng và nguồn Figma **chỉ khi có dữ liệu kiểm chứng**. Với Foundation, nêu tên collection/mode/alias/style khi trình bày giá trị; ID phục vụ truy vết chỉ giữ ở source không render. Với Pattern, mô tả bối cảnh và luồng sử dụng dựa trên nguồn thực.
5. Chạy `npm run build` trong `website/`, mở route và URL `.md` gốc, kiểm tra light/dark, mobile, cấu trúc nội dung, link và trạng thái bài. Cập nhật các trang Introduction/README bị ảnh hưởng theo `SDS-docs/content/guides/workspace-guide.md`.

Khung frontmatter để **điền nguồn thật trước khi lưu thành bài**:

```md
---
title: Colors
description: Mô tả ngắn về nội dung đã được xác minh.
section: Foundation
updated: 04/11/2026
status: draft
# tag: in-review   # tùy chọn; mặc định in-review. beta, new, error chỉ khi người dùng yêu cầu
sources:
  - label: Figma SmartAds Design System — tên component hoặc nhóm token
    url: <URL_FIGMA_CỤ_THỂ>
---

## Mục đích

Viết nội dung có nguồn tại đây.
```

## Tag trạng thái ở sidebar

Mỗi tab sidebar đã có bài có một **tag** cạnh tên tab, ghi bằng trường `tag` trong frontmatter:

- **Bài hoặc tab mới tạo xong tự có `tag: in-review`** (hiển thị **In Review**, màu vàng). Không cần ghi trường `tag`; ghi `tag: in-review` rõ ràng cũng được. Thiếu trường thì website mặc định In Review.
- `beta` (hiển thị **BETA**, xanh dương), `new` (**New**, xanh lá), `error` (**Error**, đỏ) **chỉ dùng khi người dùng yêu cầu cụ thể** cho đúng bài đó. Không ai tự đổi tag, kể cả khi bài đã duyệt hoặc đã sửa xong; không đoán trạng thái từ nội dung bài.
- Giá trị khác `in-review`, `beta`, `new`, `error` làm bước chuẩn bị nội dung (`npm run prepare:content`, `npm run build`) báo lỗi.
- Tab chưa có bài (route trống) không có tag. Khi bài đầu tiên của tab được tạo, tab nhận In Review.
- **`tag` khác `status`:** `tag` là nhãn của **tab trong sidebar**; `status` (`draft`, `in-review`, `beta`, `stable`) là trạng thái của **bài**, lưu trong metadata của bài và dùng theo khung chung (không tạo metadata strip). Hai trường độc lập; đổi một trường không tự đổi trường kia.

Chi tiết hiển thị, màu và test: `SDS-docs/content/rules/website-ui-rules.md` (mục Tag sidebar) và `SDS-docs/website/README.md`.

Không tạo bài chỉ có khung mẫu để lấp chỗ trống. Các mục đang chờ nội dung giữ trang trống. Khi viết bài đầu tiên, thay toàn bộ placeholder bằng dữ liệu thật.

## File nào điều khiển phần nào?

| File | Vai trò |
| --- | --- |
| `SDS-docs/website/src/lib/navigation.js` | Tên, thứ tự, URL và đường dẫn Markdown của từng mục sidebar. |
| `SDS-docs/content/pages/{nhóm}/{mục}.md` | Nội dung bài chính, nguồn duy nhất để sửa bài. |
| `SDS-docs/website/scripts/prepare.mjs` | Đọc các bài đã có, kiểm tra frontmatter (gồm `tag`), dựng HTML, sinh `src/data/sidebar-tags.generated.json` và sao chép Markdown gốc sang `public/source/docs/`. |
| `SDS-docs/website/src/app/[section]/[slug]/page.js` | Giữ trang trống nếu chưa có file; hiển thị bài và card file gốc khi có. |
| `SDS-docs/website/src/components/SourceFileLinks.js` | Card liên kết Markdown gốc, được `DocsShell` đặt ngay sau title/subtitle của mọi trang đã có nội dung. |
| `SDS-docs/website/src/data/ai-source-files.js` | Ba file quy tắc riêng của trang AI Agents. |

