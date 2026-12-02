---
title: Avatar
description: Đại diện người dùng hoặc tài khoản bằng ảnh, chữ hoặc biểu tượng.
section: Components
updated: 01/12/2026
status: draft
sources:
  - label: SmartAds Design System — frame Avatar "body"
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11667-52598&m=dev
  - label: primitive-avatar
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=519-3246&m=dev
  - label: primitive-avatar-online-indicator
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=2635-4016&m=dev
  - label: _generic-avatar
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5439-2699&m=dev
  - label: _avatar-group
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6198-174798&m=dev
---


## Playground

<!-- sds-playground -->

Chọn thuộc tính để xem mẫu và mã; mẫu sản phẩm giữ Light theo nguồn.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | --- | --- |
| `primitive-avatar` | 54 | 9 cỡ × Enable/Focus/Disable × Online. |
| `primitive-avatar-online-indicator` | 12 | 6 cỡ × True/False. |
| `_generic-avatar` | 60 | Chỉ tổ hợp thực có; Gradient Default có ngoại lệ chữ AJ. |
| `_avatar-group` | 4 | sm / md / lg / xl. |

Giữ các tổ hợp thiếu và khác biệt focus/viền; xem Markdown nguồn để đối chiếu từng trường hợp.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| Avatar | primitive-avatar | 4xs / 3xs / 2xs / xs / sm / md / lg / xl / 2xl | Kích thước ảnh. |
| State | primitive-avatar | Enable / Focus / Disable | Trạng thái nguồn; focus khác nhau theo Online. |
| Online | primitive-avatar | true / false | Có hoặc không có chấm online. |
| Size · Online | primitive-avatar-online-indicator | xs / sm / md / lg / xl / 2xl · True / False | Chấm trạng thái độc lập. |
| Style · Color · Size · Type | _generic-avatar | Text / Generic avatar · Green / Gray / Gradient · xs / sm / md / lg · Default / Verify / Dot | Chỉ 60 tổ hợp thực có, không nhân thành ma trận đầy đủ. |
| Size | _avatar-group | sm / md / lg / xl | Nhóm bốn ảnh và chip đếm. |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Avatar ảnh và nhóm avatar kèm chip đếm. Avatar chữ có trong Playground và ma trận biến thể. Mẫu dùng đúng các biến thể nguồn, không xác nhận một workflow SmartAds mới.

## Cấu tạo & token

| Lớp | Có ở | Mô tả (từ Figma) |
| --- | --- | --- |
| 1. Hình tròn nền | mọi avatar | Vòng tròn đường kính bằng kích thước. Avatar ảnh dùng ảnh raster đã cắt tròn; avatar chữ/hình người có nền màu. |
| 2. Nội dung | ảnh · chữ viết tắt · hình người | **Ảnh** (`primitive-avatar`); **chữ viết tắt** "AJ" Public Sans Bold, căn giữa (`Style=Text`); **hình người** gồm đầu và thân (`Style=Generic avatar`). |
| 3. Viền tương phản | hầu hết avatar | Stroke INSIDE đen 10%, biến `component/avatar/border-contrast` (`#0000001a`). Độ dày và việc hiện/ẩn **khác nhau theo variant** (0.5px, 1px, ẩn): xem bảng "Viền tương phản theo variant" ở mục `primitive-avatar`. |
| 4. Chấm online | `Online=true`, `Type=Dot` | Instance chỉ báo online, phần tô nằm **sát góc dưới phải** avatar, nền `surface/success`; viền trắng là stroke **OUTSIDE**, nhô ra ngoài avatar bằng đúng bề dày viền. |
| 5. Dấu xác minh | `Type=Verify` | Icon `icon-verified` (hình huy hiệu răng cưa xanh `#048845`, viền trắng, dấu tích trắng), nhô ra góc dưới phải. Component set `icon-verified` (`16133:51212`, component từ thư viện ngoài file) có Color=Gray (`16133:51213`) và Color=Green (`16133:51214`); mọi variant avatar đều dùng Green. |
| 6. Vòng focus | `State=Focus, Online=true` (chỉ nhóm này trong Figma) | Effect style `Focus/ring-primary-xs`: bóng đổ 0 0 0 1px `#048845`, bám ngoài avatar. |
| 7. Viền ngăn cách trong nhóm | `_avatar-group` | Viền trắng **OUTSIDE** bao ngoài ảnh (1 / 1.5 / 1.7 / 2px); ảnh giữ nguyên 24 / 32 / 40 / 48px. |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Viền tương phản | `component/avatar/border-contrast` | — | `#0000001a` |
| Chấm online | — | `surface/success` | `#229a16` |
| Nền avatar Green | — | `surface/sidebar-press` | `#dffcdd` |
| Chữ avatar Green | — | `text/primary-green` | `#048845` |

Ảnh primitive 4xs → 2xl: 14 / 16 / 20 / 24 / 32 / 40 / 48 / 56 / 64px (0.875 / 1 / 1.25 / 1.5 / 2 / 2.5 / 3 / 3.5 / 4rem). Chấm online và viền ngoài giữ kích thước riêng theo từng variant.

Số đo, tên token và ngoại lệ giữ theo nguồn; biến cục bộ của code không phải token Figma. Bảng binding đầy đủ còn trong Markdown nguồn.

## Hướng dẫn dùng

**Khi dùng:** Dùng để nhận diện người hoặc tài khoản trong ngữ cảnh đã có tên.

**Khi không dùng:** Không dùng chấm online thay cho mô tả trạng thái khi người đọc cần hiểu ý nghĩa.

### Do

Giữ tên người hoặc tài khoản rõ ràng bên cạnh ảnh.

### Don't

Chỉ dùng ảnh hoặc màu chấm để truyền đạt thông tin cần phân biệt.

## Trợ năng

Đặt tên truy cập theo người hoặc tài khoản; ảnh trang trí cạnh tên có thể dùng alt rỗng. Nếu Avatar là nút hoặc liên kết, giữ ngữ nghĩa và bàn phím của phần tử đó. Focus của mẫu nguồn chỉ xuất hiện ở các biến thể đã ghi; ngoại lệ vẫn nằm trong chi tiết nguồn.

## Chi tiết nguồn

<!-- sds-component-source -->

Các mục dưới giữ bằng chứng, số đo, code và kết quả kiểm tra gốc; ngày kiểm tra là ngày được ghi trong từng mục, không phải xác minh mới ngày 26/11/2026.

## Trạng thái và nguồn

**Bản nháp (`draft`).** Số đo, variant và token trong bài lấy từ Figma file `cRZ5kIi4kD6j9lh1dbh5mh`, frame `body` node `11667:52598` (1240 × 1615), đọc **trực tiếp ngày 20/11/2026** và đọc lại **từng variant ngày 25/11/2026** bằng tài khoản `info@smartads.tech` (đã xác minh bằng `whoami`) qua công cụ chỉ đọc `get_metadata`, `get_design_context`, `get_variable_defs`, `get_screenshot` và các script `use_figma` chỉ `return` dữ liệu (đọc cây layer: stroke, fill, effect, vị trí, kích thước của cả 4 set). Không ghi gì vào Figma. Frame gồm **4 component set**: `primitive-avatar`, `primitive-avatar-online-indicator`, `_generic-avatar` và `_avatar-group`.

Code bàn giao ở mục **Code bàn giao** là **HTML/CSS/JavaScript thuần** theo `component-code-rules.md`, chỉ Light mode (D9). Code được dựng để **từng variant và state khớp Figma 1:1** (không thêm variant hay state mà Figma không có; ngoại lệ duy nhất là JavaScript tuỳ chọn, xem mục riêng). Đây là bản dựng từ Figma, **chưa phải thư viện component đã phát hành**; tên class `sa-avatar*` và biến cục bộ `--sa-avatar-*` là đề xuất của tài liệu, chưa được duyệt. Phần chưa xác minh nằm ở mục **Giới hạn và phần chưa xác minh** cuối bài.

## Mục đích

Avatar đại diện cho một người dùng hoặc tài khoản. Bài này chỉ mô tả **4 component set** trong frame `body` (`11667:52598`) của page "↳ ❖ Avatar" và các số đo, variant, state, token đọc được từ chúng. Frame "Introduction Avatar" (`11667:52167`, cùng page) nằm ngoài phạm vi bài này.

## Bốn component set

| Component set | Node | Property | Số variant |
| --- | --- | --- | ---: |
| `primitive-avatar` | `519:3246` | `Avatar` (kích thước): 4xs, 3xs, 2xs, xs, sm, md, lg, xl, 2xl · `State`: Enable, Focus, Disable · `Online`: true, false | 54 (9 × 3 × 2) |
| `primitive-avatar-online-indicator` | `2635:4016` | `Size`: xs, sm, md, lg, xl, 2xl · `Online`: True, False | 12 (6 × 2) |
| `_generic-avatar` | `5439:2699` | `Style`: Text, Generic avatar · `Color`: Green, Gray, Gradient · `Size`: xs, sm, md, lg · `Type`: Default, Verify, Dot | 60 (không đủ ma trận, xem bảng bên dưới) |
| `_avatar-group` | `6198:174798` | `Size`: sm, md, lg, xl | 4 |

Ghi chú tên: property kích thước của `primitive-avatar` tên là `Avatar` (trùng tên component), không phải `Size`. Nhãn tiêu đề trong frame ghi `_avatar_group` (gạch dưới), còn component set tên `_avatar-group` (gạch nối); bài dùng tên component set.

## Anatomy

| Lớp | Có ở | Mô tả (từ Figma) |
| --- | --- | --- |
| Hình tròn nền | mọi avatar | Vòng tròn đường kính bằng kích thước. Avatar ảnh dùng ảnh raster đã cắt tròn; avatar chữ/hình người có nền màu. |
| Nội dung | ảnh · chữ viết tắt · hình người | **Ảnh** (`primitive-avatar`); **chữ viết tắt** "AJ" Public Sans Bold, căn giữa (`Style=Text`); **hình người** gồm đầu và thân (`Style=Generic avatar`). |
| Viền tương phản | hầu hết avatar | Stroke INSIDE đen 10%, biến `component/avatar/border-contrast` (`#0000001a`). Độ dày và việc hiện/ẩn **khác nhau theo variant** (0.5px, 1px, ẩn): xem bảng "Viền tương phản theo variant" ở mục `primitive-avatar`. |
| Chấm online | `Online=true`, `Type=Dot` | Instance chỉ báo online, phần tô nằm **sát góc dưới phải** avatar, nền `surface/success`; viền trắng là stroke **OUTSIDE**, nhô ra ngoài avatar bằng đúng bề dày viền. |
| Dấu xác minh | `Type=Verify` | Icon `icon-verified` (hình huy hiệu răng cưa xanh `#048845`, viền trắng, dấu tích trắng), nhô ra góc dưới phải. Component set `icon-verified` (`16133:51212`, component từ thư viện ngoài file) có Color=Gray (`16133:51213`) và Color=Green (`16133:51214`); mọi variant avatar đều dùng Green. |
| Vòng focus | `State=Focus, Online=true` (chỉ nhóm này trong Figma) | Effect style `Focus/ring-primary-xs`: bóng đổ 0 0 0 1px `#048845`, bám ngoài avatar. |
| Viền ngăn cách trong nhóm | `_avatar-group` | Viền trắng **OUTSIDE** bao ngoài ảnh (1 / 1.5 / 1.7 / 2px); ảnh giữ nguyên 24 / 32 / 40 / 48px. |

