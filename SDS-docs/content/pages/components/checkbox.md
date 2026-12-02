---
title: Checkbox
description: Chọn nhiều mục hoặc bật/tắt một lựa chọn độc lập.
section: Components
updated: 01/12/2026
status: draft
sources:
  - label: SmartAds Design System - frame Check Box "body"
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11728-182184&m=dev
  - label: primitive-checkbox
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=3768-315&m=dev
  - label: _input-checkbox
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=449-4138&m=dev
---


## Playground

<!-- sds-playground -->

Chọn thuộc tính để xem mẫu và mã; mẫu sản phẩm giữ Light theo nguồn.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | --- | --- |
| `primitive-checkbox` | 64 | 4 cỡ × 4 state × 4 kiểu nội dung. |
| `_input-checkbox` | 96 | 64 có nhãn + 32 chỉ ô chọn. |

Giữ exact tên Figma, kể cả `Indeteriminate` và `Checbox Only`; bốn nested Disable/Focus khác biệt được ghi trong Markdown nguồn.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| Size | primitive-checkbox | xl / lg (main) / md / sm | Ô 20 / 16 / 14 / 12px. |
| State | Cả hai bộ | Default / Hover / Focus / Disable | Trạng thái nguồn. |
| Type | primitive-checkbox | Default / Checked / Indeteriminate / Number | Giữ tên Figma, kể cả lỗi chính tả. |
| Size | _input-checkbox | md / lg | Ô 16 / 20px; không tương đương size primitive. |
| Checked | Cả hai bộ | false / true | Cách mã hóa theo Type/tổ hợp nguồn. |
| Checbox Only | _input-checkbox | false / true | Có nhãn hoặc chỉ ô chọn. |
| Flip Checkbox | _input-checkbox | Left / Right / Null | Vị trí ô so với nội dung; chỉ ô chọn dùng Null. |
| Indeterminate | _input-checkbox | false / true / Checkbox | Giữ cả giá trị Checkbox bất thường của nguồn. |
| Count Number | _input-checkbox | false / true | Chỉ dùng tổ hợp thực có. |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Hai lựa chọn độc lập, một mục đã chọn; hai mẫu minh họa vị trí nhãn Left/Right. Input dùng tương tác native. JavaScript tùy chọn, gồm cách đặt Indeterminate, được giữ trong mã nguồn và không chạy trong iframe. Ngữ cảnh chỉ là ví dụ minh họa.

## Cấu tạo & token

| Lớp | Có ở | Mô tả (từ Figma) |
| --- | --- | --- |
| 1. Ô vuông (`Rectangle`) | mọi checkbox | Hình vuông 12 / 14 / 16 / 20px, bo góc 4px (6px ở cỡ 20px). Chưa chọn: nền trắng, viền 1px INSIDE. Đã chọn / trừ / số: nền xanh, không viền. |
| 2. Dấu tích (`check`) | `Type=Checked` | Vector 2 nét, nét tròn đầu (`strokeCap` ROUND, `strokeJoin` ROUND), màu trắng, nằm giữa ô. |
| 3. Dấu trừ (`minus`) | `Type=Indeteriminate` | Vạch ngang tròn đầu, màu trắng, nằm giữa ô. |
| 4. Chữ số (`text`) | `Type=Number` | Số "1" Public Sans Bold, trắng, căn giữa ô (khi `Count Number`). |
| 5. Vòng focus | `State=Focus` | Effect style `Border/primary-line/border-width-2-10%`: bóng đổ 0 0 0 2px `#048845` độ mờ 10%, bám ngoài ô. |
| 6. Khung ô `_div-checkbox` | `_input-checkbox` có nhãn | Khung 16 × 18 (ô 16px) hoặc 20 × 22 (ô 20px), `paddingTop` 2px (`spacing/xxs`), đặt ô thấp hơn mép trên 2px. |
| 7. Nhãn `_content-label` | `_input-checkbox` có nhãn | Instance rộng cố định 300px, xếp dọc, giữa hai dòng cách 2px. Gồm tiêu đề "Title here" (Public Sans Medium), badge "Beta" và mô tả "Insert description right here.". |
| 8. Badge | `_input-checkbox` có nhãn | Instance `Badge` Size=xs, Type=Subdued, Color=Green, chữ "Beta", cách tiêu đề 4px. |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Nền chưa chọn | `component/checkbox/default` | — | `#ffffff` |
| Nền đã chọn | `component/checkbox/enable` | — | `#048845` |
| Hover đã chọn | `component/checkbox/hover` | — | `#047c3f` |
| Nền Disable chưa chọn | `component/checkbox/disable` | — | `#f7f7f8` |
| Hover trừ/số | — | `surface/primary-hover` | `#047c3f` |

Ô primitive xl / lg (main) / md / sm: 20 / 16 / 14 / 12px (1.25 / 1 / 0.875 / 0.75rem). Khung input md / lg: 324 × 36px (20.25 × 2.25rem) / 328 × 38px (20.5 × 2.375rem).

Số đo, tên token và ngoại lệ giữ theo nguồn; biến cục bộ của code không phải token Figma. Bảng binding đầy đủ còn trong Markdown nguồn.

## Hướng dẫn dùng

**Khi dùng:** Dùng khi người dùng có thể chọn nhiều mục độc lập hoặc bật/tắt một lựa chọn.

**Khi không dùng:** Không dùng thay Radio khi nhóm chỉ cho phép chọn một phương án.

### Do

Viết nhãn rõ nghĩa cho từng lựa chọn độc lập.

### Don't

Dùng nhãn giống nhau khiến các lựa chọn khó phân biệt.

## Trợ năng

Gắn nhãn rõ cho từng ô; dùng Tab để đến ô và Space để đổi lựa chọn. Giải thích vì sao một lựa chọn chưa khả dụng. Indeterminate là trạng thái hỗn hợp; giới hạn focus, contrast và bốn nested state ngoại lệ được giữ trong chi tiết nguồn.

## Chi tiết nguồn

<!-- sds-component-source -->

Các mục dưới giữ bằng chứng, số đo, code và kết quả kiểm tra gốc; ngày kiểm tra là ngày được ghi trong từng mục, không phải xác minh mới ngày 26/11/2026.

## Trạng thái và nguồn

**Bản nháp (`draft`).** Số đo, variant và token trong bài lấy từ Figma file `cRZ5kIi4kD6j9lh1dbh5mh`, page "↳ ❖ Check Box" (`446:8052`), frame `body` node `11728:182184` (1990 × 1995), đọc **trực tiếp ngày 25/11/2026** bằng tài khoản `info@smartads.tech` (đã xác minh bằng `whoami`) qua công cụ chỉ đọc `get_metadata`, `get_screenshot` và các script `use_figma` chỉ `return` dữ liệu (đọc cây layer: fill, stroke, effect, vị trí, kích thước, variable gắn vào từng layer của cả 160 variant). Không ghi gì vào Figma. Frame gồm **2 component set** (`primitive-checkbox`, `_input-checkbox`) và 2 frame nhãn tên `icon/componet`.

Code bàn giao ở mục **Code bàn giao** là **HTML/CSS/JavaScript thuần** theo `component-code-rules.md`, chỉ Light mode (D9). Code được dựng để **từng variant và state khớp Figma 1:1**; ngoại lệ duy nhất là JavaScript tuỳ chọn (xem mục riêng). Đây là bản dựng từ Figma, **chưa phải thư viện component đã phát hành**; tên class `sa-checkbox*` và biến cục bộ `--sa-checkbox-*` là đề xuất của tài liệu, chưa được duyệt. Phần chưa xác minh nằm ở mục **Giới hạn và phần chưa xác minh** cuối bài.

## Mục đích

Checkbox cho người dùng bật/tắt một lựa chọn độc lập, hoặc chọn nhiều mục trong một danh sách. Bài này chỉ mô tả **2 component set** trong frame `body` (`11728:182184`) và các số đo, variant, state, token đọc được từ chúng. Mọi số có node nguồn và ngày đọc 25/11/2026.

## Hai component set

| Component set | Node | Property | Số variant |
| --- | --- | --- | ---: |
| `primitive-checkbox` | `3768:315` | `Size`: xl, lg (main), md, sm · `State`: Default, Hover, Focus, Disable · `Checked`: false, true · `Type`: Default, Checked, Indeteriminate, Number | 64 (đủ 4 × 4 × 4) |
| `_input-checkbox` | `449:4138` | `Size`: md, lg · `State`: Default, Hover, Focus, Disable · `Checked`: false, true · `Indeterminate`: false, true, Checkbox · `Count Number`: false, true · `Flip Checkbox`: Left, Right, Null · `Checbox Only`: false, true | 96 (64 có nhãn + 32 chỉ ô chọn) |

