# Button Group — spec nguồn (checkpoint 01/12/2026)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, chỉ hai subtree `11666:23704` (Button Group Primitive) và `6831:117605` (Các thành phần). Đọc 01/12/2026 bằng MCP Figma chỉ đọc, hai lượt, mỗi lượt `whoami` = `info@smartads.tech` trước khi đọc. Tổng 64 lượt gọi (lượt 1: 43, lượt 2: 21; `source/design-reads.json`). Không ghi Figma. Lỗi Figma cho Designer: `designer-feedback.md`.

Dữ liệu máy: `inventory.json` (257 variant, ID, property, bbox), `design-reads.json` (số đo/bind theo node đã đọc), `bound-variables.json` + `token-map.json` (tên Figma → CSS, gate), `figma/*.xml` (metadata nguyên văn), `screenshots/` (2 ảnh root), `asset-evidence/` (SVG state dùng để chứng minh chỉ đổi màu).

## 1. Kiểm kê

| Set (frame) | ID | Variant | Property thật có (tổ hợp thực có / nếu đủ Descartes) |
| --- | --- | ---: | --- |
| `_actions Button Group` | 6507:177807 | 125 | State Default/Hover/Press/Focus/Disable · Size lg/md/sm/xs/2xs · Only icon · Icon Position None/Icon left/Default/Icon right/left & right · Type Group/Action Single · Border (125/1000) + BOOLEAN show tooltips |
| `_primitives-single-button-delete ` (có dấu cách cuối) | 9001:26812 | 64 | State Default/Hover/press/Disable · Tooltip=false · Size lg/md/sm/xs · backgroud (chính tả gốc) · Nuance Strong/Weak (64/64) |
| `_border-on-surface` | 14200:294065 | 2 | Position Left/Right |
| `_Internal/Slot` | 6879:8055 | 1 | Slot Content=Empty Slot |
| `_segmented-button-group` | 6836:5134 | 10 | Type Text Only/Icon + Text · Size lg/md/sm/xs · Slots (Slots=true chỉ ở lg) (10/16) |
| `_orientation-button-group` | 6860:19804 | 8 | Size lg/md/sm/xs · Position Horizontal/Vertical (8/8) |
| `_split-button-group` | 6864:20051 | 18 | Size · Open · Type Default/Filter/Group (Group chỉ sm) (18/24); **tên trùng**: `Size=sm, Open=true, Type=Filter` ở 6879:6113 (32px) và 6879:6279 (28px, có vẻ là xs đặt nhầm tên) |
| `_split-button-group-primary` | 6214:149265 | 10 | State Enable/Hover Icon right/Hover/Disable · Dropdown · Type Add Product/Published (10/16) |
| `_button-group-sync-fetch` | 14200:348555 | 19 | Open · Type Short/Full · State 10 giá trị (19/40) |

Tổng **9 set · 257 variant**, khớp catalog `SDS-CONTEXT.md` §6 (125/2/1/10/8/18/10/19) và thêm `_primitives-single-button-delete` (64) chưa có trong dòng catalog đó. Metadata MCP hiển thị container là `frame`; loại node COMPONENT_SET suy từ tên `prop=value` của symbol con `[UNVERIFIED loại node]`. Text root 6831:117605 ghi "Button Group gồm 3 phần tử: Button Group, Button Group Separator, Button Group Tex…" (tên layer bị cắt); không có set tên "Separator"/"Text" riêng trong subtree `[NOT FOUND]`.

Ngoại lệ tên giữ nguyên: `Icon Position=Default` ở lg (không icon) = icon phải, còn md/sm/xs dùng `Icon right`; các variant chỉ icon cũng dùng `Default`. `State=press` (chữ thường) ở set xóa. Action Single lg mang `Border=false` nhưng vẫn có viền 1px 4 cạnh.

## 2. Cấu tạo ô (`_actions Button Group`)