## primitive-avatar

### Kích thước và chấm online

Cả 9 kích thước đều có đủ State × Online (54 variant). Đường kính đọc từ metadata live. **Phần tô** của chấm online lấy từ chính variant `Online=true`: nhóm 4xs đến 2xs dùng tỷ lệ **30%** đường kính, nhóm xs đến 2xl dùng **25%**. Phần tô nằm sát góc dưới phải (ví dụ md: instance 10 × 10 tại (30, 30) trong avatar 40). Viền trắng của chấm là stroke **OUTSIDE**: bao ngoài phần tô và nhô ra khỏi avatar bằng bề dày viền (md: phần tô 10px, vòng ngoài 14px, nhô ra 2px). Đã đo bằng ảnh xuất: avatar md `Enable, Online=true` là **42 × 42**, hàng điểm ảnh y=35 là 2px trắng, 10px xanh, 2px trắng.

| `Avatar` | Đường kính | Phần tô chấm | Viền trắng (ngoài) | Ảnh xuất `Focus + Online=true` (đo trực tiếp) | Class code |
| --- | ---: | ---: | ---: | ---: | --- |
| 4xs | 14px | 4.2px (30%) | 1px | 16 × 16 | `sa-avatar--4xs` |
| 3xs | 16px | 4.8px (30%) | 1px | 18 × 18 | `sa-avatar--3xs` |
| 2xs | 20px | 6px (30%) | 1px | 22 × 22 | `sa-avatar--2xs` |
| xs | 24px | 6px (25%) | 1px | 26 × 26 | `sa-avatar--xs` |
| sm | 32px | 8px (25%) | 1px | 34 × 34 | `sa-avatar--sm` |
| md | 40px | 10px (25%) | 2px | 43 × 43 | `sa-avatar--md` |
| lg | 48px | 12px (25%) | 2px | 51 × 51 | `sa-avatar--lg` |
| xl | 56px | 14px (25%) | 2px | 59 × 59 | `sa-avatar--xl` |
| 2xl | 64px | 16px (25%) | 2px | 67 × 67 | `sa-avatar--2xl` |

Cột ảnh xuất gồm vòng focus 1px ở bên trái/trên cộng viền chấm nhô ra ở bên phải/dưới (ví dụ md: 1 + 40 + 2 = 43). Ở state Disable, chấm online của 3xs lệch 0.2px vào trong và của 4xs lệch 0.2px ra ngoài so với góc; các state khác nằm sát góc. Đây là sai lệch nhỏ trong Figma; code dùng một quy tắc chung cho mọi state.

### State

| `State` Figma | Đọc từ cây layer Figma (25/11/2026) | Ánh xạ code |
| --- | --- | --- |
| Enable | Ellipse ảnh (image fill) có stroke tương phản INSIDE 10%; `Online=true` thêm instance chấm online. | Mặc định, không cần class. |
| Focus | **Chỉ `Online=true` (9 variant) có vòng focus**: ellipse có effect DROP_SHADOW `Focus/ring-primary-xs` (blur 0, spread 1, `#048845`) và stroke tương phản bị **ẩn**. `Online=false` (9 variant, ví dụ `519:3490`) **không có vòng**, stroke tương phản vẫn hiện 1px (ảnh xuất 40 × 40, không có điểm ảnh xanh). | `:focus-visible` trên phần tử focus được. **Chỉ avatar ảnh có `sa-avatar__status` mới có vòng `0 0 0 1px #048845` và ẩn viền tương phản**; avatar ảnh không có chấm khi focus giữ viền 1px và **không có vòng** (đúng Figma). |
| Disable | Ellipse có hai fill xếp chồng: ảnh rồi **fill trắng `#ffffff` opacity 0.5**; viền tương phản chỉ có ở `Online=true` (1px), **không có** ở `Online=false`. Chấm online (instance riêng) không bị phủ. | `[aria-disabled="true"]` hoặc `:disabled`; CSS vẽ `::after` trắng 50% (`color-mix`) trên ảnh, dưới viền tương phản và chấm online; viền tương phản bị bỏ khi không có chấm online. Cần trình duyệt hỗ trợ `:has()` và `color-mix()`. |

4 set avatar chỉ có State Enable, Focus và Disable (ở `primitive-avatar`), không có Hover hay Pressed; Hover có ở component cha `_name-account-header` (`15462:122063`) và `primitive-table-body-cell` Count Avatar Group (`6198:174932`), không phải ở avatar. Không có State Loading trong 4 set; skeleton cho avatar nằm ở component khác (xem mục "Component liên quan trong Figma"). Code không tự thêm hover, pressed hay loading. State chỉ tồn tại cho `primitive-avatar`: `_generic-avatar` và `_avatar-group` không có State nên code không áp dụng vòng focus hay lớp phủ Disable cho chúng.

Mọi avatar ảnh trong Figma (54 variant của `primitive-avatar` và 16 instance trong `_avatar-group`) dùng **cùng một ảnh mẫu** 400 × 400 (image fill, `scaleMode: FILL`, imageHash `85d4b947ec9772d4555bb13547f15687c74caa79`, ví dụ layer ellipse `519:3243`). Bài không kèm ảnh trong code bàn giao; viewer trên website dùng chính ảnh này (xuất ngày 25/11/2026).

### Viền tương phản theo variant

Đọc từ cây layer ngày 25/11/2026; code (`--sa-avatar-contrast-width`, `::before`) khớp từng dòng.

| Variant | Viền tương phản `component/avatar/border-contrast` |
| --- | --- |
| `primitive-avatar`, Enable, `Online=false` | **0.5px** ở 4xs, 3xs, 2xs, xs, sm; **1px** ở md, lg, xl, 2xl |
| `primitive-avatar`, Enable, `Online=true` | 1px ở mọi kích thước (kể cả 4xs đến sm) |
| `primitive-avatar`, Focus, `Online=false` | 1px ở mọi kích thước; không có vòng focus |
| `primitive-avatar`, Focus, `Online=true` | stroke có nhưng **ẩn**; thay bằng vòng focus 1px `#048845` |
| `primitive-avatar`, Disable, `Online=false` | **không có stroke** (lớp phủ trắng 50%) |
| `primitive-avatar`, Disable, `Online=true` | 1px (lớp phủ trắng 50%) |
| `_generic-avatar`, Green và Gray (Text và Generic avatar) | 1px ở xs, sm, md, lg |
| `_generic-avatar`, Gradient (12 variant) | stroke có nhưng **ẩn** |
| `_avatar-group`: ảnh (instance `primitive-avatar`, Enable, Online=false) | 0.5px ở nhóm sm và md (avatar xs, sm); 1px ở nhóm lg và xl (avatar md, lg) |
| `_avatar-group`: chip "+9" | 1px |

## primitive-avatar-online-indicator

Chấm trạng thái dùng độc lập hoặc lồng trong avatar. Hình tròn, bo `radius/40 (40px)`. **Kích thước ở cột "Phần tô" là kích thước node (phần tô)**; viền trắng là stroke **OUTSIDE**, nên ảnh xuất lớn hơn: md node 10 × 10 xuất **14 × 14**, xs node 6 × 6 xuất **8 × 8** (đo trực tiếp).

| `Size` | Phần tô (node) | Viền trắng (ngoài) | `Online=True` | `Online=False` |
| --- | ---: | ---: | --- | --- |
| xs | 6px | 1px | `surface/success` `#229a16` | `surface/primary-disable` `#f7f7f8` |
| sm | 8px | 1px | như trên | như trên |
| md | 10px | 2px | như trên | như trên |
| lg | 12px | 2px | như trên | như trên |
| xl | 14px | 2px | như trên | như trên |
| 2xl | 16px | 2px | như trên | như trên |

Chấm đứng riêng là **component set `primitive-avatar-online-indicator`** (12 variant: 6 `Size` × `Online` True/False). Code dùng class **`sa-avatar-indicator`** với `sa-avatar-indicator--xs` … `--2xl` và `sa-avatar-indicator--offline` cho `Online=False` (nền `surface/primary-disable`). Kích thước bố cục của phần tử bằng phần tô (md: 10px); viền trắng ngoài vẽ bằng `box-shadow` nên không đổi kích thước bố cục, đúng như node Figma (md: node 10px, ảnh xuất 14 × 14).

Trong avatar, chấm là **instance của set này**: `primitive-avatar` và `_generic-avatar` chỉ dùng `Online=True`. Chấm trong avatar dùng `sa-avatar__status` (kích thước theo cỡ avatar: 4xs, 3xs và 2xs dùng instance `Size=xs` với scale 0.7, 0.8 và 1, nên 4.2 / 4.8 / 6px; từ xs trở lên dùng đúng `Size` tương ứng). Tên instance trong Figma không thống nhất: các variant `Style=Text, Color=Gradient, Type=Dot` của `_generic-avatar` (ví dụ `11939:161335`) và một số variant của `primitive-avatar` (4xs Enable/Focus, 3xs Disable, 2xl Enable, Online=true) dùng tên `primitive-avatar-online-indicator`; các variant khác dùng `_Avatar online indicator`. Chấm `Online=False` chỉ có ở set độc lập, **không có avatar nào dùng** nên code không cho `sa-avatar__status` biến thể offline.

## _generic-avatar

Dùng khi chưa có ảnh. `Style=Text` hiển thị **chữ viết tắt** ("AJ" trong Figma), `Style=Generic avatar` hiển thị **hình người** (đầu hình tròn và thân hình elip, tỷ lệ cố định theo kích thước). Kích thước chỉ có xs, sm, md, lg.

### Ma trận variant thực tế (60)