Ghi chú tên (giữ nguyên chữ Figma, kể cả lỗi chính tả): `Indeteriminate` (thiếu một chữ "m" ở `Type` của `primitive-checkbox`), `Checbox Only` (thiếu chữ "k" ở `_input-checkbox`), giá trị `Checkbox` của property `Indeterminate`, và nhãn tiêu đề hai frame `icon/componet`. Xem mục **Phản hồi cho Designer**.

Hai frame nhãn `icon/componet` (`11728:182297` rộng 290, `11728:182293` rộng 256, cùng 33 px cao) chỉ gồm một icon 24 × 24 và dòng chữ Public Sans Bold 28 ghi tên set: "primitive-checkbox" và "_input-checkbox". Bài không mô tả chúng ngoài việc này.

## Anatomy

| Lớp | Có ở | Mô tả (từ Figma) |
| --- | --- | --- |
| Ô vuông (`Rectangle`) | mọi checkbox | Hình vuông 12 / 14 / 16 / 20px, bo góc 4px (6px ở cỡ 20px). Chưa chọn: nền trắng, viền 1px INSIDE. Đã chọn / trừ / số: nền xanh, không viền. |
| Dấu tích (`check`) | `Type=Checked` | Vector 2 nét, nét tròn đầu (`strokeCap` ROUND, `strokeJoin` ROUND), màu trắng, nằm giữa ô. |
| Dấu trừ (`minus`) | `Type=Indeteriminate` | Vạch ngang tròn đầu, màu trắng, nằm giữa ô. |
| Chữ số (`text`) | `Type=Number` | Số "1" Public Sans Bold, trắng, căn giữa ô (khi `Count Number`). |
| Vòng focus | `State=Focus` | Effect style `Border/primary-line/border-width-2-10%`: bóng đổ 0 0 0 2px `#048845` độ mờ 10%, bám ngoài ô. |
| Khung ô `_div-checkbox` | `_input-checkbox` có nhãn | Khung 16 × 18 (ô 16px) hoặc 20 × 22 (ô 20px), `paddingTop` 2px (`spacing/xxs`), đặt ô thấp hơn mép trên 2px. |
| Nhãn `_content-label` | `_input-checkbox` có nhãn | Instance rộng cố định 300px, xếp dọc, giữa hai dòng cách 2px. Gồm tiêu đề "Title here" (Public Sans Medium), badge "Beta" và mô tả "Insert description right here.". |
| Badge | `_input-checkbox` có nhãn | Instance `Badge` Size=xs, Type=Subdued, Color=Green, chữ "Beta", cách tiêu đề 4px. |

## primitive-checkbox

### Kích thước

Cả 4 kích thước đều có đủ State × Type (64 variant). Số đo đọc từ cây layer (kích thước, vị trí tuyệt đối), ngày 25/11/2026. Vị trí dấu tích/trừ/số đều **căn giữa ô** theo ảnh đo (lệch tâm 0, trừ dấu tích lệch 0.17 đến 0.29px lên trên).

| `Size` | Node `Default, Type=Default` | Ô | Bo góc | Dấu tích (khung / vector) | Nét tích | Dấu trừ (dài / nét) | Chữ số (cỡ / cao dòng) | Class code |
| --- | --- | ---: | --- | --- | ---: | --- | --- | --- |
| xl | `6105:107630` | 20px | 6px (`radius/sm-plus`) | 14 × 14 / 9.33 × 6.42 | 1.6666px | 8px / 2px | 12px / 120% | `sa-checkbox--xl` |
| lg (main) | `3768:305` | 16px | 4px (`radius/sm`) | 12 × 12 / 8 × 5.5 | 1.6666px | 7px / 1.5px | 11px / 110% | `sa-checkbox` (mặc định) |
| md | `5998:117209` | 14px | 4px (`radius/sm`) | 10 × 10 / 6.67 × 4.58 | 1.6666px | 6px / 1.5px | 10px / 120% | `sa-checkbox--md` |
| sm | `5998:117329` | 12px | 4px (`radius/sm`) | 8 × 8 / 5.33 × 3.67 | 1.22px | 5px / 1.5px | 10px / 120% | `sa-checkbox--sm` |

Ghi chú: ô `xl` gắn `radius/sm-plus` vào `Rectangle` (6px) nhưng khung `COMPONENT` của variant `Type=Indeteriminate` và `Type=Number` ở cỡ xl ghi `radius/sm` (4px); phần nhìn thấy là `Rectangle`, nên code dùng 6px. Dấu tích dùng path `M 8 0 L 2.5 5.5 L 0 3` (vector 8 × 5.5 ở cỡ lg), co theo tỷ lệ 1.1667 (xl), 0.8333 (md), 0.6667 (sm). Property `Checked=true` chỉ xuất hiện cùng `Type=Checked`; `Type=Indeteriminate` và `Type=Number` luôn có `Checked=false` nhưng vẽ nền xanh.

### Màu theo state

Mọi cỡ dùng chung màu. Tên token giữ nguyên chữ Figma; giá trị Light.

| State | Chưa chọn (`Type=Default`) | `Type=Checked` | `Type=Indeteriminate` | `Type=Number` |
| --- | --- | --- | --- | --- |
| Default | nền `component/checkbox/default` `#ffffff`, viền `border/gray-stronger` `#dfe3e8` 1px INSIDE | nền `component/checkbox/enable` `#048845`, không viền, tích `Colors/Foreground/fg-white` `#ffffff` | nền `component/checkbox/enable`, trừ `color/base/white` | nền `component/checkbox/enable`, số `color/base/white` |
| Hover | nền `component/checkbox/default`, viền `component/checkbox/enable` `#048845` 1px | nền `component/checkbox/hover` `#047c3f`, không viền | nền `surface/primary-hover` `#047c3f` | nền `surface/primary-hover` |
| Focus | nền `component/checkbox/default`, viền `border/primary` `#048845` 1px, vòng ngoài 2px `#048845` 10% | nền `component/checkbox/hover`, không viền, vòng ngoài 2px 10% | nền `surface/primary-hover`, vòng ngoài 2px 10% | nền `surface/primary-hover`, vòng ngoài 2px 10% |
| Disable | nền `component/checkbox/disable` `#f7f7f8`, viền `border/gray-muted` `#eaecf0` 1px | nền `surface/primary-disable` `#f7f7f8`, viền `border/gray-muted`, tích `component/icon/common/primary-disable` `#cbcfd3` | nền `surface/primary-disable`, viền `border/gray-muted`, trừ `#cbcfd3` | nền `surface/primary-disable`, viền `border/gray-muted`, số `text/primary-gray-muted` `#cbcfd3` |

Vòng focus bound variable `color/opacity/primary/10` (`#0488451a`) vào màu bóng đổ; bóng có `blur` 0 và `spread` 2. Hover không có vòng và không đổi kích thước.

### Ma trận variant

`primitive-checkbox` có **đủ 64 variant** (4 `Size` × 4 `State` × 4 `Type`), không thiếu tổ hợp nào. Ví dụ node: Default `3768:305` (lg), `6105:107630` (xl), `5998:117209` (md), `5998:117329` (sm); Checked lg Default `5998:116992`; Indeteriminate lg Default `5998:117039`; Number lg Default `5998:117102`; Focus lg Default `5998:116984`; Disable lg Default `5998:116988`.

## _input-checkbox

### Ma trận variant

| Nhóm | `Checbox Only` | `Flip Checkbox` | Kích thước khung | Số variant | Cách mã hoá nội dung |
| --- | --- | --- | --- | ---: | --- |
| Có nhãn | false | Left, Right | md 324 × 36 · lg 328 × 38 | 64 (2 `Size` × 4 `State` × 2 `Flip` × 4 nội dung) | chưa chọn: `Checked=false`; đã chọn: `Checked=true`; trừ: `Checked=true` + `Indeterminate=true`; số: `Checked=true` + `Count Number=true` |
| Chỉ ô chọn | true | Null | md 16 × 16 · lg 20 × 20 | 32 (2 `Size` × 4 `State` × 4 nội dung) | chưa chọn: `Checked=false`; đã chọn: `Checked=true`; trừ: `Checked=false` + `Indeterminate=true`; số: `Checked=false` + `Count Number=true` |

Đủ tổ hợp trong từng nhóm, không thiếu. Có nhãn **không** có `Flip Checkbox=Null`; chỉ ô chọn **chỉ** có `Null`. Ở nhóm chỉ ô chọn, bốn variant `Size=lg` + `Count Number=true` (`6112:116244`, `6112:116233`, `6112:116245`, `6112:116220`) mang `Indeterminate=Checkbox` (giá trị không có ở các variant khác). Ví dụ node có nhãn: md Default Left chưa chọn `449:4137`, lg `6098:96843`, md Right `6098:96381`, md Checked `455:2157`, md Indeterminate `455:2242`, md Count Number `455:2330`, md Hover `449:4139`, md Focus `453:2041`, md Disable `453:2047`.