Mỗi ô: nền + divider phải 1px `border/gray-stronger` (stroke inside) + `stateLayer` trong suốt + container (padding, gap) + label + icon slot. Focus: lớp `_focus-ring` 3px `component/button/border/focus/focus`, inset −2/−3/−2/−2px, `radius/sm`. Tooltip `primitive-info-tips` ẩn qua BOOLEAN (component Tooltip riêng).

| Size | Cao | Chữ | Icon | Không icon | Icon trái (pl/pr) | Icon phải (pl/pr) | Hai icon | Chỉ icon |
| --- | ---: | --- | ---: | --- | --- | --- | --- | --- |
| lg | 40 | fs-2xl 14 | 20 | px 12 · py 6 | 10 / 12 | 12 / 10 | px 10 | 40×40 |
| md | 36 | fs-xl 13 | 16 | px 12 · py 10 | 10 / 12 | 12 / 10 | px 10 | 36×36 (p 10) |
| sm | 32 | fs-xl 13 | 16 | px 12 · py 8 | 10 / 12 | 12 / 10 | px 10 | 32×32 (p 8) |
| xs | 28 | fs-xl 13 | 16 | px 12 · py 6 | 6 / 8 | 8 / 6 | px 6 | 28×28 (p 6) |
| 2xs | 16 | — | 10 | — | — | — | — | chỉ Action Single, radius/sm |

Gap icon–chữ: `spacing/xs-plus` 6. Chữ Public Sans Medium 500, line-height 1.2. Width đo trong code: lg 112/136/136/160/40 · md 106/126/126/146/36 · xs 106/118/118/138/28 (khớp metadata, sai số < 0,6px do render chữ).

## 3. State (lg, đã đọc)

| State | Nền | Chữ | Icon |
| --- | --- | --- | --- |
| Default | `surface/neutral-white` #ffffff | `component/button group/group-text` #3c4043 | `component/button group/group-icon-default` #3c3c3c |
| Hover | `surface/primary-default` #f7f7f8 | group-text | #3c3c3c (asset giống hệt Default, 6532:145141) |
| Press | `surface/box` #f4fff4 | `text/primary-green` #048845 | #048845 (asset 13707:213633) — `component/icon/common/primary-green` |
| Focus | `surface/primary-default` | `text/on-primary-black-weak` #3c4043 | #1f1f1f `component/icon/common/secondary-black (main)` (asset 6532:145147) |
| Disable | `surface/elevation` #fcfcfd | `text/disable` #cbcfd3 | #cbcfd3 (asset 6532:145153) — `component/icon/common/primary-disable` |

Không có state Selected/Checked trong Figma `[NOT FOUND]` → không có hành vi chọn (segmented toggle) trong bàn giao (Agent Core xác nhận 01/12/2026). Open=true của split: ô "…" nền #f7f7f8. Đang tải (sync-fetch Fetch Loading): nền `surface/box`, chữ `text/primary-green`, icon Loading circle (2 màu), viền `_border-on-surface` `border/primary` bo theo phía ngoài. Hover khi đang tải: Figma không có state này `[UNVERIFIED]`; quyết định triển khai (người dùng duyệt 01/12/2026) là giữ nguyên nền/viền tải, không áp hover.

## 4. Khung nhóm

| Bộ | Viền ngoài | Bo góc | Gap | Khác |
| --- | --- | --- | --- | --- |
| Segmented | 1px gray-stronger | `radius/md` 8 | 0 | nền trắng, shadow `Shadow/elevation-light/100`, overflow clip; item cuối vẫn có divider |
| Orientation H | 1px gray-stronger | `radius/lg` 12 | 1px literal | không nền/shadow |
| Orientation V | như trên | 12 | 0 | divider dưới (border-bottom) |
| Split Default/Filter | 1px gray-stronger | lg `radius/md-plus` 10; md/sm/xs `radius/md` 8 | 0 | |
| Split Type=Group (sm) | — | — | `spacing/sm` 8 | Button instance + 2 cụm split sm |
| Split primary | không viền | `radius/md` 8 | — | nền `component/button/surface/primary-accent/default`; ô mở menu 40×40, divider trái 1px `component/button/split button/opacity-line` nằm trong ô. Hover: ô chính `split button/surface-hover`; Hover Icon right: phủ `color/opacity/black/10` lên ô mở menu; Dropdown=true: ô mở menu `surface-hover`, chevron lật dọc; Disable: cả khối opacity 0.3 literal; Published: icon check trắng |
| Sync-fetch | — | — | `spacing/sm` 8 | split group + nút xóa đơn |
| Slot | 1px gray-stronger | `radius/lg` 12 | — | placeholder Figma (swap instance) |
| Border-on-surface | 1px `border/primary` | Left: tl/bl `radius/md-plus`; Right: tr/br `radius/md-plus` (instance trong 14204:414919) | — | helper viền cho ô đang tải |