| `Style` | `Color` | Default | Verify | Dot |
| --- | --- | :---: | :---: | :---: |
| Text | Green | có | có | có |
| Text | Gray | có | có | có |
| Text | Gradient | không có | có | có |
| Generic avatar | Green | có | có | có |
| Generic avatar | Gray | có | có | có |
| Generic avatar | Gradient | có (nhưng hiển thị **chữ "AJ"**, không phải hình người) | không có | không có |

Mỗi ô "có" tồn tại đủ 4 kích thước (xs, sm, md, lg): 24 + 8 + 24 + 4 = **60**. Ghi chú quan trọng: variant `Style=Generic avatar, Color=Gradient, Type=Default` (4 variant) **thực chất là avatar chữ** (nền gradient, chữ trắng "AJ"), và `Style=Text, Color=Gradient, Type=Default` **không tồn tại**. Có vẻ giá trị `Style` của 4 variant này bị đặt nhầm; xem mục **Giới hạn và phần chưa xác minh**.

### Màu

| `Color` | Nền | Hình người | Chữ viết tắt |
| --- | --- | --- | --- |
| Green | `surface/sidebar-press` `#dffcdd` | `color/primary/600` `#047c3f` | `text/primary-green` `#048845` |
| Gray | `surface/gray` `#f0f2f4` | `component/icon/common/primary` `#9ea1a5` | `text/secondary-black-weak` `#3c3c3c` |
| Gradient | paint style `Gradient/gradient-linear-avatar`: `#19d676` đến `#6ebbff`, chạy từ góc dưới phải lên góc trên trái | không có | `text/primary-white` `#ffffff` |

Viền tương phản 1px `component/avatar/border-contrast` có ở avatar Green và Gray. **Avatar Gradient không có viền này** (SVG xuất của avatar Gradient chỉ có hình tròn nền, không có vòng viền; đã kiểm ở kích thước md); code tắt `::before` cho `sa-avatar--gradient`.

### Kích thước và chữ

Chữ viết tắt luôn **Public Sans Bold**, `line-height` 120%, `letter-spacing` 0, căn giữa.

| `Size` | Đường kính | Text style | Cỡ chữ | Dấu xác minh | Mép nhô ra phải / dưới |
| --- | ---: | --- | ---: | ---: | --- |
| xs | 24px | `Brand/Body-caption/Bold` | 12px | 10px | 3px / 0 |
| sm | 32px | `Brand/Body-sm/Bold` | 16px | 14px | 4px / 0 |
| md | 40px | `Brand/Body-md/Bold` | 18px | 18px | 6px / 0 |
| lg | 48px | `Brand/Body-lg/Bold` | 20px | 20px | 6px / 0 |

Hình người co giãn theo tỷ lệ kích thước: thân elip tâm (50%, 95%) bán kính 40% × 30%, đầu hình tròn tâm (50%, 40%) bán kính 20% (tính từ SVG xuất ở xs, sm, md, lg).

### Type

- **Default:** chỉ có nội dung.
- **Verify:** thêm dấu xác minh ở góc dưới phải, sát mép dưới và nhô ra ngoài mép phải như bảng trên. Huy hiệu tô `component/icon/common/primary-green` `#048845`, viền trắng 1px không đổi theo kích thước, dấu tích trắng.
- **Dot:** thêm chấm online giống `primitive-avatar` (instance 10 × 10 tại (30, 30) ở md, tức sát góc; phần tô 25% đường kính, viền trắng OUTSIDE 1px ở xs và sm, 2px ở md và lg; ảnh xuất md là 42 × 42).

## _avatar-group

Một nhóm gồm **4 avatar ảnh** chồng lên nhau và **một chip đếm "+9"** (là một instance `_generic-avatar` `Style=Text, Color=Gray, Type=Default`; nội dung "+9" là override của text layer `Initial`, set `_generic-avatar` không có TEXT property). Avatar sau nằm đè lên avatar trước. Mỗi avatar ảnh là một instance của `primitive-avatar` (`Avatar=xs|sm|md|lg`, `State=Enable`, `Online=false`) có viền trắng ngăn cách (`border/white`) là stroke **OUTSIDE**: ảnh vẫn là 24 / 32 / 40 / 48px, viền nằm ngoài và nhô ra (ảnh xuất của nhóm: sm 105 × 26, md 138 × 35, lg 154 × 43–44, xl 178 × 52, đo trực tiếp; chiều cao = đường kính + 2 × viền). Chip đếm không có viền trắng, chỉ có viền tương phản.

| `Size` | Kích thước mỗi avatar | Tương ứng kích thước avatar | Chồng lấn | Viền trắng | Cỡ chữ chip | Rộng × cao tổng |
| --- | ---: | --- | ---: | ---: | ---: | --- |
| sm | 24px | xs | 4px | 1px | 12px | 104 × 24 |
| md | 32px | sm | 6px | 1.5px | 16px | 136 × 32 |
| lg | 40px | md | 12px | 1.7px | 18px | 152 × 40 |
| xl | 48px | lg | 16px | 2px | 20px | 176 × 48 |

Rộng tổng = 5 × kích thước − 4 × chồng lấn (đã khớp 4 giá trị Figma, bước giữa hai tâm 20 / 26 / 28 / 32px; viền ngoài không tính vào kích thước bố cục). Ở nhóm lg, viền trắng là **1.7px** và ở md là **1.5px** (giá trị thật trong Figma, xem mục **Giới hạn và phần chưa xác minh**); trình duyệt ở màn hình DPR 1 làm tròn viền thập phân khi vẽ.

## Code bàn giao

Ba tab dưới đây là mã **thuần**, dùng được ngoài docs shell: HTML ngữ nghĩa, CSS có phạm vi `sa-…` và JavaScript tuỳ chọn. Source tab được chép nguyên từ file đã kiểm tra ngoài docs shell (xem mục **Kiểm tra**).

**Cách chạy độc lập:** đặt ba khối thành `example.html`, `sa-avatar.css`, `sa-avatar.js` cùng thư mục, thêm một ảnh `avatar.png` (ảnh mẫu của file Figma, 400 × 400, layer `519:3243`; thay bằng ảnh người dùng), rồi mở bằng static server, ví dụ `npx serve .`. Nạp CSS bằng `<link rel="stylesheet" href="sa-avatar.css">`; JavaScript tuỳ chọn bằng `<script src="sa-avatar.js"></script>`.

**Phụ thuộc:**

- Token `--sa-*` của SDS: CSS đã kèm giá trị dự phòng chụp từ Figma ngày 20/11/2026, nên chạy được khi dự án chưa nạp token. Nếu nạp token SDS, giá trị token thắng giá trị dự phòng.
- Font **Public Sans** (Bold) cho chữ viết tắt: nạp riêng (Google Fonts hoặc file font của dự án).
- Ảnh người dùng. Không đi kèm ảnh nào trong bài.
- Dấu xác minh dùng một `<symbol>` SVG đặt một lần trong trang (hình đo từ `icon-verified` của Figma, không phải icon MingCute).
- Preview trên website (`/components/avatar/`): viewer chạy trong iframe chặn script và nạp ảnh mẫu của chính file Figma (400 × 400, xuất ngày 25/11/2026, `website/public/figma/avatar/avatar.png`, nguồn `source.json`), tab HTML vẫn ghi `src="avatar.png"` như code bàn giao. Khi nhúng ví dụ vào iframe chặn script ở nơi khác, ảnh phải nạp được từ cùng origin hoặc đổi `src` sang ảnh `data:`.

### HTML