### Kích thước và bố cục

| `Size` | Ô chọn (instance) | Khung ô | Tiêu đề (text style) | Mô tả | Nhãn | Khoảng cách ô-nhãn | Khung tổng | Class code |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| md | `primitive-checkbox` Size=lg (main), 16 × 16 | `_div-checkbox` 16 × 18, `paddingTop` 2px | 14px, Medium, cao dòng 120% (`Brand/Body-xs/Medium`), cao khung 17px | 14px, Regular, 120% (`Brand/Body-xs/Regular`), cao khung 17px | rộng 300px, 2 dòng cách 2px | 8px (`spacing/sm`) | 324 × 36 | `sa-checkbox` |
| lg | `primitive-checkbox` Size=xl, 20 × 20 | `_div-checkbox` 20 × 22, `paddingTop` 2px | 16px, Medium, 120% (`Brand/Body-sm/Medium`), cao khung 19px | 14px, Regular, 120% (như md) | rộng 300px, 2 dòng cách 2px | 8px | 328 × 38 | `sa-checkbox--xl` |

Cả hai cỡ cùng khoảng cách tiêu đề-badge 4px (`spacing/xs`) và cùng một badge. Tiêu đề, badge, mô tả có **chữ cố định** trong Figma ở mọi variant có nhãn: "Title here", "Beta", "Insert description right here." (đã duyệt cây layer cả 64 variant có nhãn ngày 25/11/2026). Cỡ md/sm của `primitive-checkbox` (14, 12px) **không** được dùng trong `_input-checkbox`.

Với `Flip Checkbox=Right`, nhãn đứng trước và ô nằm bên phải (md: ô tại x = 308 trong khung 324). Khoảng cách ô-nhãn vẫn 8px.

### Nhãn: kiểu chữ và badge

| Lớp | Phông | Cỡ / cao dòng | Màu (token Figma, giá trị Light) |
| --- | --- | --- | --- |
| Tiêu đề | Public Sans Medium (`typography/weight/Medium`) | md 14 / 120% (`typography/size/fs-2xl`) · lg 16 / 120% (`typography/size/fs-xs`) | `text/secondary-black (main)` `#1f1f1f` |
| Mô tả | Public Sans Regular (`typography/weight/Regular`) | 14 / 120% (`typography/size/fs-2xl`) | `text/gray-on-surface` `#7b7d80` |
| Badge "Beta" | Public Sans Regular, text style `Brand/Tini/Regular` | 10 / 120% (`typography/size/fs-sm`) | chữ `text/success` `#229a16`, nền `surface/success-muted` `#ecffea` |

Badge: 34 × 16 (chữ 22 × 12), padding ngang 6px (`spacing/xs-plus`) dọc 2px (`spacing/xxs`), bo `radius/full` (999), căn giữa theo trục dọc với dòng tiêu đề. Letter-spacing 0 ở mọi chữ. Khoảng cách giữa chữ tiêu đề và badge: 4px.

### State của `_input-checkbox`

State của nhãn **không** đổi ở bất kỳ variant nào: Hover, Focus, Disable chỉ đổi ô chọn (instance `primitive-checkbox` ở đúng state tương ứng, mục **Màu theo state**). Màu chữ tiêu đề, mô tả, badge giống hệt ở Default, Hover, Focus và Disable (không làm mờ khi Disable). Bốn variant Disable chưa chọn có nhãn (`453:2047`, `6098:96964`, `6098:96393`, `6102:45129`) trỏ nhầm sang `State=Focus` của `primitive-checkbox`; xem **Phản hồi cho Designer**. Code của bài vẽ Disable theo đúng ý nghĩa của tên variant, không bắt chước lỗi này.

## Code bàn giao

Ba tab dưới đây là mã **thuần**, dùng được ngoài docs shell: HTML ngữ nghĩa dùng `input type="checkbox"` thật, CSS có phạm vi `sa-…` và JavaScript tuỳ chọn. Mỗi khối tự đứng được và đúng thứ tự HTML, CSS, JavaScript.

**Cách chạy độc lập:** đặt ba khối thành `example.html`, `sa-checkbox.css`, `sa-checkbox.js` cùng thư mục, nạp CSS bằng `<link rel="stylesheet" href="sa-checkbox.css">` và JavaScript tuỳ chọn bằng `<script src="sa-checkbox.js" defer></script>`, rồi mở bằng static server, ví dụ `npx serve .`.

**Phụ thuộc:**

- Token `--sa-*` của SDS: CSS kèm giá trị dự phòng chụp từ Figma ngày 25/11/2026, nên chạy được khi dự án chưa nạp token. Nếu nạp token SDS, giá trị token thắng giá trị dự phòng.
- Font **Public Sans** (Regular 400, Medium 500, Bold 700): nạp riêng (Google Fonts hoặc file font của dự án).
- Không dùng icon từ thư viện: dấu tích là `<svg>` inline đo từ Figma, dấu trừ vẽ bằng CSS.
- Viewer trên website (`/components/checkbox/`, mục "Checkbox · Preview / Code") đọc lại đúng ba khối code của bài này. Viewer ép state Hover, Focus và Indeterminate chỉ ở phía preview; code dưới đây dùng `:focus-visible`, `:hover` và thuộc tính trạng thái thật, không có selector riêng cho viewer.

### HTML

```html
<!-- sa-checkbox · example.html · SmartAds Design System · Checkbox
     Nguồn Figma: file cRZ5kIi4kD6j9lh1dbh5mh, node 11728:182184 (đọc 25/11/2026).
     Mỗi ô là một <label> bọc <input type="checkbox"> thật: bấm nhãn hay ô đều bật/tắt, phím Tab/Space chạy native.
     Cỡ mặc định: ô 16px, tiêu đề 14px (Figma: _input-checkbox Size=md). Thêm sa-checkbox--xl cho ô 20px, tiêu đề 16px (Size=lg).
     Chỉ ô chọn (Checbox Only): thêm sa-checkbox--only, bỏ khối __content, bắt buộc có aria-label. -->

<!-- Có nhãn: chưa chọn -->
<div>
  <label class="sa-checkbox">
    <input class="sa-checkbox__input" type="checkbox">
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Đã chọn -->
<div>
  <label class="sa-checkbox">
    <input class="sa-checkbox__input" type="checkbox" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Indeterminate: data-sa-indeterminate được sa-checkbox.js đổi thành thuộc tính JS input.indeterminate = true -->
<div>
  <label class="sa-checkbox">
    <input class="sa-checkbox__input" type="checkbox" data-sa-indeterminate>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Count Number: thêm sa-checkbox--count; số nằm trong __count, hiện khi ô đã chọn -->
<div>
  <label class="sa-checkbox sa-checkbox--count">
    <input class="sa-checkbox__input" type="checkbox" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
      <span class="sa-checkbox__count">1</span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Disable: thuộc tính disabled native (chưa chọn và đã chọn) -->
<div>
  <label class="sa-checkbox">
    <input class="sa-checkbox__input" type="checkbox" disabled>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>
<div>
  <label class="sa-checkbox">
    <input class="sa-checkbox__input" type="checkbox" checked disabled>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Flip Checkbox=Right: thêm sa-checkbox--flip (nhãn đứng trước, ô bên phải) -->
<div>
  <label class="sa-checkbox sa-checkbox--flip">
    <input class="sa-checkbox__input" type="checkbox" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Cỡ lớn (Figma: _input-checkbox Size=lg): ô 20px, tiêu đề 16px -->
<div>
  <label class="sa-checkbox sa-checkbox--xl">
    <input class="sa-checkbox__input" type="checkbox" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
    <span class="sa-checkbox__content">
      <span class="sa-checkbox__title">Title here <span class="sa-checkbox__badge">Beta</span></span>
      <span class="sa-checkbox__description">Insert description right here.</span>
    </span>
  </label>
</div>

<!-- Chỉ ô chọn (Checbox Only / primitive-checkbox): bốn cỡ xl 20, mặc định 16, md 14, sm 12 -->
<div>
  <label class="sa-checkbox sa-checkbox--only sa-checkbox--xl">
    <input class="sa-checkbox__input" type="checkbox" aria-label="Chọn mục này (20px)" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
  </label>
  <label class="sa-checkbox sa-checkbox--only">
    <input class="sa-checkbox__input" type="checkbox" aria-label="Chọn mục này (16px)" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
  </label>
  <label class="sa-checkbox sa-checkbox--only sa-checkbox--md">
    <input class="sa-checkbox__input" type="checkbox" aria-label="Chọn mục này (14px)" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
  </label>
  <label class="sa-checkbox sa-checkbox--only sa-checkbox--sm">
    <input class="sa-checkbox__input" type="checkbox" aria-label="Chọn mục này (12px)" checked>
    <span class="sa-checkbox__box" aria-hidden="true">
      <svg class="sa-checkbox__check" viewBox="0 0 16 16" focusable="false"><path d="M12 5 6.5 10.5 4 8"/></svg>
      <span class="sa-checkbox__minus"></span>
    </span>
  </label>
</div>
```

