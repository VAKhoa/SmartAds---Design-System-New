---
title: Radio Button
description: Chọn một tùy chọn trong nhóm.
section: Components
updated: 01/12/2026
status: in-review
sources:
  - label: SmartAds Design System — Radio Button
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11700-7676&m=dev
---


## Playground

<!-- sds-playground -->

Chọn thuộc tính để xem mẫu và mã; mẫu sản phẩm giữ Light theo nguồn.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | --- | --- |
| `primitive-radio-button` | 32 | 4 cỡ × 4 state × Checked. |
| `_input-radio-button` | 48 | 32 có nội dung Left/Right + 16 Radio Only/Null. |

Chỉ lọc các tổ hợp có nguồn, không nhân property thành ma trận mới.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| Size | primitive-radio-button | sm / md / lg / xl | Cỡ vòng Radio. |
| Size | _input-radio-button | md / lg | Radio kèm nội dung hoặc Radio Only. |
| State | Cả hai bộ | Default / Hover / Focus / Disable | Trạng thái nguồn. |
| Checked | Cả hai bộ | false / true | Chưa chọn hoặc đã chọn. |
| Flip Radio | _input-radio-button | Left / Right / Null | Có nội dung: Left/Right; Radio Only: Null. |
| Radio Only | _input-radio-button | false / true | Chỉ hiện vòng Radio khi true. |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Chọn cách trình bày: Xem dạng gọn / Xem đầy đủ / Tùy chỉnh (chưa khả dụng). Chọn phạm vi: Một mục / Toàn bộ danh sách. Các nhóm có name riêng; từng lựa chọn có value và ID riêng.

## Cấu tạo & token

1. **Control** — vòng chọn.
2. **Title** — nhãn lựa chọn.
3. **Badge** — chữ Beta theo mẫu nguồn.
4. **Description** — mô tả ngắn.



| Thành phần | Kích thước / bố cục từ nguồn |
| --- | --- |
| Primitive sm / md / lg / xl | Lần lượt `12 / 14 / 16 / 20px` |
| Input md có label | Frame `324 × 36px`; dùng primitive **lg 16px** |
| Input lg có label | Frame `328 × 38px`; dùng primitive **xl 20px** |
| Radio Only md / lg | Frame `16 × 16px` / `20 × 20px` |
| Content label | Rộng `300px`; radio–content gap `8px` (`spacing/sm`), align start |
| Wrapper radio | Offset trên `2px` ở md (`spacing/xxs`), `4px` ở lg (`spacing/xs`) |
| Nội dung | Title–badge gap `4px` (`spacing/xs`); title–description gap `2px` (`spacing/xxs`) |
| Badge | Padding ngang `6px` (`spacing/xs-plus`), dọc `2px` (`spacing/xxs`), radius `999px` (`radius/full`) |

**Tên size của hai set không tương đương.** Giữ tên source, không đổi primitive md thành input md. Right đảo content và radio, giữ width/gap. Bounds của set là vùng đặt showcase, không phải width component.

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Fill unchecked | `component/radio/default` | — | `#FFFFFF` |
| Fill checked Default/Focus | — | `surface/primary` | `#048845` |
| Fill checked Hover | — | `surface/primary-hover` | `#047C3F` |
| Fill Disable | `component/radio/disable` | — | `#F7F7F8` |

Primitive sm / md / lg / xl: 12 / 14 / 16 / 20px (0.75 / 0.875 / 1 / 1.25rem). Input md / lg: 324 × 36px (20.25 × 2.25rem) / 328 × 38px (20.5 × 2.375rem); content 300px (18.75rem), gap 8px (0.5rem).

Số đo, tên token và ngoại lệ giữ theo nguồn; biến cục bộ của code không phải token Figma. Bảng binding đầy đủ còn trong Markdown nguồn.

## Hướng dẫn dùng

**Khi dùng:** Dùng khi người dùng chọn một phương án trong nhóm.

**Khi không dùng:** Không dùng cho nhiều lựa chọn độc lập; cân nhắc Checkbox.

### Do

Viết nhãn phân biệt rõ từng lựa chọn.

### Don't

Dùng cùng một nhãn cho các lựa chọn khác nhau.

## Trợ năng

Dùng nhãn rõ và mô tả ngắn để phân biệt lựa chọn. Vòng focus xuất hiện khi dùng bàn phím: Tab để đến nhóm, phím mũi tên để đổi lựa chọn và Space để chọn. Giải thích vì sao một lựa chọn chưa khả dụng.

## Chi tiết nguồn

<!-- sds-component-source -->

Các mục dưới giữ bằng chứng, số đo, code và kết quả kiểm tra gốc; ngày kiểm tra là ngày được ghi trong từng mục, không phải xác minh mới ngày 26/11/2026.

## Phạm vi và nguồn