```html
<!-- Sprite dấu xác minh (Type=Verify): đặt một lần trong trang. Hình lấy từ icon-verified của Figma (md 18px). -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="sa-avatar-verified" viewBox="0 0 18 18">
    <g transform="translate(0.436 0.78)">
      <path class="sa-avatar-seal__body" d="M15.455 6.72639C15.2114 6.58478 14.9926 6.40442 14.807 6.19239C14.8258 5.8972 14.8961 5.60758 15.0148 5.33664C15.233 4.72089 15.4798 4.02339 15.0838 3.48114C14.6878 2.93889 13.94 2.95614 13.2838 2.97114C12.9938 3.00098 12.7008 2.9812 12.4175 2.91264C12.2665 2.66702 12.1587 2.39738 12.0988 2.11539C11.9128 1.48164 11.7005 0.765393 11.0488 0.550893C10.4203 0.348393 9.83825 0.793893 9.32375 1.18539C9.10175 1.38813 8.84451 1.54852 8.56475 1.65864C8.28207 1.54942 8.02197 1.38899 7.7975 1.18539C7.2845 0.796143 6.70475 0.346143 6.07325 0.551643C5.423 0.763143 5.21075 1.48164 5.02325 2.11539C4.96335 2.39647 4.85661 2.66547 4.7075 2.91114C4.42364 2.97951 4.13032 2.99979 3.83975 2.97114C3.18125 2.95314 2.4395 2.93364 2.03975 3.48114C1.64 4.02864 1.88975 4.72089 2.10875 5.33589C2.22908 5.60643 2.30044 5.89617 2.3195 6.19164C2.13431 6.40395 1.91568 6.58458 1.67225 6.72639C1.12325 7.10139 0.5 7.52814 0.5 8.22114C0.5 8.91414 1.12325 9.33939 1.67225 9.71589C1.91562 9.85748 2.13425 10.0379 2.3195 10.2499C2.30244 10.5453 2.23312 10.8352 2.11475 11.1064C1.89725 11.7214 1.65125 12.4189 2.0465 12.9611C2.44175 13.5034 3.18725 13.4861 3.8465 13.4711C4.13673 13.4413 4.42992 13.4611 4.7135 13.5296C4.86379 13.7755 4.97131 14.0451 5.0315 14.3269C5.2175 14.9606 5.42975 15.6769 6.0815 15.8914C6.18599 15.9249 6.29502 15.9421 6.40475 15.9424C6.93216 15.8667 7.42234 15.6269 7.80575 15.2569C8.02776 15.0542 8.285 14.8938 8.56475 14.7836C8.84743 14.8929 9.10753 15.0533 9.332 15.2569C9.84575 15.6491 10.4278 16.0969 11.057 15.8906C11.7073 15.6791 11.9195 14.9606 12.107 14.3276C12.1671 14.046 12.2746 13.7767 12.425 13.5311C12.7078 13.4623 13.0002 13.442 13.2898 13.4711C13.9483 13.4869 14.69 13.5086 15.0898 12.9611C15.4895 12.4136 15.2398 11.7214 15.0208 11.1056C14.9012 10.8354 14.8299 10.5463 14.81 10.2514C14.9953 10.0389 15.2142 9.85825 15.458 9.71664C16.007 9.34164 16.6303 8.91414 16.6303 8.22114C16.6303 7.52814 16.0048 7.10214 15.455 6.72639Z"/>
      <path class="sa-avatar-seal__check" d="M7.88118 9.89716C7.8073 9.8973 7.73413 9.88279 7.6659 9.85446C7.59767 9.82614 7.53573 9.78457 7.48368 9.73216L5.98368 8.23216C5.88432 8.12553 5.83022 7.98449 5.83279 7.83877C5.83536 7.69304 5.8944 7.554 5.99746 7.45094C6.10052 7.34788 6.23956 7.28885 6.38528 7.28628C6.53101 7.2837 6.67204 7.3378 6.77867 7.43716L7.93368 8.59216L10.5437 6.63466C10.663 6.54515 10.813 6.50671 10.9607 6.52781C11.1084 6.54891 11.2417 6.62781 11.3312 6.74716C11.4207 6.8665 11.4591 7.01652 11.438 7.16421C11.4169 7.31189 11.338 7.44515 11.2187 7.53466L8.21868 9.78466C8.12128 9.85763 8.00287 9.8971 7.88118 9.89716Z"/>
    </g>
  </symbol>
</svg>

<!-- 1. primitive-avatar: ảnh, 9 size (4xs..2xl); State Enable/Focus/Disable × Online true/false -->
<span class="sa-avatar sa-avatar--md"><img class="sa-avatar__image" src="avatar.png" alt="Nguyễn Văn A"></span>

<!-- Online=true: thêm chấm trạng thái -->
<span class="sa-avatar sa-avatar--lg">
  <img class="sa-avatar__image" src="avatar.png" alt="Nguyễn Văn A">
  <span class="sa-avatar__status"><span class="sa-avatar__sr">, đang online</span></span>
</span>

<!-- State=Focus: chỉ avatar ảnh CÓ chấm online mới có vòng focus (đúng Figma); vòng hiện khi điều hướng bằng bàn phím.
     Focus + Online=false không có vòng (chỉ giữ viền tương phản 1px). -->
<a class="sa-avatar sa-avatar--md" href="/ho-so">
  <img class="sa-avatar__image" src="avatar.png" alt="Hồ sơ Nguyễn Văn A">
  <span class="sa-avatar__status"><span class="sa-avatar__sr">, đang online</span></span>
</a>
<a class="sa-avatar sa-avatar--md" href="/ho-so">
  <img class="sa-avatar__image" src="avatar.png" alt="Hồ sơ Nguyễn Văn A">
</a>

<!-- State=Disable: aria-disabled thay cho class trạng thái; không có href thì không focus được.
     Lớp phủ trắng 50% phủ lên ảnh; Online=false không có viền tương phản, Online=true có. -->
<a class="sa-avatar sa-avatar--md" aria-disabled="true">
  <img class="sa-avatar__image" src="avatar.png" alt="Nguyễn Văn A (đã vô hiệu hóa)">
</a>
<button class="sa-avatar sa-avatar--md" type="button" disabled>
  <img class="sa-avatar__image" src="avatar.png" alt="Nguyễn Văn A (đã vô hiệu hóa)">
  <span class="sa-avatar__status"><span class="sa-avatar__sr">, đang online</span></span>
</button>

<!-- primitive-avatar-online-indicator: chấm đứng riêng, Size xs|sm|md|lg|xl|2xl, Online=True (mặc định) | False (--offline) -->
<span class="sa-avatar-indicator sa-avatar-indicator--md"><span class="sa-avatar__sr">Đang online</span></span>
<span class="sa-avatar-indicator sa-avatar-indicator--md sa-avatar-indicator--offline"><span class="sa-avatar__sr">Không online</span></span>

<!-- 2. _generic-avatar, Style=Text (chữ viết tắt), Color=Green|Gray|Gradient, size xs|sm|md|lg -->
<span class="sa-avatar sa-avatar--md sa-avatar--green">
  <span class="sa-avatar__initials" aria-hidden="true">AJ</span>
  <span class="sa-avatar__sr">An Jun</span>
</span>

<!-- Style=Generic avatar (hình người) -->
<span class="sa-avatar sa-avatar--md sa-avatar--gray">
  <span class="sa-avatar__silhouette" aria-hidden="true">
    <svg viewBox="0 0 40 40" focusable="false"><ellipse cx="20" cy="38" rx="16" ry="12"/><circle cx="20" cy="16" r="8"/></svg>
  </span>
  <span class="sa-avatar__sr">Người dùng chưa có ảnh</span>
</span>

<!-- Type=Verify: dấu xác minh -->
<span class="sa-avatar sa-avatar--md sa-avatar--gradient">
  <span class="sa-avatar__initials" aria-hidden="true">AJ</span>
  <svg class="sa-avatar__verified" aria-hidden="true" focusable="false"><use href="#sa-avatar-verified"/></svg>
  <span class="sa-avatar__sr">An Jun, đã xác minh</span>
</span>

<!-- Type=Dot: chấm online -->
<span class="sa-avatar sa-avatar--md sa-avatar--green">
  <span class="sa-avatar__initials" aria-hidden="true">AJ</span>
  <span class="sa-avatar__status"></span>
  <span class="sa-avatar__sr">An Jun, đang online</span>
</span>

<!-- 3. _avatar-group (sm | md | lg | xl): 4 avatar có viền trắng + chip "+9" -->
<div class="sa-avatar-group sa-avatar-group--md" role="group" aria-label="Thành viên chiến dịch">
  <span class="sa-avatar sa-avatar--bordered"><img class="sa-avatar__image" src="avatar.png" alt="Nguyễn Văn A"></span>
  <span class="sa-avatar sa-avatar--bordered"><img class="sa-avatar__image" src="avatar.png" alt="Trần Thị B"></span>
  <span class="sa-avatar sa-avatar--bordered"><img class="sa-avatar__image" src="avatar.png" alt="Lê Văn C"></span>
  <span class="sa-avatar sa-avatar--bordered"><img class="sa-avatar__image" src="avatar.png" alt="Phạm Thị D"></span>
  <span class="sa-avatar sa-avatar--gray sa-avatar--count">
    <span class="sa-avatar__initials" aria-hidden="true">+9</span>
    <span class="sa-avatar__sr">Và 9 người khác</span>
  </span>
</div>

<!-- Tuỳ chọn (cần sa-avatar.js): data-sa-avatar-max="4" tự gộp phần dư vào chip "+K" -->
```

### CSS