### CSS

```css
/* sa-checkbox.css · SmartAds Design System · Checkbox · chỉ Light mode (D9)
   Nguồn Figma: file cRZ5kIi4kD6j9lh1dbh5mh, node 11728:182184 (đọc 25/11/2026).
   Tên token theo scripts/css-name.mjs (prefix sa). Giá trị sau dấu phẩy là bản chụp
   Figma, chỉ dùng khi dự án chưa nạp token SDS; không phụ thuộc CSS của docs shell. */

.sa-checkbox {
  /* Màu: Figma token (hoặc token qua gate cùng giá trị Light) */
  --sa-checkbox-fill: var(--sa-component-checkbox-default, #ffffff);
  --sa-checkbox-fill-checked: var(--sa-component-checkbox-enable, #048845);
  --sa-checkbox-fill-hover: var(--sa-component-checkbox-hover, #047c3f);
  --sa-checkbox-fill-disabled: var(--sa-component-checkbox-disable, #f7f7f8);
  --sa-checkbox-stroke: var(--sa-color-neutral-400, #dfe3e8);
  --sa-checkbox-stroke-hover: var(--sa-component-checkbox-enable, #048845);
  --sa-checkbox-stroke-focus: var(--sa-border-primary, #048845);
  --sa-checkbox-stroke-disabled: var(--sa-color-neutral-300, #eaecf0);
  --sa-checkbox-ring: var(--sa-color-opacity-primary-10, #0488451a);
  --sa-checkbox-mark: var(--sa-color-base-white, #ffffff);
  --sa-checkbox-mark-disabled: var(--sa-component-icon-common-primary-disable, #cbcfd3);
  --sa-checkbox-count-disabled: var(--sa-color-neutral-500, #cbcfd3);
  --sa-checkbox-title-color: var(--sa-color-neutral-950, #1f1f1f);
  --sa-checkbox-description-color: var(--sa-color-neutral-700, #7b7d80);
  --sa-checkbox-badge-fill: var(--sa-surface-success-muted, #ecffea);
  --sa-checkbox-badge-color: var(--sa-color-green-500, #229a16);
  --sa-checkbox-font-family: var(--sa-typography-family-display, "Public Sans", system-ui, sans-serif);

  /* Kích thước mặc định = primitive-checkbox "lg (main)" (_input-checkbox Size=md) */
  --sa-checkbox-size: 16px;
  --sa-checkbox-radius: var(--sa-radius-sm, 4px);
  --sa-checkbox-check-size: 16px;
  --sa-checkbox-check-stroke: 1.6666px;
  --sa-checkbox-minus-length: 7px;
  --sa-checkbox-minus-stroke: 1.5px;
  --sa-checkbox-count-size: 11px;
  --sa-checkbox-count-line: 1.1;
  --sa-checkbox-title-size: 14px;
  --sa-checkbox-title-line: 17px;
  --sa-checkbox-description-size: 14px;
  --sa-checkbox-description-line: 17px;
  --sa-checkbox-badge-size: 10px;
  --sa-checkbox-box-offset: var(--sa-spacing-xxs, 2px);
  --sa-checkbox-content-width: 300px;

  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--sa-spacing-sm, 8px);
  box-sizing: border-box;
  font-family: var(--sa-checkbox-font-family);
  cursor: pointer;
}
.sa-checkbox *,
.sa-checkbox *::before,
.sa-checkbox *::after { box-sizing: border-box; }

/* ---- Kích thước (tên theo primitive-checkbox Size) ---- */
.sa-checkbox--xl {
  --sa-checkbox-size: 20px;
  --sa-checkbox-radius: var(--sa-radius-sm-plus, 6px);
  --sa-checkbox-check-size: 18.6667px;
  --sa-checkbox-minus-length: 8px;
  --sa-checkbox-minus-stroke: 2px;
  --sa-checkbox-count-size: 12px;
  --sa-checkbox-count-line: 1.2;
  --sa-checkbox-title-size: 16px;
  --sa-checkbox-title-line: 19px;
}
.sa-checkbox--md {
  --sa-checkbox-size: 14px;
  --sa-checkbox-check-size: 13.3333px;
  --sa-checkbox-minus-length: 6px;
  --sa-checkbox-count-size: 10px;
  --sa-checkbox-count-line: 1.2;
}
.sa-checkbox--sm {
  --sa-checkbox-size: 12px;
  --sa-checkbox-check-size: 10.6667px;
  --sa-checkbox-check-stroke: 1.22px;
  --sa-checkbox-minus-length: 5px;
  --sa-checkbox-count-size: 10px;
  --sa-checkbox-count-line: 1.2;
}

/* ---- Bố cục ---- */
.sa-checkbox--flip { flex-direction: row-reverse; }   /* Flip Checkbox=Right */
.sa-checkbox--only { --sa-checkbox-box-offset: 0px; } /* Checbox Only: không có nhãn, không lệch 2px */

/* Input thật nằm đè lên ô, ẩn về mặt thị giác; vẫn nhận phím Tab/Space */
.sa-checkbox__input {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--sa-checkbox-size);
  height: var(--sa-checkbox-size);
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

/* ---- Ô vuông ---- */
.sa-checkbox__box {
  position: relative;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--sa-checkbox-size);
  height: var(--sa-checkbox-size);
  margin-top: var(--sa-checkbox-box-offset);
  border: 1px solid var(--sa-checkbox-stroke);   /* viền 1px nằm TRONG ô (INSIDE) */
  border-radius: var(--sa-checkbox-radius);
  background: var(--sa-checkbox-fill);
  color: var(--sa-checkbox-mark);
}

/* Dấu tích, dấu trừ, chữ số: mặc định ẩn, hiện theo trạng thái của input */
.sa-checkbox__check,
.sa-checkbox__minus,
.sa-checkbox__count { display: none; }

.sa-checkbox__check {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--sa-checkbox-check-size);
  height: var(--sa-checkbox-check-size);
  transform: translate(-50%, -50%);
  fill: none;
  stroke: currentColor;
  stroke-width: var(--sa-checkbox-check-stroke);
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}
.sa-checkbox__check path { vector-effect: non-scaling-stroke; }   /* nét giữ đúng px của Figma */

/* Vạch ngang tròn đầu: chiều dài đo ở tâm nét + một nét (đầu tròn) */
.sa-checkbox__minus {
  width: calc(var(--sa-checkbox-minus-length) + var(--sa-checkbox-minus-stroke));
  height: var(--sa-checkbox-minus-stroke);
  border-radius: var(--sa-radius-full, 999px);
  background: currentColor;
}

.sa-checkbox__count {
  align-items: center;
  justify-content: center;
  font: 700 var(--sa-checkbox-count-size)/var(--sa-checkbox-count-line) var(--sa-checkbox-font-family);
  text-align: center;
}

/* ---- Nhãn ---- */
.sa-checkbox__content {
  display: flex;
  flex-direction: column;
  gap: var(--sa-spacing-xxs, 2px);
  width: var(--sa-checkbox-content-width);
  min-width: 0;
}
.sa-checkbox__title {
  display: flex;
  align-items: center;
  gap: var(--sa-spacing-xs, 4px);
  font: 500 var(--sa-checkbox-title-size)/var(--sa-checkbox-title-line) var(--sa-checkbox-font-family);
  color: var(--sa-checkbox-title-color);
}
.sa-checkbox__badge {
  display: inline-flex;
  align-items: center;
  padding: var(--sa-spacing-xxs, 2px) var(--sa-spacing-xs-plus, 6px);
  border-radius: var(--sa-radius-full, 999px);
  background: var(--sa-checkbox-badge-fill);
  color: var(--sa-checkbox-badge-color);
  font: 400 var(--sa-checkbox-badge-size)/1.2 var(--sa-checkbox-font-family);
}
.sa-checkbox__description {
  font: 400 var(--sa-checkbox-description-size)/var(--sa-checkbox-description-line) var(--sa-checkbox-font-family);
  color: var(--sa-checkbox-description-color);
}

/* ---- State: Default đã chọn / Indeterminate / Count Number ---- */
.sa-checkbox__input:checked ~ .sa-checkbox__box,
.sa-checkbox__input:indeterminate ~ .sa-checkbox__box {
  border-color: transparent;                      /* Figma: không viền khi nền xanh */
  background: var(--sa-checkbox-fill-checked);
}
.sa-checkbox__input:checked ~ .sa-checkbox__box .sa-checkbox__check { display: block; }
.sa-checkbox__input:indeterminate ~ .sa-checkbox__box .sa-checkbox__check { display: none; }
.sa-checkbox__input:indeterminate ~ .sa-checkbox__box .sa-checkbox__minus { display: block; }
.sa-checkbox--count .sa-checkbox__input:checked:not(:indeterminate) ~ .sa-checkbox__box .sa-checkbox__check { display: none; }
.sa-checkbox--count .sa-checkbox__input:checked:not(:indeterminate) ~ .sa-checkbox__box .sa-checkbox__count { display: flex; }

/* ---- State: Hover (gồm cả khi trỏ vào nhãn) ---- */
.sa-checkbox:hover > .sa-checkbox__input:not(:disabled):not(:checked):not(:indeterminate) ~ .sa-checkbox__box {
  border-color: var(--sa-checkbox-stroke-hover);
}
.sa-checkbox:hover > .sa-checkbox__input:not(:disabled):is(:checked, :indeterminate) ~ .sa-checkbox__box {
  background: var(--sa-checkbox-fill-hover);
}

/* ---- State: Focus (bàn phím): vòng ngoài 2px, 10% ---- */
.sa-checkbox__input:focus-visible ~ .sa-checkbox__box {
  box-shadow: 0 0 0 2px var(--sa-checkbox-ring);
  outline: 1px solid transparent;                 /* vẫn hiện ở chế độ forced-colors */
}
.sa-checkbox__input:focus-visible:not(:checked):not(:indeterminate) ~ .sa-checkbox__box {
  border-color: var(--sa-checkbox-stroke-focus);
}
.sa-checkbox__input:focus-visible:is(:checked, :indeterminate) ~ .sa-checkbox__box {
  background: var(--sa-checkbox-fill-hover);
}

/* ---- State: Disable ---- */
.sa-checkbox__input:disabled ~ .sa-checkbox__box,
.sa-checkbox__input:disabled ~ .sa-checkbox__content { cursor: not-allowed; }
.sa-checkbox__input:disabled ~ .sa-checkbox__box {
  border-color: var(--sa-checkbox-stroke-disabled);   /* Figma: Disable luôn có viền, cả khi đã chọn */
  background: var(--sa-checkbox-fill-disabled);
  color: var(--sa-checkbox-mark-disabled);
}
.sa-checkbox__input:disabled ~ .sa-checkbox__box .sa-checkbox__count { color: var(--sa-checkbox-count-disabled); }
/* Figma: ở cỡ md, dấu trừ Disable dài 8px (Default, Hover, Focus dài 6px) */
.sa-checkbox--md .sa-checkbox__input:disabled ~ .sa-checkbox__box .sa-checkbox__minus { --sa-checkbox-minus-length: 8px; }
```