## 5. Lồng instance và khác biệt với Button

- **Có lồng Button:** `_split-button-group` Type=Group (12959:179672, 12963:266644) chứa instance `button-main-system` **5128:7887** (Ghost Border, xs, only rounded). Đây là chỗ duy nhất trong các node đã đọc dùng Button. `[UNVERIFIED]` các variant chưa đọc khác.
- **Không lồng Button:** mọi ô còn lại là instance `_actions Button Group` (primitive riêng), không phải `button-main-system`/`button-state`. Split primary và nút xóa vẽ trực tiếp.
- **Khác Button:** chữ Medium 500 (Button 600); token màu `component/button group/*` + semantic (Button dùng `component/button/*`); state Hover/Press/Focus/Disable trên nền trắng–xám–xanh nhạt; divider thay cho viền riêng từng nút; size có 2xs (Action Single) và không có tên size giống hệt Button (md tồn tại, Button main có sm). Dùng chung: viền focus `component/button/border/focus/focus` và nền `component/button/surface/primary-accent/default` (split primary), cùng font Public Sans.
- Code Button Group **độc lập**: không import `sa-button` hay `website/src/lib/button-component.js`; chỗ cần Button (Type=Group) để trống vị trí và ghi chú.

- **Recipe 6, nút Button nhúng (02/12/2026):** mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`.

## 6. Ngoài phạm vi / còn thiếu

- Menu khi Open=true là `_dropdown-list-item` (11839:21324) — component Dropdown; Tooltip `primitive-info-tips`/`_tooltips` — component Tooltip.
- Nút xóa: Press nền `rgba(255,0,0,0.08)` + viền `rgba(255,0,0,0.32)` (literal), icon #e33e32; Disable nền `surface/elevation` + viền gray-stronger, icon #cbcfd3; Weak icon 16px #7b7d80 (`component/icon/common/on-primary`); backgroud=true không nền, không viền.
**Trạng thái xác minh của 257 variant** (máy đọc: `source/verification-status.json`, sinh bằng `tools/verification-status.mjs`, khớp `renderVariant` của website): đã đọc Figma **60** · suy từ biến thể cùng bộ **106** · `[UNVERIFIED]` **88** · helper **3**.

`[UNVERIFIED]` — 88 ô, website hiện ghi chú thay vì mẫu:
- `_primitives-single-button-delete` 58: mọi tổ hợp size md/sm/xs (48); size lg với Nuance=Weak hoặc backgroud=true ở Hover/press/Disable, và Weak + backgroud=true ở Default (10).
- `_button-group-sync-fetch` 17: mọi tổ hợp trừ Short · Default · Open=false và Full · Fetch Loading · Open=false.
- `_split-button-group` 9: Type=Filter ở md/sm/xs (Open false và true, gồm hai variant trùng tên `Size=sm, Open=true, Type=Filter`) và Type=Default Open=true ở md/sm/xs.
- `_split-button-group-primary` 4: Type=Published ở Hover, Hover Icon right, Hover Icon right + Dropdown=true, Disable.

Suy từ biến thể cùng bộ, chưa đối chiếu Figma — 106 ô, website hiển thị mẫu nhưng cần gắn nhãn:
- `_actions Button Group` 91: các tổ hợp State × Size × Icon Position × Type chưa có trong design-reads (Group: lg 14 · md 19 · sm 23 · xs 19; Action Single: lg 2 · md 4 · sm 4 · xs 4 · 2xs 2).
- `_segmented-button-group` 7: Text Only md/sm/xs; Icon + Text lg Slots=true, md/sm/xs.
- `_orientation-button-group` 6: md/sm/xs Horizontal và Vertical.
- `_split-button-group` 2: lg Open=true Filter (Figma dùng asset chevron 10×6 khác, chưa tải); sm Open=true Group.

Khác: loại node COMPONENT_SET chưa xác minh được (công cụ chỉ đọc không trả `node.type`); chuyển động spinner (Figma tĩnh). Ô đọc bởi ui-qa-auditor vòng 1 (Press/Focus Action Single lg, 2xs; Press md icon trái; Focus xs icon trái) được tính là đã đọc.
- Breakpoint/responsive sản phẩm `[NOT FOUND]`; Dark ngoài phạm vi (D9).

## 7. Chờ tokens-handler (Agent Core quyết 01/12/2026: giữ literal + comment, không allowlist, không đổi token)

Token Figma bind cho Button Group nhưng chưa qua gate (E) hoặc không có trong snapshot; code giữ giá trị Light của Figma và ghi tên gốc trong comment. Người dùng quyết sau.

| Token Figma | Gate / lý do | Giá trị Light |
| --- | --- | --- |
| `component/button group/group-text` | E naming | #3c4043 |
| `component/button group/group-icon-default` | E naming | #3c3c3c |
| `component/button group/icon-sub-weak` | không có trong snapshot | [NOT FOUND] |
| `surface/neutral-white` | E value-named | #ffffff |
| `surface/primary-default` | E duplicate:surface/primary-disable + misleading | #f7f7f8 |
| `border/gray-stronger` | E value-named + duplicate:border/secondary-disable | #dfe3e8 |
| `border/gray` | E value-named | #f0f2f4 |
| `text/primary-green` | E value-named | #048845 |
| `text/disable` | E duplicate:text/secondary-muted | #cbcfd3 |
| `text/on-primary-black-weak` | E value-named | #3c4043 |
| `text/primary-white` | E value-named | #ffffff |
| `Text/text-white-on-color` | không có trong snapshot | (Figma #ffffff) |
| `text/danger` | E a11y 4.20 | #e33e32 |
| `text/on-primary-white` | E value-named + a11y 4.44 | #fcfcfd |
| `component/button/split button/opacity-line` | E naming | #36a06a |
| `component/button/split button/surface-hover` | E naming | #047c3f |
| `component/icon/common/secondary-black (main)` | E naming | #1f1f1f |
| `typography/size/fs-2xl` · `fs-xl` · `fs-lg` | E scale-order | 14 · 13 · 12 |
| `typography/weight/Medium` · `Semi` | E naming | 500 · 600 |

Giá trị literal không bind trong Figma (needs-value): nút xóa Hover `rgba(255,0,0,0.06)`, Press `rgba(255,0,0,0.08)` / viền `rgba(255,0,0,0.32)`; split primary Disable `opacity 0.3`; orientation gap 1px. Effect style `Shadow/elevation-light/100` chưa có tên CSS.

## 8. Nút nhúng: một <button>, trạng thái bằng CSS (02/12/2026)

Người dùng báo lỗi nguyên văn (02/12/2026): "Tại sao bạn luôn làm sai cái này vậy, các action interaction hover click, press,... sao lại hiển thị bên cạnh mà không lồng action của button vào ?" — phạm vi chọn: "Alert + Button Group" (trang Button gốc và website/src/lib/button-component.js giữ nguyên).

Áp dụng cho recipe 6: mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`. `out/native/button-group.html`, `index.html`, `button-group.css` đã bỏ `data-figma-node` và ID trong comment; các dòng gốc lưu ở `source/native-id-trace.json`.