```css
/* sa-avatar.css · SmartAds Design System · Avatar · chỉ Light mode (D9)
   Nguồn Figma: file cRZ5kIi4kD6j9lh1dbh5mh, node 11667:52598 (đọc 25/11/2026).
   Tên token theo scripts/css-name.mjs (prefix sa). Giá trị sau dấu phẩy là bản chụp
   Figma, chỉ dùng khi dự án chưa nạp token SDS; không phụ thuộc CSS của docs shell. */

.sa-avatar,
.sa-avatar-group,
.sa-avatar-indicator {
  --sa-avatar-border-contrast: var(--sa-component-avatar-border-contrast, #0000001a);
  --sa-avatar-separator: var(--sa-color-base-white, #ffffff);
  --sa-avatar-status-online: var(--sa-surface-success, #229a16);
  --sa-avatar-status-offline: var(--sa-surface-primary-disable, #f7f7f8);
  --sa-avatar-focus-ring: var(--sa-border-primary, #048845);
  --sa-avatar-seal: var(--sa-component-icon-common-primary-green, #048845);
  --sa-avatar-seal-contrast: var(--sa-component-icon-common-white, #ffffff);
  --sa-avatar-font-family: var(--sa-typography-family-display, "Public Sans", system-ui, sans-serif);
}

/* ---- Khối chính ---- */
.sa-avatar {
  /* Chấm online: phần tô = 25% đường kính (xs..2xl), 30% ở 4xs..2xs; viền trắng nằm NGOÀI phần tô (1px đến sm, 2px từ md). */
  --sa-avatar-status-size: calc(var(--sa-avatar-size, 40px) * 0.25);
  --sa-avatar-status-border: 2px;
  --sa-avatar-contrast-width: 1px; /* độ dày viền tương phản; xem các quy tắc theo variant bên dưới */
  position: relative;
  isolation: isolate; /* viền/lớp phủ của avatar này không đè lên avatar kề trong nhóm */
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--sa-avatar-size, 40px);
  height: var(--sa-avatar-size, 40px);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--sa-radius-full, 999px);
  background: var(--sa-avatar-bg, transparent);
  color: var(--sa-avatar-fg, inherit);
  font: 700 var(--sa-avatar-font-size, 18px) / 1.2 var(--sa-avatar-font-family);
  text-align: center;
  text-decoration: none;
  vertical-align: middle;
  -webkit-appearance: none;
  appearance: none;
}

.sa-avatar[hidden] { display: none; }

/* Viền tương phản bên trong (component/avatar/border-contrast), mặc định 1px. Độ dày/ẩn hiện theo từng variant
   được ghi ở các quy tắc "State" và "Màu" bên dưới, đúng như Figma. */
.sa-avatar::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  box-shadow: inset 0 0 0 var(--sa-avatar-contrast-width) var(--sa-avatar-border-contrast);
  pointer-events: none;
}

/* ---- Kích thước (property Avatar của primitive-avatar; xs..lg cũng là Size của _generic-avatar) ---- */
.sa-avatar--4xs { --sa-avatar-photo-contrast: 0.5px; --sa-avatar-size: 14px; --sa-avatar-status-size: calc(var(--sa-avatar-size) * 0.3); --sa-avatar-status-border: 1px; }
.sa-avatar--3xs { --sa-avatar-photo-contrast: 0.5px; --sa-avatar-size: 16px; --sa-avatar-status-size: calc(var(--sa-avatar-size) * 0.3); --sa-avatar-status-border: 1px; }
.sa-avatar--2xs { --sa-avatar-photo-contrast: 0.5px; --sa-avatar-size: 20px; --sa-avatar-status-size: calc(var(--sa-avatar-size) * 0.3); --sa-avatar-status-border: 1px; }
.sa-avatar--xs  { --sa-avatar-photo-contrast: 0.5px; --sa-avatar-size: 24px; --sa-avatar-font-size: 12px; --sa-avatar-status-border: 1px; --sa-avatar-seal-size: 10px; --sa-avatar-seal-offset: -3px; }
.sa-avatar--sm  { --sa-avatar-photo-contrast: 0.5px; --sa-avatar-size: 32px; --sa-avatar-font-size: 16px; --sa-avatar-status-border: 1px; --sa-avatar-seal-size: 14px; --sa-avatar-seal-offset: -4px; }
.sa-avatar--md  { --sa-avatar-size: 40px; --sa-avatar-font-size: 18px; --sa-avatar-seal-size: 18px; --sa-avatar-seal-offset: -6px; }
.sa-avatar--lg  { --sa-avatar-size: 48px; --sa-avatar-font-size: 20px; --sa-avatar-seal-size: 20px; --sa-avatar-seal-offset: -6px; }
.sa-avatar--xl  { --sa-avatar-size: 56px; }
.sa-avatar--2xl { --sa-avatar-size: 64px; }

/* ---- Màu (Color của _generic-avatar) ---- */
.sa-avatar--green {
  --sa-avatar-bg: var(--sa-surface-sidebar-press, #dffcdd);
  --sa-avatar-fg: var(--sa-color-primary-500, #048845);
  --sa-avatar-figure: var(--sa-color-primary-600, #047c3f);
}
.sa-avatar--gray {
  --sa-avatar-bg: var(--sa-color-neutral-200, #f0f2f4);
  --sa-avatar-fg: var(--sa-color-neutral-900, #3c3c3c);
  --sa-avatar-figure: var(--sa-component-icon-common-primary, #9ea1a5);
}
.sa-avatar--gradient {
  /* Paint style Gradient/gradient-linear-avatar: hai điểm dừng hex, chưa có token (needs-value). */
  --sa-avatar-bg: linear-gradient(319deg, #19d676 6%, #6ebbff 100%);
  --sa-avatar-fg: var(--sa-color-base-white, #ffffff);
}
.sa-avatar--gradient::before { content: none; } /* Figma: avatar Gradient không có viền tương phản */

/* ---- Nội dung ---- */
.sa-avatar__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}

.sa-avatar__initials {
  position: relative;
  display: block;
  white-space: nowrap;
}

.sa-avatar__silhouette {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
}
.sa-avatar__silhouette svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: var(--sa-avatar-figure);
}

/* Chấm trạng thái: Online=true của primitive-avatar và Type=Dot của _generic-avatar.
   Phần tô nằm sát góc dưới phải avatar; viền trắng (stroke OUTSIDE) nhô ra ngoài avatar bằng bề dày viền. */
.sa-avatar__status {
  position: absolute;
  right: calc(-1 * var(--sa-avatar-status-border));
  bottom: calc(-1 * var(--sa-avatar-status-border));
  z-index: 2;
  box-sizing: content-box;
  width: var(--sa-avatar-status-size);
  height: var(--sa-avatar-status-size);
  border: var(--sa-avatar-status-border) solid var(--sa-avatar-separator);
  border-radius: var(--sa-radius-full, 999px);
  background: var(--sa-avatar-status-online);
}

/* Dấu xác minh: Type=Verify của _generic-avatar */
.sa-avatar__verified {
  position: absolute;
  right: var(--sa-avatar-seal-offset, -6px);
  bottom: 0;
  z-index: 2;
  display: block;
  width: var(--sa-avatar-seal-size, 18px);
  height: var(--sa-avatar-seal-size, 18px);
  overflow: visible;
  color: var(--sa-avatar-seal);
}
/* Hai path trong <symbol>: viền trắng 1px không co giãn theo size, dấu tích trắng */
.sa-avatar-seal__body {
  fill: currentColor;
  stroke: var(--sa-avatar-seal-contrast);
  stroke-width: 1px;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
.sa-avatar-seal__check { fill: var(--sa-avatar-seal-contrast); }

/* Văn bản dành cho trình đọc màn hình */
.sa-avatar__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* ---- State ---- */
a.sa-avatar[href],
button.sa-avatar:not(:disabled) { cursor: pointer; }

/* State=Focus (chỉ avatar ảnh có chấm online, đúng như Figma): vòng ngoài Focus/ring-primary-xs = drop shadow
   0 0 0 1px #048845 và viền tương phản bị ẩn. Focus + Online=false KHÔNG có vòng và vẫn giữ viền tương phản 1px.
   outline trong suốt chỉ để ẩn outline mặc định của trình duyệt (vẫn hiện trong forced-colors). */
.sa-avatar:focus-visible { outline: 1px solid transparent; }
.sa-avatar:focus-visible:has(> .sa-avatar__image):has(> .sa-avatar__status) {
  box-shadow: 0 0 0 1px var(--sa-avatar-focus-ring);
}
.sa-avatar:focus-visible:has(> .sa-avatar__image):has(> .sa-avatar__status)::before { content: none; }

/* State=Enable, Online=false (ảnh): viền tương phản 0.5px ở 4xs..sm, 1px ở md..2xl. Các variant còn lại giữ 1px. */
.sa-avatar:has(> .sa-avatar__image):not(:has(> .sa-avatar__status)):not(:focus-visible):not([aria-disabled="true"]):not(:disabled) {
  --sa-avatar-contrast-width: var(--sa-avatar-photo-contrast, 1px);
}

/* State=Disable: lớp phủ trắng 50% đặt trên ảnh (fill của ellipse); viền tương phản (nếu có) và chấm online không bị phủ.
   Disable + Online=false KHÔNG có viền tương phản; Disable + Online=true có viền 1px. */
.sa-avatar[aria-disabled="true"],
.sa-avatar:disabled { cursor: not-allowed; }
.sa-avatar[aria-disabled="true"]:has(> .sa-avatar__image)::after,
.sa-avatar:disabled:has(> .sa-avatar__image)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  background: color-mix(in srgb, var(--sa-avatar-separator) 50%, transparent);
  pointer-events: none;
}
.sa-avatar[aria-disabled="true"]:has(> .sa-avatar__image):not(:has(> .sa-avatar__status))::before,
.sa-avatar:disabled:has(> .sa-avatar__image):not(:has(> .sa-avatar__status))::before { content: none; }

/* ---- Chấm online dùng độc lập (primitive-avatar-online-indicator) ----
   Kích thước node = phần tô (6 / 8 / 10 / 12 / 14 / 16px); viền trắng là stroke OUTSIDE nên vẽ bằng box-shadow
   để kích thước bố cục giữ đúng số đo Figma (md: node 10px, xuất ảnh 14px). */
.sa-avatar-indicator {
  --sa-avatar-indicator-size: 10px;
  --sa-avatar-indicator-ring: 2px;
  position: relative;
  display: inline-block;
  flex: none;
  box-sizing: border-box;
  width: var(--sa-avatar-indicator-size);
  height: var(--sa-avatar-indicator-size);
  border-radius: var(--sa-radius-full, 999px);
  background: var(--sa-avatar-status-online);
  box-shadow: 0 0 0 var(--sa-avatar-indicator-ring) var(--sa-avatar-separator);
  vertical-align: middle;
}
.sa-avatar-indicator--xs  { --sa-avatar-indicator-size: 6px;  --sa-avatar-indicator-ring: 1px; }
.sa-avatar-indicator--sm  { --sa-avatar-indicator-size: 8px;  --sa-avatar-indicator-ring: 1px; }
.sa-avatar-indicator--md  { --sa-avatar-indicator-size: 10px; --sa-avatar-indicator-ring: 2px; }
.sa-avatar-indicator--lg  { --sa-avatar-indicator-size: 12px; --sa-avatar-indicator-ring: 2px; }
.sa-avatar-indicator--xl  { --sa-avatar-indicator-size: 14px; --sa-avatar-indicator-ring: 2px; }
.sa-avatar-indicator--2xl { --sa-avatar-indicator-size: 16px; --sa-avatar-indicator-ring: 2px; }
.sa-avatar-indicator--offline { background: var(--sa-avatar-status-offline); }

/* ---- Avatar group (_avatar-group) ---- */
.sa-avatar-group {
  --sa-avatar-group-overlap: 4px;
  --sa-avatar-group-ring: 1px;
  display: inline-flex;
  align-items: center;
}
.sa-avatar-group--sm { --sa-avatar-size: 24px; --sa-avatar-font-size: 12px; --sa-avatar-photo-contrast: 0.5px; --sa-avatar-group-overlap: 4px;  --sa-avatar-group-ring: 1px; }
.sa-avatar-group--md { --sa-avatar-size: 32px; --sa-avatar-font-size: 16px; --sa-avatar-photo-contrast: 0.5px; --sa-avatar-group-overlap: 6px;  --sa-avatar-group-ring: 1.5px; }
.sa-avatar-group--lg { --sa-avatar-size: 40px; --sa-avatar-font-size: 18px; --sa-avatar-group-overlap: 12px; --sa-avatar-group-ring: 1.7px; }
.sa-avatar-group--xl { --sa-avatar-size: 48px; --sa-avatar-font-size: 20px; --sa-avatar-group-overlap: 16px; --sa-avatar-group-ring: 2px; }

.sa-avatar-group > .sa-avatar + .sa-avatar { margin-inline-start: calc(-1 * var(--sa-avatar-group-overlap)); }
/* Viền trắng ngăn cách nằm NGOÀI avatar (1 / 1.5 / 1.7 / 2px): ảnh giữ nguyên 24 / 32 / 40 / 48px */
.sa-avatar--bordered { box-shadow: 0 0 0 var(--sa-avatar-group-ring, 1px) var(--sa-avatar-separator); }
```

### JavaScript