Trang này đối chiếu **đủ 80 variant** trong node `11700:7676`: metadata, full design context, screenshot, variable definitions và 33 SVG export được đọc ngày **25/11/2026**, sau khi xác minh tài khoản `info@smartads.tech`. Không thay đổi thiết kế Figma trong quá trình triển khai.

Preview và các tab HTML / CSS / JavaScript dùng chung source component thuần. Mẫu giữ **Light mode** theo D9, kể cả khi website tài liệu ở theme dark. Bộ lọc và viewer là UI tài liệu, không bổ sung property/state sản phẩm. Trang chờ review, chưa phải thư viện component phát hành.

## Hai component set

| Component set | Property trong Figma | Số variant | Node ID |
| --- | --- | --- | --- |
| `primitive-radio-button` | Size=sm/md/lg/xl · State=Default/Hover/Focus/Disable · Checked=true/false | 32 | `471:2234` |
| `_input-radio-button` | Size=md/lg · State=Default/Hover/Focus/Disable · Checked=true/false · Flip Radio=Left/Right/Null · Radio Only=true/false | 48 | `479:1595` |

Input có label chỉ có **Left/Right + Radio Only=false** (32 variant). Input không label chỉ có **Null + Radio Only=true** (16 variant). Không nhân property thành tổ hợp chưa có trong nguồn. Catalog ghi exact tên và node ID của từng variant; lọc không khớp trả 0 kết quả.

### Anatomy và kích thước

| Thành phần | Kích thước / bố cục từ nguồn |
| --- | --- |
| Primitive sm / md / lg / xl | Lần lượt `12 / 14 / 16 / 20px` |
| Input md có label | Frame `324 × 36px`; dùng primitive **lg 16px** |
| Input lg có label | Frame `328 × 38px`; dùng primitive **xl 20px** |
| Radio Only md / lg | Frame `16 × 16px` / `20 × 20px` |
| Content label | Rộng `300px`; radio–content gap `8px` (`spacing/sm`), align start |
| Wrapper radio | Offset trên `2px` ở md (`spacing/xxs`), `4px` ở lg (`spacing/xs`) |
| Nội dung | Title–badge gap `4px` (`spacing/xs`); title–description gap `2px` (`spacing/xxs`) |
| Badge | Padding ngang `6px` (`spacing/xs-plus`), dọc `2px` (`spacing/xxs`), radius `999px` (`radius/full`) |

**Tên size của hai set không tương đương.** Giữ tên source, không đổi primitive md thành input md. Right đảo content và radio, giữ width/gap. Bounds của set là vùng đặt showcase, không phải width component.

### Nội dung và typography

| Layer | Nội dung nguyên bản | Font / size | Weight / line-height | Definition liên quan |
| --- | --- | --- | --- | --- |
| Title md | Title here | Public Sans · 14px | 500 / 1.2 | `typography/size/fs-2xl` · Brand/Body-xs/Medium |
| Title lg | Title here | Public Sans · 16px | 500 / 1.2 | `typography/size/fs-xs` · Brand/Body-sm/Medium |
| Description | Insert description right here. | Public Sans · 14px | 400 / 1.2 | `typography/size/fs-2xl` · Brand/Body-xs/Regular |
| Badge | Beta | Public Sans · 10px | 400 / 1.2 | `typography/size/fs-sm` · Brand/Tini/Regular |

Letter spacing là 0. Badge là nhãn tĩnh. Disable giữ màu title, description và badge như Default; không làm mờ toàn bộ row.

## Màu và token đối chiếu live

Definition dưới đây được trả khi đọc hai set, đã đối chiếu giá trị với SVG/code context. Phản hồi cấp set **không cung cấp đầy đủ binding ID từng layer**, không coi đây là bản dump binding. Tên CSS theo `scripts/css-name.mjs`, chưa phải gói token phát hành.

| Token Figma | Giá trị Light | Vai trò đã đối chiếu |
| --- | --- | --- |
| `component/radio/default` | `#FFFFFF` | Fill unchecked Default/Hover/Focus |
| `border/gray-stronger` | `#DFE3E8` | Stroke unchecked Default |
| `surface/primary` | `#048845` | Fill checked Default/Focus |
| `surface/primary-hover` | `#047C3F` | Fill checked Hover |
| `border/primary` | `#048845` | Stroke unchecked Hover/Focus |
| `component/icon/common/primary-neutral` | `#FFFFFF` | Chấm selected enabled |
| `component/radio/disable` | `#F7F7F8` | Fill Disable |
| `border/gray-muted` | `#EAECF0` | Stroke Disable |
| `component/icon/common/primary-disable` | `#CBCFD3` | Chấm selected Disable |
| `color/opacity/primary/10` | `#0488451A` | Halo Focus 10% |
| `color/opacity/primary/70` | `#048845B2` | Halo Focus 70% |
| `text/secondary-black (main)` | `#1F1F1F` | Title |
| `text/gray-on-surface` | `#7B7D80` | Description |
| `text/success` | `#229A16` | Chữ Beta |
| `surface/success-muted` | `#ECFFEA` | Nền Beta |