### JavaScript

```js
/* sa-checkbox.js · TUỲ CHỌN · JavaScript thuần (DOM API, không phụ thuộc framework)
   Checkbox tĩnh và mọi state (Default/Hover/Focus/Disable, đã chọn, Count Number) chạy bằng HTML + CSS; không cần file này.
   Chỉ Indeterminate cần JavaScript: trình duyệt không cho đặt "indeterminate" bằng HTML, chỉ bằng thuộc tính DOM.
   File này đổi thuộc tính khai báo data-sa-indeterminate thành input.indeterminate = true.
   Hành vi dưới đây là đề xuất của tài liệu, KHÔNG có trong thiết kế Figma. */
(function (global) {
  'use strict';

  var SELECTOR = '.sa-checkbox__input[data-sa-indeterminate]';

  // Đặt trạng thái indeterminate cho một input (true/false). Người dùng bấm vào ô thì trình duyệt tự bỏ trạng thái này.
  function setIndeterminate(input, value) {
    if (input && input.type === 'checkbox') input.indeterminate = !!value;
  }

  // Áp khai báo ban đầu rồi gỡ thuộc tính để khởi tạo lại (gọi init nhiều lần) không bật lại trạng thái cũ.
  function init(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var inputs = scope.querySelectorAll(SELECTOR);
    for (var i = 0; i < inputs.length; i++) {
      var input = inputs[i];
      setIndeterminate(input, input.getAttribute('data-sa-indeterminate') !== 'false');
      input.removeAttribute('data-sa-indeterminate');
    }
  }

  // Không có listener nào cần dọn; chỉ chạy init một lần khi tài liệu sẵn sàng.
  if (!global.SaCheckbox) {
    global.SaCheckbox = { init: init, setIndeterminate: setIndeterminate };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(document); });
    else init(document);
  }
})(window);
```

### Bảng class và state

| Class / thuộc tính | Ánh xạ Figma |
| --- | --- |
| `sa-checkbox` (cỡ mặc định) | `primitive-checkbox` Size=lg (main), 16px · `_input-checkbox` Size=md |
| `sa-checkbox--xl` | `primitive-checkbox` Size=xl, 20px · `_input-checkbox` Size=lg |
| `sa-checkbox--md`, `sa-checkbox--sm` | `primitive-checkbox` Size=md 14px, sm 12px (không có nhãn trong Figma) |
| `sa-checkbox--only` | `_input-checkbox` `Checbox Only=true` (không khối `__content`) |
| `sa-checkbox--flip` | `_input-checkbox` `Flip Checkbox=Right` (Left là mặc định) |
| `sa-checkbox--count` | `_input-checkbox` `Count Number=true` / `primitive-checkbox` `Type=Number` (số "1" thay dấu tích khi đã chọn) |
| `input:checked` | `Checked=true` / `Type=Checked` |
| `input:indeterminate` (đặt bằng `data-sa-indeterminate` + `sa-checkbox.js`, hoặc `input.indeterminate = true`) | `Indeterminate=true` / `Type=Indeteriminate` |
| `:hover` trên `.sa-checkbox` | `State=Hover` |
| `input:focus-visible` | `State=Focus` |
| `input:disabled` | `State=Disable` |
| `sa-checkbox__input` · `__box` · `__check` · `__minus` · `__count` · `__content` · `__title` · `__badge` · `__description` | Input native · `Rectangle` · `check` · `minus` · `text` · `_content-label` · "Title here" · `Badge` · "Insert description right here." |

Các biến `--sa-checkbox-*` là biến cục bộ của code (kích thước, màu theo state), **không phải token Figma**; `check-tokens.mjs` báo chúng `UNKNOWN-VAR`. Token thật nằm ở bảng bên dưới.

## Accessibility

- Dùng `input type="checkbox"` thật bọc trong `<label>`: tên truy cập lấy từ chữ trong nhãn, phím Tab để vào, phím Space bật/tắt, không cần ARIA bổ sung.
- Ô chỉ có hình (`sa-checkbox--only`, Figma `Checbox Only`) **bắt buộc** có `aria-label` hoặc `aria-labelledby` trên input; Figma không có nhãn cho nhóm này nên chữ do dự án đích viết.
- Indeterminate là thuộc tính DOM `indeterminate` của input (hiện là "mixed" cho công nghệ hỗ trợ), không dùng `aria-checked` trên input native. Khi người dùng bấm, trình duyệt bỏ trạng thái này.
- Focus chỉ hiện khi dùng bàn phím (`:focus-visible`): viền `#048845` cộng vòng 2px mờ 10%, giống `State=Focus` trong Figma. Mờ 10% là mức Figma quy định; **tỷ lệ tương phản của vòng này chưa đo** (`[UNVERIFIED]`).
- Nhóm nhiều checkbox cùng chủ đề nên bọc trong `<fieldset>` + `<legend>`; Figma chưa có thiết kế nhóm, nên đây là gợi ý, không phải số đo.
- Disable dùng `disabled` native: input không nhận focus, không gửi giá trị. Figma không làm mờ chữ nhãn khi Disable; code theo đúng Figma. Màu `#cbcfd3` trên `#f7f7f8` của dấu tích/số Disable có tương phản thấp (`text/primary-gray-muted` gate E ghi `a11y:1.57`).

## Bảng component ↔ token

Quy ước: "Token Figma" giữ nguyên tên gốc trong Figma (đọc từ variable được gắn vào layer, ngày 25/11/2026; ID lấy từ `variable-figma-export/` và đối chiếu Figma live). Cột "CSS dùng trong code" là token **qua gate** (A/B) có cùng giá trị Light. Mode Light của collection `Alias` có tên "Accessible (Light Mode)". Tên CSS theo `scripts/css-name.mjs`.