```js
/* sa-avatar.js · TUỲ CHỌN · JavaScript thuần (DOM API, không phụ thuộc framework)
   Avatar tĩnh và mọi state (Enable/Focus/Disable) chạy bằng CSS; không cần file này.
   Hành vi dưới đây là đề xuất của tài liệu, KHÔNG có trong thiết kế Figma:
   1) ảnh lỗi -> thay bằng chữ viết tắt (data-initials) hoặc hình người (Generic avatar);
   2) nhóm avatar có data-sa-avatar-max="N" -> chỉ hiện N avatar đầu, phần còn lại gộp vào "+K". */
(function (global) {
  'use strict';

  var SILHOUETTE =
    '<span class="sa-avatar__silhouette" aria-hidden="true">' +
    '<svg viewBox="0 0 40 40" focusable="false"><ellipse cx="20" cy="38" rx="16" ry="12"/><circle cx="20" cy="16" r="8"/></svg>' +
    '</span>';

  function useFallback(img) {
    var avatar = img.closest('.sa-avatar');
    if (!avatar || avatar.getAttribute('data-sa-avatar-fallback') === 'true') return;
    avatar.setAttribute('data-sa-avatar-fallback', 'true');
    if (!/\bsa-avatar--(green|gray|gradient)\b/.test(avatar.className)) avatar.classList.add('sa-avatar--gray');

    var initials = avatar.getAttribute('data-initials');
    var name = img.getAttribute('alt') || '';
    var fallback;
    if (initials) {
      fallback = document.createElement('span');
      fallback.className = 'sa-avatar__initials';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = initials;
    } else {
      var holder = document.createElement('span');
      holder.innerHTML = SILHOUETTE;
      fallback = holder.firstChild;
    }
    img.replaceWith(fallback);
    if (name) {
      var sr = document.createElement('span');
      sr.className = 'sa-avatar__sr';
      sr.textContent = name;
      avatar.insertBefore(sr, fallback.nextSibling);
    }
  }

  function scanImages(root) {
    var images = root.querySelectorAll('.sa-avatar__image');
    for (var i = 0; i < images.length; i++) {
      if (images[i].complete && images[i].naturalWidth === 0) useFallback(images[i]);
    }
  }

  function layoutGroup(group) {
    var max = parseInt(group.getAttribute('data-sa-avatar-max'), 10);
    if (!(max > 0)) return;
    var items = group.querySelectorAll(':scope > .sa-avatar--bordered');
    var hidden = Math.max(0, items.length - max);
    for (var i = 0; i < items.length; i++) items[i].hidden = i >= max;

    var chip = group.querySelector(':scope > .sa-avatar--count');
    if (!chip) {
      chip = document.createElement('span');
      chip.className = 'sa-avatar sa-avatar--gray sa-avatar--count';
      chip.innerHTML = '<span class="sa-avatar__initials" aria-hidden="true"></span><span class="sa-avatar__sr"></span>';
      group.appendChild(chip);
    }
    var template = group.getAttribute('data-sa-avatar-more-label') || 'Và {n} người khác';
    chip.hidden = hidden === 0;
    chip.querySelector('.sa-avatar__initials').textContent = '+' + hidden;
    chip.querySelector('.sa-avatar__sr').textContent = template.replace('{n}', hidden);
  }

  function init(root) {
    root = root || document;
    scanImages(root);
    var groups = root.querySelectorAll('.sa-avatar-group[data-sa-avatar-max]');
    for (var i = 0; i < groups.length; i++) layoutGroup(groups[i]);
  }

  // Một listener duy nhất ở pha capture (sự kiện error của <img> không nổi bọt); an toàn khi nạp nhiều lần.
  if (!global.SaAvatar) {
    document.addEventListener('error', function (event) {
      var target = event.target;
      if (target && target.nodeType === 1 && target.matches('.sa-avatar__image')) useFallback(target);
    }, true);
    global.SaAvatar = { init: init };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(document); });
    else init(document);
  }
})(window);
```

### Bảng class và state

| Class / thuộc tính | Ánh xạ Figma |
| --- | --- |
| `sa-avatar` | Khối avatar (hình tròn, viền tương phản). Có thể là `span`, `a[href]` hoặc `button`. |
| `sa-avatar--4xs` … `sa-avatar--2xl` | `Avatar` của `primitive-avatar` (9 kích thước). Không đặt class kích thước thì mặc định 40px (md). |
| `sa-avatar--xs/sm/md/lg` | `Size` của `_generic-avatar` (cũng đặt cỡ chữ và dấu xác minh). |
| `sa-avatar--green`, `--gray`, `--gradient` | `Color` của `_generic-avatar`. |
| `sa-avatar__image` | Ảnh (`primitive-avatar`). |
| `sa-avatar__initials` | Chữ viết tắt (`Style=Text`). |
| `sa-avatar__silhouette` | Hình người (`Style=Generic avatar`). |
| `sa-avatar__status` | Chấm online nằm trong avatar: `Online=true` của `primitive-avatar` và `Type=Dot` của `_generic-avatar`. |
| `sa-avatar-indicator`, `--xs/sm/md/lg/xl/2xl`, `--offline` | Chấm online **đứng riêng**: set `primitive-avatar-online-indicator` (`Size`, `Online=True/False`). |
| `sa-avatar__verified` | `Type=Verify`. |
| `sa-avatar__sr` | Văn bản chỉ dành cho trình đọc màn hình. |
| `:focus-visible` (kèm `sa-avatar__status` trong avatar ảnh) | `State=Focus, Online=true`; `Online=false` không có vòng. |
| `[aria-disabled="true"]`, `:disabled` (avatar ảnh) | `State=Disable`. |
| `sa-avatar-group`, `--sm/md/lg/xl` | `_avatar-group`. |
| `sa-avatar--bordered` | Avatar ảnh có viền trắng trong nhóm. |
| `sa-avatar--count` | Chip "+N" (nhóm). |
| `data-initials`, `data-sa-avatar-max`, `data-sa-avatar-more-label` | Chỉ dùng cho JavaScript tuỳ chọn (xem bên dưới). |

Biến CSS cục bộ (đổi được ở phần tử cha): `--sa-avatar-size`, `--sa-avatar-font-size`, `--sa-avatar-bg`, `--sa-avatar-fg`, `--sa-avatar-figure`, `--sa-avatar-contrast-width`, `--sa-avatar-photo-contrast`, `--sa-avatar-status-size`, `--sa-avatar-status-border`, `--sa-avatar-indicator-size`, `--sa-avatar-indicator-ring`, `--sa-avatar-seal-size`, `--sa-avatar-seal-offset`, `--sa-avatar-group-overlap`, `--sa-avatar-group-ring`. Đây là biến của component, **không phải token Figma**; `check-tokens.mjs` báo chúng là `UNKNOWN-VAR`.

### JavaScript tuỳ chọn

Avatar tĩnh và mọi state chạy hoàn toàn bằng CSS, **không cần JavaScript**. File `sa-avatar.js` chỉ thêm hai **cơ chế tự động ngoài Figma** (đề xuất của tài liệu, cần duyệt). Bản thân avatar chữ viết tắt (`_generic-avatar` `Style=Text`), avatar hình người (`Style=Generic avatar`) và chip "+9" đều CÓ trong Figma; Figma không có cách tự chuyển sang chúng khi ảnh lỗi, cũng không có cách tự gộp "+K":

1. Ảnh lỗi tải: thay bằng chữ viết tắt (nếu có `data-initials`; chỉ dùng cho kích thước xs đến lg vì Figma chỉ định nghĩa cỡ chữ cho các kích thước này) hoặc hình người, giữ nguyên `alt` làm văn bản cho trình đọc màn hình.
2. Nhóm có `data-sa-avatar-max="N"`: chỉ hiện N avatar đầu, tính phần còn lại thành chip `+K`, ẩn chip khi không còn phần dư.

Dùng DOM API và **một** listener ở pha capture, an toàn khi nạp file nhiều lần (đã kiểm tra) và với nhiều instance. Gọi `SaAvatar.init(rootElement)` sau khi chèn avatar động. Không cần dọn listener vì listener gắn vào `document` một lần.

## Accessibility

- **Tên truy cập:** avatar ảnh dùng `alt` là tên người; khi tên đã hiển thị ngay cạnh, dùng `alt=""` để tránh đọc lặp. Avatar chữ/hình người không có ảnh nên đặt tên vào `sa-avatar__sr`; phần chữ viết tắt và hình người đặt `aria-hidden="true"`.
- **Trạng thái không chỉ bằng màu:** chấm online và dấu xác minh có văn bản `sa-avatar__sr` đi kèm ("đang online", "đã xác minh"). Chấm và huy hiệu bản thân là trang trí.
- **Focus:** chỉ avatar tương tác (`a[href]`, `button`) mới nhận focus. Theo Figma, vòng focus 1px `#048845` **chỉ có ở avatar ảnh có chấm online**; avatar ảnh không có chấm khi focus không có vòng nhìn thấy được (thiết kế của Figma, đã đưa vào phản hồi Designer vì người dùng bàn phím không thấy vị trí focus). Code kèm `outline` trong suốt để vẫn hiện trong forced-colors. Nếu vòng 1px khó thấy trên nền tối hoặc ảnh xanh, đây cũng là vấn đề của thiết kế (xem phần phản hồi).
- **Disabled:** dùng `<button disabled>` hoặc `<a aria-disabled="true">` không có `href` (không focus được; đã kiểm tra). Lớp phủ trắng chỉ là trực quan, nên phải kèm thuộc tính thật.
- **Nhóm:** `role="group"` với `aria-label`, mỗi ảnh có `alt`; chip "+N" có văn bản "Và N người khác" cho trình đọc màn hình.
- **Tương phản:** chữ Green `#048845` trên `#dffcdd`, Gray `#3c3c3c` trên `#f0f2f4` và trắng trên gradient là giá trị Figma; **chưa tính tỷ lệ tương phản** `[UNVERIFIED]`. Tên token chữ `text/primary-green`, `text/primary-white` thuộc nhóm E (đặt theo giá trị) nên chưa qua gate.

## Bảng component ↔ token

Quy ước: "Token Figma" giữ nguyên tên gốc trong Figma (đọc bằng `get_variable_defs`, ID lấy từ `variable-figma-export/`). Cột "CSS dùng trong code" là token **qua gate** (A/B) có cùng giá trị Light. Mode Light của collection `Alias` có tên "Accessible (Light Mode)" trong snapshot. Tên CSS theo `scripts/css-name.mjs`.