SVG trong tab CSS là vector export nguyên bản, nhúng bằng data URI để copy không phụ thuộc URL Figma tạm. Giữ màu vector theo lần đọc live; không tô lại bằng neutral snapshot cũ hoặc theme docs. `--sa-radio-art-*` là chỗ chứa SVG nội bộ, **không phải token Figma mới**. Typography, spacing và màu chữ/badge dùng CSS variable chuẩn kèm fallback live.

Snapshot 02/11/2026 (neutral mapping cập nhật 16/11) có sáu alias `component/radio/*`; live set chỉ trả `default` và `disable`. Không tự gán `enable`, `elevation`, `hover`, `focus-green` cho layer dựa vào tên. Task không thay đổi snapshot/token sản phẩm.

## Trạng thái và ngoại lệ giữ theo thiết kế

| State | Unchecked | Checked |
| --- | --- | --- |
| Default | Fill trắng, stroke 1px #DFE3E8 | Fill #048845, chấm trắng |
| Hover | Fill trắng, stroke 1px #048845 | Fill #047C3F, chấm trắng |
| Focus | Stroke xanh 1px, halo 10% spread 2px | SVG có các lớp halo riêng |
| Disable | Fill #F7F7F8, stroke #EAECF0 | Fill #F7F7F8, chấm #CBCFD3 |

Chấm checked đường kính 6px ở primitive sm/md/lg, 8px ở xl. Canvas SVG Focus lớn hơn frame 4px, tràn 2px mỗi cạnh, không tăng footprint layout.

- Primitive **sm / Focus / Checked=true** (`5998:97399`): hai lớp effect đều spread 2px, primary 10%; khác md/lg/xl có lớp 1px primary 70% và lớp 2px primary 10%. Giữ SVG riêng.
- Input **md / Focus / Checked=true / Radio Only=true** (`6110:115709`): frame 16px, primitive nested 12.8px, inset trên/trái 2px, dưới/phải 1.2px. Không tự tăng vòng về 16px.
- Input **lg / Focus / Checked=true / Radio Only=true** (`6110:115407`): SVG export riêng canvas 24px trong frame 20px.

Đây là khác biệt nguồn, không phải lỗi Dev được sửa thay Designer. Hai set không có Active, Loading, Empty, Error hay Invalid; không tạo thêm rồi gọi là state đã có.

## Triển khai HTML / CSS / JavaScript

1. Chọn Catalog hoặc “Thử chọn nhóm”, copy HTML và CSS trong Preview / Code. CSS đã nhúng SVG. Nạp **Public Sans 400 và 500** trong dự án đích.
2. Input dùng `.sa-radio--md` / `.sa-radio--lg`; `.sa-radio--right` đảo vị trí; `.sa-radio--only` bỏ content. Primitive dùng `.sa-radio--primitive-sm/md/lg/xl`. `data-sa-source` giữ node truy vết và selector hai ngoại lệ.
3. `data-sa-state="Hover"` / `"Focus"` trong Catalog chỉ hiển thị tĩnh để đối chiếu. **Bỏ data-sa-state khi tích hợp tương tác thật**; CSS dùng `:hover`, `:focus-visible`, `:checked`, `:disabled`. Giữ checked/disabled đúng giá trị khởi tạo.
4. Radio cùng nhóm dùng chung `name`, mỗi input có `value` riêng. Bao nhóm trong `fieldset` / `legend`; title/description liên kết bằng `aria-labelledby` / `aria-describedby`. Radio Only cần tên truy cập phù hợp nội dung thật.
5. HTML native xử lý chọn nhóm/bàn phím, không cần JS. Tab JavaScript có `observeSaRadioGroup(root, onChange)` tùy chọn, trả hàm cleanup; không chạy trong iframe.

Source nằm ở `website/src/lib/radio-component.js`, dữ liệu Figma ở `website/src/data/radio-figma.json`; React chỉ làm viewer. Preview chạy cùng HTML/CSS copy, không có bản React mô phỏng Radio riêng.

## Phạm vi hành vi và responsive

“Thử chọn nhóm” dùng hai Default và một Disable có trong Figma. Click label, Tab, phím mũi tên và Space theo hành vi native; Disable không nhận chọn/focus. Đây là triển khai HTML/accessibility, **không khẳng định prototype nghiệp vụ đã được xác minh trong Figma**.

Nguồn chưa xác định breakpoint hay responsive frame riêng. Catalog giữ kích thước gốc và cuộn trong vùng mẫu ở màn hình nhỏ; viewer co giãn không phải quy tắc responsive sản phẩm. Dark sản phẩm, binding ID đầy đủ từng layer và validation nghiệp vụ nằm ngoài phần đã xác nhận.