| Vai trò | Token Figma (ID) | Tên CSS của token | Giá trị Light | Gate | CSS dùng trong code |
| --- | --- | --- | --- | :---: | --- |
| Nền ô chưa chọn | `component/checkbox/default` (`VariableID:6047:125697`) | `--sa-component-checkbox-default` | `#ffffff` | B | `--sa-component-checkbox-default` |
| Nền ô đã chọn, trừ, số; viền hover | `component/checkbox/enable` (`VariableID:447:2018`) | `--sa-component-checkbox-enable` | `#048845` | B | `--sa-component-checkbox-enable` |
| Nền hover (Checked), nền focus (Checked) | `component/checkbox/hover` (`VariableID:447:2020`) | `--sa-component-checkbox-hover` | `#047c3f` | B | `--sa-component-checkbox-hover` |
| Nền hover/focus (trừ, số) | `surface/primary-hover` (`VariableID:50:114`) | `--sa-surface-primary-hover` | `#047c3f` | B | `--sa-component-checkbox-hover` (cùng giá trị) |
| Nền Disable (chưa chọn) | `component/checkbox/disable` (`VariableID:447:2021`) | `--sa-component-checkbox-disable` | `#f7f7f8` | B | `--sa-component-checkbox-disable` |
| Nền Disable (đã chọn, trừ, số) | `surface/primary-disable` (`VariableID:50:116`) | `--sa-surface-primary-disable` | `#f7f7f8` | B | `--sa-component-checkbox-disable` (cùng giá trị) |
| Viền Default | `border/gray-stronger` (`VariableID:2176:2111`) | `--sa-border-gray-stronger` | `#dfe3e8` | **E** (đặt theo giá trị, trùng `border/secondary-disable`) | `--sa-color-neutral-400` (A, `VariableID:12:322`) |
| Viền Focus | `border/primary` (`VariableID:150:705`) | `--sa-border-primary` | `#048845` | A | `--sa-border-primary` |
| Viền Disable | `border/gray-muted` (`VariableID:197:894`) | `--sa-border-gray-muted` | `#eaecf0` | **E** (đặt theo giá trị, trùng `border/secondary-muted`) | `--sa-color-neutral-300` (B, `VariableID:12:318`) |
| Vòng focus (màu bóng) | `color/opacity/primary/10` (`VariableID:3728:31042`), trong effect style `Border/primary-line/border-width-2-10%` | `--sa-color-opacity-primary-10` | `#0488451a` | B | `--sa-color-opacity-primary-10` |
| Dấu trừ, chữ số (Default, Hover, Focus) | `color/base/white` (`VariableID:5:181`) | `--sa-color-base-white` | `#ffffff` | A | `--sa-color-base-white` |
| Dấu tích (Default, Hover, Focus) | `Colors/Foreground/fg-white` (`VariableID:d0332892173773e85560a15440f9017ae8ef6c1b/6668:213`, collection "1. Color modes", **remote**, alias `Colors/Base/white`) | không có trong snapshot (`[NOT FOUND]`) | `#ffffff` | - | `--sa-color-base-white` (A, cùng giá trị) |
| Dấu tích, dấu trừ Disable | `component/icon/common/primary-disable` (`VariableID:44:53`) | `--sa-component-icon-common-primary-disable` | `#cbcfd3` | B | `--sa-component-icon-common-primary-disable` |
| Chữ số Disable | `text/primary-gray-muted` (`VariableID:205:4227`) | `--sa-text-primary-gray-muted` | `#cbcfd3` | **E** (đặt theo giá trị, a11y 1.57) | `--sa-color-neutral-500` (B, `VariableID:12:321`) |
| Chữ tiêu đề | `text/secondary-black (main)` (`VariableID:6036:129441`) | `--sa-text-secondary-black` | `#1f1f1f` | **E** (còn `secondary`/`black`) | `--sa-color-neutral-950` (A, `VariableID:12:159`) |
| Chữ mô tả | `text/gray-on-surface` (`VariableID:15:24`) | `--sa-text-gray-on-surface` | `#7b7d80` | **E** (đặt theo giá trị, a11y 4.13) | `--sa-color-neutral-700` (A, `VariableID:12:315`) |
| Chữ badge | `text/success` (`VariableID:44:42`) | `--sa-text-success` | `#229a16` | **E** (a11y 3.68) | `--sa-color-green-500` (B, `VariableID:12:332`) |
| Nền badge | `surface/success-muted` (`VariableID:416:6030`) | `--sa-surface-success-muted` | `#ecffea` | B | `--sa-surface-success-muted` |
| Bo góc 4px | `radius/sm` (`VariableID:3826:23501`) | `--sa-radius-sm` | 4 | A | `--sa-radius-sm` |
| Bo góc 6px (ô 20px) | `radius/sm-plus` (`VariableID:3826:23484`) | `--sa-radius-sm-plus` | 6 | B | `--sa-radius-sm-plus` |
| Bo badge | `radius/full` (`VariableID:4765:36697`) | `--sa-radius-full` | 999 | B | `--sa-radius-full` |
| Khoảng cách ô-nhãn 8px | `spacing/sm` (`VariableID:4754:32687`) | `--sa-spacing-sm` | 8 | A | `--sa-spacing-sm` |
| Cách giữa hai dòng nhãn 2px, `paddingTop` khung ô, padding dọc badge | `spacing/xxs` (`VariableID:4754:32683`) | `--sa-spacing-xxs` | 2 | B | `--sa-spacing-xxs` |
| Cách tiêu đề-badge 4px | `spacing/xs` (`VariableID:4754:32684`) | `--sa-spacing-xs` | 4 | A | `--sa-spacing-xs` |
| Padding ngang badge 6px | `spacing/xs-plus` (`VariableID:4754:32685`) | `--sa-spacing-xs-plus` | 6 | B | `--sa-spacing-xs-plus` |
| Padding 0 của instance ô | `spacing/none` (`VariableID:4754:32681`) | `--sa-spacing-none` | 0 | B | không cần (giá trị mặc định) |
| Font | `typography/family/display` (`VariableID:939:385`) | `--sa-typography-family-display` | `Public Sans` | A | `--sa-typography-family-display` |
| Cỡ chữ 10 / 11 / 12 / 14 / 16 | `typography/size/fs-sm` · `fs-md` · `fs-lg` · `fs-2xl` · `fs-xs` (`VariableID:939:388/394/395/396/397`) | `--sa-typography-size-fs-sm` … | 10 · 11 · 12 · 14 · 16 | **E** (thang không đơn điệu) | giá trị px theo text style (D4: thang cỡ chữ dùng số px) |
| Độ đậm Regular / Medium / Bold | `typography/weight/Regular` · `Medium` · `Bold` (`VariableID:939:419`, `1560:1408`, `939:421`) | `--sa-typography-weight-regular` … | 400 · 500 · 700 | **E** (naming) | giá trị số 400 / 500 / 700 |

**Chú thích bảng token:**

- **Token Base dùng trực tiếp (tạm):** CSS đang dùng 8 token Base (nhóm `--sa-color-*`): `--sa-color-base-white`, `--sa-color-neutral-300`, `--sa-color-neutral-400`, `--sa-color-neutral-500`, `--sa-color-neutral-700`, `--sa-color-neutral-950`, `--sa-color-green-500` và `--sa-color-opacity-primary-10` (Primitives, gate B; Figma gắn đúng token này cho vòng focus). Quy tắc tầng của `ds-conventions` yêu cầu Component → Semantic → Base, không dùng Base trực tiếp trong giao diện. Đây là **quyết định tạm** vì Figma đang gắn token gate E ở các vai trò viền, chữ; sẽ thay bằng token component checkbox khi `tokens-handler` có token được duyệt.
- Bảng có `Colors/Foreground/fg-white` (variable **remote**, không có trong snapshot `variable-figma-export/`): giá trị `#ffffff` lấy từ Figma live, tên CSS `[NOT FOUND]`, code dùng `--sa-color-base-white` cùng giá trị.
- Cỡ chữ của badge, mô tả, tiêu đề, chữ số đều qua text style (`Brand/Tini/Regular`, `Brand/Body-xs/Regular`, `Brand/Body-xs/Medium`, `Brand/Body-sm/Medium`, `Brand/Tini/Bold`, `Brand/Body-caption/Bold`, `Brand/Body-caption-sub/Bold`); code dùng giá trị px.

**Token cần xin `tokens-handler` (đề xuất, chưa được duyệt):**