| Vai trò | Token Figma (ID) | Tên CSS của token | Giá trị Light | Gate | CSS dùng trong code |
| --- | --- | --- | --- | :---: | --- |
| Viền tương phản | `component/avatar/border-contrast` (`VariableID:6195:172964`) | `--sa-component-avatar-border-contrast` | `#0000001a` | B | `--sa-component-avatar-border-contrast` |
| Chấm online | `surface/success` (`VariableID:50:107`) | `--sa-surface-success` | `#229a16` | B | `--sa-surface-success` |
| Chấm offline | `surface/primary-disable` (`VariableID:50:116`) | `--sa-surface-primary-disable` | `#f7f7f8` | B | `--sa-surface-primary-disable` |
| Viền chấm, viền nhóm | `border/white` (`VariableID:403:5528`) | `--sa-border-white` | `#ffffff` | **E** (đặt theo giá trị) | `--sa-color-base-white` (A, `VariableID:5:181`) |
| Nền Green | `surface/sidebar-press` (`VariableID:1101:5799`) | `--sa-surface-sidebar-press` | `#dffcdd` | B | `--sa-surface-sidebar-press` |
| Hình người Green | `color/primary/600` (`VariableID:6:29`), gắn thẳng primitive | `--sa-color-primary-600` | `#047c3f` | B | `--sa-color-primary-600` |
| Chữ Green | `text/primary-green` (`VariableID:150:706`) | `--sa-text-primary-green` | `#048845` | **E** (đặt theo giá trị) | `--sa-color-primary-500` (A, `VariableID:6:28`) |
| Nền Gray | `surface/gray` (`VariableID:159:361`) | `--sa-surface-gray` | `#f0f2f4` | **E** (đặt theo giá trị) | `--sa-color-neutral-200` (B, `VariableID:12:317`) |
| Hình người Gray | `component/icon/common/primary` (`VariableID:205:4228`) | `--sa-component-icon-common-primary` | `#9ea1a5` | B | `--sa-component-icon-common-primary` |
| Chữ Gray, chip "+N" | `text/secondary-black-weak` (`VariableID:6047:6816`; trước đây `text/secondary-black (700)`) | `--sa-text-secondary-black-weak` (hết trùng tên CSS với `text/secondary-black (main)`, xem chú thích) | `#3c3c3c` (alias `color/neutral/900`) | **E** (tên: còn `secondary`/`black`, đặt theo giá trị) | `--sa-color-neutral-900` (B, `VariableID:12:158`) |
| Chữ Gradient | `text/primary-white` (`VariableID:12:853`) | `--sa-text-primary-white` | `#ffffff` | **E** (đặt theo giá trị) | `--sa-color-base-white` |
| Huy hiệu xác minh | `component/icon/common/primary-green` (`VariableID:150:707`) | `--sa-component-icon-common-primary-green` | `#048845` | B | `--sa-component-icon-common-primary-green` |
| Dấu tích và viền huy hiệu | không gắn variable (trắng cố định trong `icon-verified`) | — | `#ffffff` | — | `--sa-component-icon-common-white` (B, giá trị trùng) |
| Nền Gradient | paint style `Gradient/gradient-linear-avatar` (`S:03d7b00c…`) | không có (paint style) | `#19d676` → `#6ebbff` | — | `needs-value`: hex cố định trong CSS |
| Vòng focus | effect style `Focus/ring-primary-xs`: DROP_SHADOW 0 0 0 1px `#048845` | không có (effect style) | `#048845` | — | `--sa-border-primary` (A, `VariableID:150:705`, cùng giá trị) |
| Font chữ viết tắt | `typography/family/display` (`VariableID:939:385`) | `--sa-typography-family-display` | `Public Sans` | A | `--sa-typography-family-display` |
| Cỡ chữ 12 / 16 / 18 / 20 | `typography/size/fs-lg` · `fs-xs` · `fs-xxl` · `fs-base 1` (`VariableID:939:395/397/398/399`) | `--sa-typography-size-fs-lg` … | 12 · 16 · 18 · 20 | **E** (thang không đơn điệu) | giá trị px theo text style `Brand/Body-*/Bold` (D4: thang cỡ chữ dùng số px) |
| Bo tròn chấm | `radius/40 (40px)` (variable local theo Figma live; **thiếu trong snapshot** `variable-figma-export/`) | `--sa-radius-40` (suy theo `css-name.mjs`, chưa có trong `tokens.json`) | 40 | — | `--sa-radius-full` (B, `VariableID:4765:36697`, `999`) cho cả avatar và chấm: cùng hình tròn |

**Chú thích bảng token:**

- **Đổi tên token (người dùng đổi trong Figma, báo 25/11/2026):** `text/secondary-black (700)` → `text/secondary-black-weak` (`VariableID:6047:6816`, `#3c3c3c`, alias `color/neutral/900`). Tên CSS mới theo `css-name.mjs` là `--sa-text-secondary-black-weak`, nên **không còn trùng** `--sa-text-secondary-black` của `text/secondary-black (main)` (`VariableID:6036:129441`, `#1f1f1f`, alias `color/neutral/950`; vẫn `needs-decision`). CSS của bài vẫn dùng `--sa-color-neutral-900` (không đổi code). Đã kiểm ngày 25/11/2026: Figma live (get_variable_defs trên node `6195:173182` và script chỉ-đọc) trả tên `text/secondary-black-weak` cho `VariableID:6047:6816`; snapshot `variable-figma-export/variables.alias.json` đã có tên mới ở trường `name` và `tokens/generated/tokens.json` đã sinh lại với `--sa-text-secondary-black-weak` (gate E, lý do `value-named`). Theo `FIGMA-CHANGELOG.md`, snapshot mới chỉ sửa trường `name`, chưa đồng bộ lại toàn bộ bằng dump từ Figma.
- **Token Base dùng trực tiếp (tạm):** CSS đang dùng 5 token Base: `--sa-color-base-white`, `--sa-color-primary-500`, `--sa-color-primary-600`, `--sa-color-neutral-200`, `--sa-color-neutral-900`. Quy tắc tầng của `ds-conventions` yêu cầu Component → Semantic → Base, không dùng Base trực tiếp trong giao diện. Đây là **quyết định tạm** vì Figma đang gắn token gate E hoặc primitive (xem bên dưới); sẽ thay bằng token component avatar khi `tokens-handler` có token được duyệt.

**Token cần xin `tokens-handler` (đề xuất, chưa được duyệt):**

1. Gate E nhưng đang gắn thẳng trong avatar: `border/white`, `surface/gray`, `text/primary-green`, `text/secondary-black-weak`, `text/primary-white`, và các `typography/size/fs-*`. Code đang dùng token/primitive qua gate cùng giá trị; nếu tên Figma được chuẩn hóa thì cập nhật ánh xạ.
2. Hình người Green gắn thẳng primitive `color/primary/600` (bỏ qua tầng Semantic/Component). Cần token component riêng cho hình người, nền, chữ của avatar.
3. Gradient avatar là paint style hex cố định `#19d676` và `#6ebbff`, chưa có token màu: `needs-value`.
4. `radius/40 (40px)` bị gắn trong chấm online. Verifier độc lập đọc Figma live ghi đây là variable **local** `VariableID:12:182`, collection "Primitives ", FLOAT 40, `remote:false`; tôi xác nhận `get_variable_defs` trả giá trị 40, snapshot local không có ID này và `usage.json` ghi `stale:radius/40 (40px)` 236 lần (tôi không đọc ID/collection trực tiếp). Tên CSS theo `css-name.mjs` sẽ là `--sa-radius-40`. Chờ `tokens-handler` đồng bộ snapshot; code vẫn dùng `--sa-radius-full`.
5. Effect style `Focus/ring-primary-xs` không có tên CSS tương ứng; bài dựng lại bằng `box-shadow` và `--sa-border-primary`.

## Kiểm tra

Kiểm tra lại ngày 25/11/2026, ngoài docs shell: nạp `sa-avatar.css`, `sa-avatar.js` và `example.html` (chép từ ba tab trên) vào trang HTML riêng, phục vụ bằng static server cục bộ, mở trong Chromium của Browser pane (DPR 1.25). Số đo viền thập phân đọc từ giá trị computed (không bị làm tròn theo điểm ảnh thiết bị); số đo bố cục lặp lại với `zoom: 0.8` (tương đương DPR 1).

- **`primitive-avatar` (54 variant: 9 cỡ × Enable/Focus/Disable × Online true/false):** viền tương phản, vòng focus, lớp phủ Disable và chấm online khớp bảng đọc từ Figma. Focus kiểm bằng phím Tab thật (18 variant: `Online=false` viền 1px không vòng; `Online=true` không viền và có vòng `rgb(4, 136, 69) 0 0 0 1px`); Enable và Disable kiểm bằng computed style (36 variant). 0 sai lệch.
- **Chấm online:** phần tô 4.2 / 4.8 / 6 / 6 / 8 / 10 / 12 / 14 / 16px, viền ngoài 1px (đến sm) hoặc 2px (từ md), `right/bottom` bằng âm bề dày viền, `content-box`; nhô ra 1px hoặc 2px; md: phần tô 10px, vòng ngoài 14px, khớp ảnh xuất Figma 42 × 42.
- **`primitive-avatar-online-indicator` đứng riêng (12 variant):** kích thước 6 / 8 / 10 / 12 / 14 / 16px, vòng trắng ngoài 1 / 1 / 2 / 2 / 2 / 2px, nền `rgb(34, 154, 22)` (True) và `rgb(247, 247, 248)` (False). 0 sai lệch.
- **`_generic-avatar` (60 variant):** kích thước 24 / 32 / 40 / 48, viền 1px ở Green và Gray và ẩn ở Gradient, cỡ chữ 12 / 16 / 18 / 20 Bold, màu chữ và nền, dấu xác minh 10 / 14 / 18 / 20px nhô 3 / 4 / 6 / 6px, chấm 6 / 8 / 10 / 12px; 0 sai lệch.
- **`_avatar-group` (4 cỡ):** ảnh 24 / 32 / 40 / 48px, tổng 104 × 24, 136 × 32, 152 × 40, 176 × 48, bước 20 / 26 / 28 / 32px, viền trắng ngoài 1 / 1.5 / 1.7 / 2px bằng `box-shadow`, viền tương phản ảnh 0.5 / 0.5 / 1 / 1px, chip 1px không viền trắng. Viền tương phản của avatar trước không đè lên avatar sau (`isolation: isolate`).
- **`SDS-workspace/_tools/check-tokens.mjs`** chạy trên code tách từ bài: kỳ vọng 0 `HARDCODED`, 0 `DEPRECATED`; còn hai hex gradient `needs-value` và các biến cục bộ `--sa-avatar-*` báo `UNKNOWN-VAR`.
- **JavaScript** (không đổi): ảnh lỗi chuyển thành chữ viết tắt hoặc hình người; `data-sa-avatar-max` gộp phần dư vào chip `+K`; nạp file nhiều lần không nhân đôi phần tử.
- **Viewer trên website:** `/components/avatar/` có viewer Avatar · Preview / Code (`website/src/components/AvatarReference.js`, `website/src/components/AvatarPreview.js`), đọc lại ba khối html/css/js của bài, 4 bộ component, chỉ Light. Viewer đã được website-builder chuyển theo code mới (bộ Online indicator dùng chấm đứng riêng `sa-avatar-indicator`) và nạp ảnh mẫu thật của file Figma (400 × 400, `website/public/figma/avatar/avatar.png`, xuất 25/11/2026). Kết quả **do agent khác báo, tôi không chạy lại**: build website pass; spec Avatar 11/11 pass; e2e 46 pass, 1 lỗi có sẵn ngoài Avatar (`introduction.spec.js:300`, Radio Button). Giới hạn của viewer: JavaScript tuỳ chọn (fallback ảnh lỗi, chip `+K`) **không chạy** vì iframe chặn script.
- **Chưa kiểm tra `[UNVERIFIED]`:** Firefox và Safari (CSS dùng `:has()` và `color-mix()`, cần Chrome 111 / Safari 16.2 / Firefox 121 trở lên), độ rộng trang 1920 / 1280 / 960px, tỷ lệ tương phản chữ, màn hình DPR 1 thật. `node tests/run-tests.mjs`: không áp dụng (không sửa script hay token).

## Component liên quan trong Figma (ngoài 4 set của bài)

Danh sách ranh giới để tra cứu; bài này không mô tả chúng và không có code cho chúng. Node id đọc lại từ Figma ngày 25/11/2026 (chỉ đọc).

- **Avatar của bot, `primitive-avatar-chatbot`** (`13011:577717`, page "↳ ❖ AI Chatbot (Process)" `2666:8609`): 8 variant với property Dina (false/true), Admin (false/true), Size (md/lg), Style (Flat/Gradient/Gradient Rotation).
- **Skeleton cho avatar:** instance tên `avatar-skeleton` (`15788:15454`, 32 × 32) trong `_search-input-item` State=Skeleton (`15785:381266`; instance này lấy từ `primitive-skeleton` variant Type=Skeleton body text, Size=xl, Shape=Line và được đổi kích thước); variant tròn của `primitive-skeleton` (`10094:48411`, page "↳ ❖ Skeleton (Process)" `10092:48223`): Ellipse 1 đến 4 (`10094:51563` xl 100, `10094:51562` lg 80, `10094:51561` md 60, `10094:51560` sm 40).
- **`Primitive / userInfo`** (`2636:4239`, page Dropdown `792:4862`): có instance `primitive-avatar` `Avatar=sm, State=Enable, Online=true`.
- **`_name-account-header`** (`15462:122064` Default, `15462:122063` Hover, `15462:124741` Only Avatar=true; page "↳ ❖ Header - Main Navigation Bar" `2219:2859`): có State Hover và property Only Avatar; chứa `_dropdown-trigger` Type=Profile, trong đó có instance `primitive-avatar` Avatar=sm, State=Enable, Online=false (cả Default và Only Avatar=true).
- **`primitive-table-body-cell`** (page Table `818:2383`): Content=Avatar Group (`6195:172910`) và Count Avatar Group (`6198:174930`, kèm text "15 users"; Hover `6198:174932`) đều dùng instance `_avatar-group` Size=sm.
- **Các Type=Avatar:** `primitive_dropdown-list-item` (`11433:183804`, chứa `primitive-avatar` `Avatar=3xs`), `_input-dropdown` (`6143:2333`, chứa `primitive-avatar` `Avatar=xs`), `_search-input-item` Type=Avatar Leading (`5421:93461`, chứa `_generic-avatar` Style=Text, Color=Green, Size=sm, chữ "AJ", qua `_content-label`; không phải `primitive-avatar`).
- **Avatar chữ viết tắt đang dùng trong màn hình:** theo báo cáo của ui-qa-auditor, `_generic-avatar` `Style=Text` Green xs ở Dropdown (43 lần) và Header (21 lần), Gray xs ở Table (4 lần); tôi chưa đếm lại.

`[UNVERIFIED]`: mới quét khoảng 20/130 page nên có thể còn nơi dùng khác; set Avatar riêng của thư viện "SmartAds - Design System 2" (`3826:122701`) không đọc được từ file này; chưa rõ `primitive-avatar-chatbot` Style=Gradient có dùng paint style `Gradient/gradient-linear-avatar` hay không; việc `primitive-avatar-chatbot` được dùng ở AI Chatbot, Dropdown, Screen Layout là báo cáo của ui-qa-auditor, chưa xác nhận.

## Giới hạn và phần chưa xác minh

**Phản hồi cho Designer (lỗi hoặc thiếu trong Figma, không phải quy tắc). Mục có nhãn "xác nhận" đã đọc lại từ Figma live (ngày 20/11/2026; mục 3, 6, 10 đọc lại ngày 25/11/2026, chỉ đọc):**

1. *(xác nhận)* `State=Focus, Online=false` (9 variant, ví dụ `519:3490`) **không có vòng focus**, chỉ `Online=true` có `Focus/ring-primary-xs`. Code theo đúng Figma, nên với avatar ảnh không có chấm online, người dùng bàn phím không thấy vị trí focus (vấn đề a11y của chính thiết kế). Đề xuất: bổ sung vòng focus cho `Online=false`.
2. *(xác nhận)* Bốn variant `Style=Generic avatar, Color=Gradient, Type=Default` hiển thị chữ "AJ", trong khi `Style=Text, Color=Gradient, Type=Default` không tồn tại; có vẻ `Style` bị đặt nhầm.
3. *(xác nhận, đọc cây layer ngày 25/11/2026)* Viền tương phản `component/avatar/border-contrast` không nhất quán giữa các variant: Enable `Online=false` dày 0.5px ở 4xs đến sm nhưng Enable `Online=true` dày 1px ở cùng kích thước; Focus `Online=true` có stroke nhưng bị ẩn; Disable `Online=false` không có stroke còn Disable `Online=true` có; avatar Gradient có stroke bị ẩn. Code đã theo đúng từng variant (xem bảng "Viền tương phản theo variant"). Đề xuất: thống nhất độ dày và quy tắc hiện/ẩn.
4. *(xác nhận)* Viền trắng của nhóm **1.5px** (md) và **1.7px** (lg), giá trị thập phân lẻ; nên xác nhận có chủ đích hay là 1.5/2.
5. *(xác nhận)* Chấm online ở 3xs/4xs state Disable lệch 0.2px khỏi góc, không đồng nhất với các state khác.
6. *(đã xác nhận từ Figma, ngày đọc 25/11/2026)* Tên instance chấm online lẫn nhau: `primitive-avatar-online-indicator` (4xs) và `_Avatar online indicator` (3xs, 2xs, xs, md). Chấm 4xs, 3xs và 2xs đều là instance của variant `Size=xs, Online=True` (6 × 6px): 4xs scale 0.7 (4.2px), 3xs scale 0.8 (4.8px), 2xs giữ 6px (scale 1); viền stroke vẫn 1px. Các cỡ còn lại dùng đúng variant `Size` tương ứng (ví dụ md dùng `Size=md`, 10px). Đề xuất Designer dùng variant chỉ báo riêng cho 4xs đến 2xs thay vì scale `Size=xs`, và thống nhất tên instance.
7. *(xác nhận)* Trong chip "+9" của nhóm, text box luôn 40 × 40px ở mọi kích thước nhóm (rộng hơn cả avatar 24px), chỉ được căn giữa nên không lệch hình nhưng sai khung.
8. *(xác nhận)* Nhãn tiêu đề `_avatar_group` (gạch dưới) khác tên set `_avatar-group` (gạch nối).
9. *(xác nhận)* Token gate E gắn trực tiếp vào avatar (`border/white`, `surface/gray`, `text/primary-green`, `text/secondary-black-weak`, `text/primary-white`) và hình người Green gắn thẳng primitive `color/primary/600`.
10. *(đã xác nhận từ Figma, ngày đọc 25/11/2026)* Vector huy hiệu trong `icon-verified` (kiểm ở `6197:174047`) gắn variable **remote** `VariableID:9cc60f902feddd6d3a7b156ac0ca62b2f0197288/15669:265` (`component/icon/common/primary-green`, `remote: true`), khác variable **local** cùng tên `VariableID:150:707` (`remote: false`). Đề xuất Designer gắn lại vào variable local để token đi theo thư viện SDS.
11. Vòng focus chỉ rộng 1px (`Focus/ring-primary-xs`); `Focus/ring-primary-lg` đã có trong thư viện nhưng avatar không dùng.
12. Chữ viết tắt "AJ" trong Figma không có quy tắc rút gọn tên (ví dụ tên có dấu hoặc nhiều từ).

**Chưa xác minh / không tìm thấy:**

- `[NOT FOUND]` Pressed, trạng thái lỗi/ảnh lỗi, quy tắc viết tắt tên, tối đa số avatar trong nhóm (Figma chỉ có 4 ảnh + "+9"). 4 set avatar không có Hover (Hover có ở component cha, xem mục "Component liên quan trong Figma") và không có State Loading (có skeleton ở component khác).
- Variant mặc định của từng set trong Figma, chỉ là mặc định của set chứ không phải quy tắc thiết kế: `primitive-avatar` = `Avatar=4xs, State=Enable, Online=false`; `_generic-avatar` = `Style=Generic avatar, Color=Gray, Size=lg, Type=Default`; `primitive-avatar-online-indicator` = `Size=xs, Online=False`; `_avatar-group` = `Size=sm`. Cỡ mặc định md (40px) trong CSS của bài là lựa chọn của code, không lấy từ Figma.
- Mô tả "Profile avatar" chỉ có ở 36/60 variant của `_generic-avatar` (32 variant `Style=Text` và 4 variant `Style=Generic avatar, Color=Gradient, Type=Default`, tức 4 variant bị đặt nhầm `Style`); 24 variant hình người thật không có mô tả. `primitive-avatar`, `primitive-avatar-online-indicator` và `_avatar-group` không có mô tả.
- `[NOT FOUND]` Variant `Generic avatar` cho kích thước xl và 2xl; `_generic-avatar` chỉ có xs đến lg.
- `[UNVERIFIED]` Chấm `Online=False` có được dùng ở đâu không. (Cơ chế Disable đã xác minh: lớp phủ trắng 50% trên ảnh, xem mục State.)
- `[UNVERIFIED]` Tỷ lệ tương phản chữ, vòng focus trên nền khác trắng.
- `[UNVERIFIED]` Chưa có quy tắc về tỷ lệ cắt hoặc ảnh thay thế cho ảnh người dùng thật (ảnh mẫu 400 × 400 chỉ là ảnh trong file Figma). Bài không kèm ảnh trong code bàn giao.
- `[UNVERIFIED]` Gradient: CSS dùng `linear-gradient(319deg, #19d676 6%, #6ebbff 100%)` xấp xỉ vector gradient trong SVG xuất (hai điểm đầu/cuối không nằm đúng mép hộp); đã đối chiếu mắt thường với SVG ở kích thước md, chưa đo từng điểm ảnh.
- `[UNVERIFIED]` Hình người, huy hiệu xác minh: lấy từ SVG xuất của node (không phải đọc cây layer), hình và tỷ lệ đã khớp bằng mắt và số đo hộp.
- Chỉ **Light mode** (D9). Không có dữ liệu Dark cho avatar trong bài này.
- Đề xuất đặt tên class (kể cả `sa-avatar-indicator*`), biến `--sa-avatar-*` và JavaScript tuỳ chọn **chưa được duyệt**.