1. Gate E nhưng đang gắn trực tiếp trong checkbox: `border/gray-stronger`, `border/gray-muted`, `text/primary-gray-muted`, `text/secondary-black (main)`, `text/gray-on-surface`, `text/success`, các `typography/size/fs-*` và `typography/weight/*`. Code đang dùng token/primitive qua gate cùng giá trị; nếu tên Figma được chuẩn hóa thì cập nhật ánh xạ.
2. Hover (Indeterminate, Number) dùng `surface/primary-hover` còn hover (Checked) dùng `component/checkbox/hover`; Disable (đã chọn, trừ, số) dùng `surface/primary-disable` còn Disable chưa chọn dùng `component/checkbox/disable`. Cần thống nhất một token component cho mỗi vai trò.
3. Dấu tích gắn `Colors/Foreground/fg-white` remote (ngoài snapshot): cần Designer gắn lại vào variable local cùng nghĩa hoặc `tokens-handler` đồng bộ snapshot.
4. Không có token component cho viền focus, vòng focus, dấu tích/trừ trắng, màu chữ nhãn của checkbox (ví dụ `component/checkbox/border`, `component/checkbox/label`): đề xuất khi cần tách tầng.

## Kiểm tra

Kiểm tra ngày 25/11/2026, ngoài docs shell: tách ba khối html / css / js của bài thành `example.html`, `sa-checkbox.css`, `sa-checkbox.js`, phục vụ bằng static server cục bộ, mở trong Chromium của Browser pane (DPR 1.25). Số đo viền 1px và bố cục lặp lại với `zoom: 0.8` (tương đương DPR 1; ở DPR 1.25 trình duyệt làm tròn viền 1px thành 0.8px). Public Sans được nạp từ Google Fonts chỉ trong trang thử (không nằm trong code bàn giao).

- **Ô chọn, 4 cỡ × 4 nội dung × (bình thường, Disable) = 32 tổ hợp:** kích thước ô 20 / 16 / 14 / 12px, bo góc 6px (xl) và 4px, viền 1px, nền và màu viền khớp bảng "Màu theo state" (chưa chọn `#ffffff` + `#dfe3e8`; đã chọn / trừ / số `#048845`, không viền; Disable `#f7f7f8` + `#eaecf0`), tâm dấu tích lệch 0 ngang và 0.25 / 0.29 / 0.21 / 0.17px lên trên (khớp Figma), vạch trừ rộng 8.5 / 10 / 7.5 / 6.5px (chiều dài + nét, md Disable 9.5px) và cao 1.5 / 2px, màu dấu tích/trừ/số `#ffffff` hoặc `#cbcfd3` khi Disable, chữ số 12 / 11 / 10 / 10px Bold. 0 sai lệch.
- **Có nhãn:** khung md 324 × 36, ô tại (0, 2), nhãn rộng 300 tại x = 24; khung lg (`sa-checkbox--xl`) 328 × 38, nhãn tại x = 28; Flip Right: ô tại x = 308. Tiêu đề 14px / 17px (md), 16px / 19px (lg), Medium `#1f1f1f`; mô tả 14px / 17px `#7b7d80`; badge nền `#ecffea` chữ `#229a16` cao 16px, cách tiêu đề 4px, lệch trục dọc 0.5px (md) và 1.5px (lg) như Figma. Độ rộng chữ khác Figma dưới 1px do phông (badge 33.56 so với 34px, chữ tiêu đề 62.22 so với 63px).
- **Hover (rê chuột thật vào nhãn):** chưa chọn viền `rgb(4, 136, 69)` nền trắng; đã chọn, trừ, số nền `rgb(4, 124, 63)` (`#047c3f`); Disable không đổi.
- **Focus (phím Tab thật, 4 input):** `:focus-visible` đúng cho cả bốn; chưa chọn viền `#048845` + `box-shadow: rgba(4, 136, 69, 0.1) 0 0 0 2px`; đã chọn, trừ, số nền `#047c3f` + cùng bóng.
- **JavaScript:** `data-sa-indeterminate` được đổi thành `input.indeterminate = true` và gỡ thuộc tính; gọi `SaCheckbox.init` nhiều lần không bật lại; bấm nhãn ô indeterminate thì `indeterminate = false` và `checked = true`; bấm nhãn ô Disable không đổi giá trị; `SaCheckbox.setIndeterminate` đặt/bỏ đúng.
- **`SDS-workspace/_tools/check-tokens.mjs`** chạy trên ba khối tách từ bài: 0 `HARDCODED`, 0 `DEPRECATED`, 0 `NOT-IN-TOKEN`; còn 42 `UNKNOWN-VAR` đều là biến cục bộ `--sa-checkbox-*` (không phải token Figma).
- **Token trong bảng:** tên và ID so với `tokens/generated/tokens.json` (sinh lại bằng `node scripts/build-tokens.mjs`, gate A 36 · B 200 · E 424): đủ 34 token Figma của bảng có trong snapshot; `Colors/Foreground/fg-white` không có (remote). Giá trị Light khớp Figma live.
- **Viewer trên website:** có tại `/components/checkbox/`, mục "Checkbox · Preview / Code" (anchor `#checkbox-preview`), đặt ngay trước "Hai component set". Viewer gồm 3 bảng: `primitive-checkbox` (64 variant), `_input-checkbox` (96 variant: 64 có nhãn và 32 chỉ ô chọn) và "Ví dụ trong bài". Ở 320px, panel ví dụ và lưới nhãn của `_input-checkbox` là vùng cuộn ngang có tên (`role=region`, `tabindex=0`); nhãn Figma 300px không co. Preview và tab code cùng đọc từ 3 khối code của bài. Hover, Focus và Indeterminate được ép state chỉ ở phía preview (trong iframe document); iframe không có script nên `sa-checkbox.js` không chạy trong preview, và CSP của site giữ nguyên. Ô mẫu gắn `inert`, không tương tác được. Bốn variant Disable chưa chọn có nhãn (Figma đặt nhầm `State=Focus`, xem mục phản hồi Designer số 4) được vẽ theo code Disable đúng nghĩa và có ghi chú trong viewer. Mã nguồn viewer: `website/src/lib/checkbox-preview.js`, `website/src/components/CheckboxReference.js`, `website/src/components/CheckboxPreview.js`, `website/src/styles/checkbox-preview.css`; test: `website/tests/checkbox-reference.spec.js` (7 test).
- **Chưa kiểm tra `[UNVERIFIED]`:** Firefox và Safari (CSS dùng `:is()`, `:indeterminate`, `vector-effect: non-scaling-stroke`), độ rộng trang 1920 / 1280 / 960px, trình đọc màn hình thật, tỷ lệ tương phản, màn hình DPR 1 thật. `node tests/run-tests.mjs`: không áp dụng (không sửa script hay token).

## Component liên quan trong Figma (ngoài 2 set của bài)

Danh sách ranh giới để tra cứu; bài này không mô tả chúng và không có code cho chúng. Node id đọc từ Figma ngày 25/11/2026 (chỉ đọc, quét 6 page: Table, Dropdown, Text input, Component, Create Campaign, Modals Creative Type).

- **Header và body của bảng, page "↳ ❖ Table"** (`818:2383`): `primitive-table-header-cell` (`6178:43942`) chứa instance `primitive-checkbox` ở các variant `State=Checkbox` / `Checkbox Only` (ví dụ `6183:1105`, `6272:127027`, kích thước lg và md, Color White và Gray; checkbox `6183:1139`, `6272:127108`); `primitive-table-body-cell` (`6186:1381`) variant `Content=Check Box` (`6198:174986` Default, `6198:174989` Hover; checkbox `6198:175014`, `6198:175041`). Chỉ dùng `primitive-checkbox`, không thấy instance `_input-checkbox`.
- **Dropdown, page "↳ ❖ Dropdown (Process)"** (`792:4862`): `primitive_dropdown-list-item` trong `_dropdown-list-item` (ví dụ `6171:4706`, `14551:384791`, `14553:386414`) có instance `primitive-checkbox`; `_chips` `Type=Check Box` (`15279:280546`, trong `_dropdown-trigger` `15279:280531`).
- **Bộ lọc ở chân bảng**: `_chips` trong `primitive-table-footer-cell` (`13039:291461`; checkbox `I13039:291410;10392:58590`).
- **Create Campaign, page "↳ ❖ Create Campaign"** (`2447:2190`): instance tên `Checkbox` (ví dụ `3427:6038`, `3427:6066`) trong "Demographics Container" (`3427:5680`), bên trong là `primitive-checkbox` (`I3427:6038;6136:108920`); trong `__list-contextual` (`I3491:45802;3427:7529`) và các "Positive/Negative/Neutral Option" (`I7688:129930;7666:254024`) cũng có `primitive-checkbox`.
- **Nhãn dùng chung với `_input-checkbox`**: `_content-label` (`5991:56781`), `primitive-label` (`5992:123730`, `5992:123724`), `Badge` (`2173:1698`). Cùng cấu trúc dùng cho radio (`_input-radio-button`).
- Chưa quét các page khác (còn ~120 page); danh sách không phải tập đầy đủ nơi checkbox được dùng (`[UNVERIFIED]`).

## Giới hạn và phần chưa xác minh

**Phản hồi cho Designer (lỗi hoặc thiếu trong Figma, không phải quy tắc). Mọi mục đã đọc lại từ Figma live ngày 25/11/2026 (chỉ đọc):**

1. *(xác nhận)* Tên property `Checbox Only` của `_input-checkbox` (`449:4138`) thiếu chữ "k", nên là `Checkbox Only`. Property `Indeterminate` có ba giá trị `false`, `true`, `Checkbox`; giá trị `Checkbox` chỉ xuất hiện ở bốn variant (`6112:116244`, `6112:116233`, `6112:116245`, `6112:116220`) và lẫn nghĩa với tên property `Checkbox Only`. Đề xuất: `Indeterminate` chỉ `false`/`true`.
2. *(xác nhận)* `Type=Indeteriminate` của `primitive-checkbox` (`3768:315`) sai chính tả: `Indeterminate`.
3. *(xác nhận)* Hai frame nhãn tên `icon/componet` (`11728:182293`, `11728:182297`) sai chính tả: `component`; và tên frame không khớp chữ trong frame (`_input-checkbox`, `primitive-checkbox`).
4. *(xác nhận)* Bốn variant Disable chưa chọn có nhãn (`453:2047`, `6098:96964`, `6098:96393`, `6102:45129`) chứa instance `primitive-checkbox` đặt `State=Focus` thay vì `State=Disable`: ô hiển thị viền xanh và vòng focus trong khi tên variant là Disable. Code của bài vẽ Disable đúng nghĩa. Đề xuất: đổi instance sang `State=Disable, Type=Default`.
5. *(xác nhận)* `State=Disable` của `_input-checkbox` không làm mờ chữ: tiêu đề `#1f1f1f`, mô tả `#7b7d80`, badge giữ nguyên như Default ở cả 64 variant có nhãn, chỉ ô chọn đổi. Cần Designer xác nhận có chủ đích hay chưa thiết kế.
6. *(xác nhận)* Cách mã hoá nội dung không thống nhất giữa hai nhóm của `_input-checkbox`: có nhãn dùng `Checked=true` cho Indeterminate và Count Number, còn `Checbox Only=true` dùng `Checked=false` (và `Indeterminate=true` hoặc `Count Number=true`). Trong `primitive-checkbox`, `Checked` thừa so với `Type` (chỉ `Type=Checked` có `Checked=true`; Indeteriminate và Number có `Checked=false` nhưng vẽ nền xanh). Đề xuất một nguồn sự thật: bỏ `Checked` hoặc bỏ `Type=Checked`.
7. *(xác nhận)* Tên kích thước lệch nhau giữa hai set: `primitive-checkbox` là xl / lg (main) / md / sm (20 / 16 / 14 / 12px), `_input-checkbox` là md / lg (16 / 20px). Size md của input dùng `primitive-checkbox` "lg (main)", lg dùng "xl". Giá trị `lg (main)` có chú thích "(main)" lẫn trong giá trị property. Cỡ md và sm (14, 12px) của primitive không có bản có nhãn.
8. *(xác nhận)* Dấu tích gắn variable **remote** `Colors/Foreground/fg-white` (`VariableID:d0332892173773e85560a15440f9017ae8ef6c1b/6668:213`, collection "1. Color modes"), không có trong snapshot; dấu trừ và chữ số gắn local `color/base/white`. Đề xuất gắn dấu tích vào variable local.
9. *(xác nhận)* Binding không đồng nhất giữa các Type: Hover Checked dùng `component/checkbox/hover` còn Hover Indeterminate/Number dùng `surface/primary-hover` (cùng `#047c3f`); Disable chưa chọn dùng `component/checkbox/disable` còn Disable Checked/Indeterminate/Number dùng `surface/primary-disable` (cùng `#f7f7f8`).
10. *(xác nhận)* Khung dấu trừ không đồng nhất: ở Default `md` và `sm` khung `minus` 16 × 16 đặt tại (-1, -1) và (-2, -2) (tràn ra ngoài ô 14 / 12px); ở xl khung 14 × 14 tại (3, 3) nhưng ở xl Focus là 16 × 16 tại (2, 2); ở Disable khung `minus` rộng 8 tại các vị trí khác. Dấu trừ md Disable dài 8px, còn md Default/Hover/Focus dài 6px. Ở Disable, khung `minus` luôn rộng 8 (không fill, không viền) ở cả 4 cỡ, còn nét vẽ `minus` bên trong dài 8 / 7 / 8 / 5px cho xl / lg / md / sm (cách mép khung 0 / 0.5 / 0 / 1.5px); code theo độ dài nét vẽ, không theo khung.
11. *(xác nhận)* Chữ số Number: xl có khung 6 × 13 lệch tâm 0.5px lên trên, sm Focus rộng 5px tại x = 3.5 còn các state khác 4px tại x = 4. Ba text style khác nhau (`Brand/Body-caption-sub/Bold` 11px cao dòng 110% ở lg; `Brand/Body-caption/Bold` 12px ở xl; `Brand/Tini/Bold` 10px ở md và sm).
12. *(xác nhận)* Nét dấu tích sm là 1.22px còn các cỡ khác 1.6666px (xl không dày hơn lg); nét dấu trừ xl 2px, còn lại 1.5px.
13. *(xác nhận)* Trong `_input-checkbox`, cả md và lg đều dùng `_content-label` `Size=lg` nhưng `primitive-label` bên trong là `Size=sm` (md) và `Size=md` (lg); `Size` của `_content-label` không phản ánh cỡ thực.
14. *(xác nhận)* Chữ nhãn cố định ở mọi variant ("Title here", "Beta", "Insert description right here."): không có trường hợp chữ dài, xuống dòng hay cắt chữ trong Figma; nhãn rộng cố định 300px.
15. *(xác nhận)* Token gate E gắn trực tiếp vào checkbox (`border/gray-stronger`, `border/gray-muted`, `text/primary-gray-muted`, `text/secondary-black (main)`, `text/gray-on-surface`, `text/success`) và `typography/size/fs-*`.
16. Vòng focus chỉ rộng 2px mờ 10% (`#0488451a`) trên nền trắng: độ nhìn thấy thấp; cân nhắc `Border/primary-line` đậm hơn. Chưa đo tỷ lệ tương phản.

**Chưa xác minh / không tìm thấy:**

- `[NOT FOUND]` Active/Pressed, Loading, Error/Invalid, Required, hành vi khi nhãn dài hoặc xuống dòng, nhóm checkbox (checkbox group, select all), Dark mode. `Hover` có ở cả hai set; `Disable` có ở cả hai set; `Focus` có ở cả hai set.
- `[NOT FOUND]` Variant có nhãn cho `primitive-checkbox` md (14px) và sm (12px); `_input-checkbox` không có Size xl hay sm. Code vẫn cho kết hợp `sa-checkbox--md` / `sa-checkbox--sm` với nhãn, nhưng cỡ chữ nhãn lúc đó là cỡ md (14px) và **không có nguồn Figma**.
- Variant mặc định của từng set trong Figma, chỉ là mặc định của set chứ không phải quy tắc thiết kế: `primitive-checkbox` = `Size=xl, State=Default, Checked=false, Type=Default`; `_input-checkbox` = `Indeterminate=false, Count Number=false, Checked=false, State=Default, Flip Checkbox=Left, Size=md, Checbox Only=false`. Không có mô tả (`description`) ở cả hai set.
- `[UNVERIFIED]` Vùng Hover: Figma chỉ đổi ô, không nói vùng nhạy. Code áp Hover khi trỏ vào cả nhãn (vì `<label>` bọc input); chưa có thiết kế xác nhận.
- `[UNVERIFIED]` Con trỏ chuột (`cursor: pointer` / `not-allowed`) và việc `Count Number` có tăng/giảm số theo logic nào: Figma chỉ vẽ số "1".
- `[UNVERIFIED]` Dấu tích có đúng hình trên mọi cỡ ngoài số đo hộp: path `M 8 0 L 2.5 5.5 L 0 3` chỉ đọc ở cỡ lg và co tỷ lệ; hình khớp bằng mắt và số đo hộp, chưa so từng điểm ảnh với SVG xuất.
- `[UNVERIFIED]` Tỷ lệ tương phản chữ, vòng focus trên nền khác trắng, tỷ lệ tương phản của `text/gray-on-surface` (gate ghi 4.13) trong ngữ cảnh thật.
- Chỉ **Light mode** (D9). Không có dữ liệu Dark cho checkbox trong bài này.
- Đề xuất đặt tên class (`sa-checkbox*`), biến `--sa-checkbox-*` và JavaScript tuỳ chọn **chưa được duyệt**.
