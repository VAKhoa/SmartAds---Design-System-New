---
title: Button Group
description: Gom các hành động cùng ngữ cảnh thành một khối liền, có divider giữa các ô, kiểu segmented, orientation và split.
section: Components
updated: 02/12/2026
status: draft
sources:
  - label: SmartAds Design System — Button Group Primitive
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11666-23704&m=dev
  - label: SmartAds Design System — Button Group, các thành phần
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6831-117605&m=dev
---

## Playground

<!-- sds-playground -->

Chọn kiểu khung, size và vị trí icon để thử hover, nhấn, focus bàn phím và disabled trên cùng nhóm; Preview và mã HTML/CSS/JavaScript dùng chung source Light.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | ---: | --- |
| `_actions Button Group` | 125 | Ô nút dùng trong mọi nhóm: năm state, năm size (2xs chỉ ở Action Single), bốn vị trí icon, Group / Action Single. |
| `_segmented-button-group` | 10 | Text Only và Icon + Text, bốn size; Slots=true chỉ có ở lg. |
| `_orientation-button-group` | 8 | Horizontal và Vertical, bốn size. |
| `_split-button-group` | 18 | Default và Filter ở bốn size, Open true/false; Type=Group chỉ ở sm. |
| `_split-button-group-primary` | 10 | Add Product và Published, các state Enable / Hover / Hover Icon right / Disable. |
| `_button-group-sync-fetch` | 19 | Short và Full; các state Sync, Fetch, Delete, Disabled, Fetch Loading. |
| `_primitives-single-button-delete` | 64 | Nút xóa đứng riêng: bốn state, bốn size, Strong / Weak, có hoặc không nền. |
| `_Internal/Slot` | 1 | Khung giữ chỗ để chèn nội dung khi thiết kế; không phải nút. |
| `_border-on-surface` | 2 | Helper viền xanh trái / phải; không phải nút. |

Catalog dùng đúng **257 variant thực có** trong chín bộ, không nhân các property thành tổ hợp mới. Hai helper `_Internal/Slot` và `_border-on-surface` không phải control tương tác.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `State` | `_actions Button Group` | Default / Hover / Press / Focus / Disable | State của từng ô; không phải trạng thái chọn. |
| `Size` | `_actions Button Group` | lg / md / sm / xs / 2xs | Cao 40 / 36 / 32 / 28 / 16px; 2xs chỉ có ở Action Single. |
| `Only icon` | `_actions Button Group` | true / false | Ô chỉ có icon, hình vuông theo chiều cao. |
| `Icon Position` | `_actions Button Group` | None / Icon left / Icon right / Default / left & right | Ở lg, `Default` (khi có chữ) là icon bên phải; md/sm/xs gọi là `Icon right`. Ô chỉ icon dùng `Default`. |
| `Type` | `_actions Button Group` | Group / Action Single | Group nằm trong khung nhóm, có divider; Action Single đứng riêng, có viền bốn cạnh. |
| `Border` | `_actions Button Group` | true / false | Giữ theo nguồn; Action Single lg mang `false` nhưng vẫn có viền 1px. |
| `Show tooltips` | `_actions Button Group` | true / false | Boolean bật lớp tooltip; tooltip là component riêng. |
| `Type` | `_segmented-button-group` | Text Only / Icon + Text | Nội dung các ô. |
| `Slots` | `_segmented-button-group` | true / false | Bản trình bày nội dung chèn qua Slot, cùng cấu trúc. |
| `Position` | `_orientation-button-group` | Horizontal / Vertical | Hướng xếp ô. |
| `Open` | `_split-button-group`, `_button-group-sync-fetch` | true / false | true: ô mở rộng đang mở menu, nền đổi sang xám nhạt. |
| `Type` | `_split-button-group` | Default / Filter / Group | Default: hành động + “…”; Filter: bộ lọc + chevron; Group: nhiều cụm cạnh nhau. |
| `State` · `Dropdown` · `Type` | `_split-button-group-primary` | Enable / Hover / Hover Icon right / Disable · true / false · Add Product / Published | Nút chính màu xanh có phần mở menu. |
| `State` · `Type` | `_button-group-sync-fetch` | 10 state · Short / Full | Cụm đồng bộ dữ liệu kèm nút xóa. |
| `State` · `Size` · `backgroud` · `Nuance` · `Tooltip` | `_primitives-single-button-delete` | Default / Hover / press / Disable · lg–xs · true / false · Strong / Weak · false | Giữ chính tả gốc `backgroud`, `press`. |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Nhóm “Grid / List / Card” đổi kiểu hiển thị danh sách; thanh split Type=Group đặt một nút Button có sẵn trước hai cụm; split “Archive” có nút “…” mở thêm tùy chọn; “Add products” là nút chính có phần mở menu. Nhãn và tên truy cập là text slot; ví dụ không xác nhận workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Khung nhóm** — viền 1px vẽ bên trong khung, bo góc theo kiểu nhóm; segmented có thêm nền trắng và shadow nhẹ.
2. **Ô nút** — vùng bấm, nền đổi theo state; mỗi ô có divider 1px bên phải (Vertical: bên dưới), kể cả ô cuối.
3. **Icon slot** — SVG gốc trái, phải, hai bên hoặc chỉ icon; màu icon đổi theo state.
4. **Label** — Public Sans Medium 500, line-height 1,2.
5. **Focus ring** — viền 3px xanh nhạt bao quanh ô đang focus, tràn ra ngoài ô 2–3px.
6. **Tooltip / menu** — lớp ngoài Button Group, dùng component Tooltip và Dropdown riêng.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Ô lg / md / sm / xs | Cao 40 / 36 / 32 / 28px · 2,5 / 2,25 / 2 / 1,75rem. |
| Ô 2xs (Action Single) | 16 × 16px · 1 × 1rem; icon 10px. |
| Chữ | lg 14px (0,875rem); md, sm, xs 13px (0,8125rem). |
| Icon | lg 20px (1,25rem); md, sm, xs 16px (1rem). |
| Padding ngang không icon | 12px (0,75rem) ở mọi size. |
| Padding icon trái lg/md/sm | Trái 10px, phải 12px (0,625 / 0,75rem); icon phải đảo ngược. |
| Padding icon trái xs | Trái 6px, phải 8px (0,375 / 0,5rem); icon phải đảo ngược. |
| Padding hai icon | lg, md, sm 10px (0,625rem); xs 6px (0,375rem). |
| Khoảng cách icon–chữ | 6px · 0,375rem. |
| Bo góc khung | Segmented 8px · Orientation 12px · Split lg 10px, split md/sm/xs 8px · Split primary 8px · Action Single lg 10px, md/sm/xs 8px, 2xs 4px. |
| Split primary | Cao 40px; ô mở menu 40 × 40px (2,5rem), divider trái 1px nằm trong ô. |
| Khoảng cách giữa các cụm | 8px · 0,5rem (split Type=Group, sync-fetch). |
| Focus ring | Viền 3px, bo 4px; ô trong nhóm tràn 2px (trên, dưới, trái) và 3px (phải); ô Action Single tràn đều 3px. |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Chữ ô Default / Hover | `component/button group/group-text` | — | #3C4043 |
| Icon ô Default | `component/button group/group-icon-default` | — | #3C3C3C |
| Nền ô Default | — | `surface/neutral-white` | #FFFFFF |
| Nền ô Hover, Focus, ô đang mở | — | `surface/primary-default` | #F7F7F8 |
| Nền ô Press | — | `surface/box` | #F4FFF4 |
| Icon ô Focus | `component/icon/common/secondary-black (main)` | — | #1F1F1F |
| Chữ / icon ô Press, ô đang tải | `component/icon/common/primary-green` (icon) | `text/primary-green` (chữ) | #048845 |
| Viền ô đang tải (`_border-on-surface`), viền Action Single khi nhấn | — | `border/primary` | #048845 |
| Nền ô Disable | — | `surface/elevation` | #FCFCFD |
| Chữ / icon ô Disable | `component/icon/common/primary-disable` (icon) | `text/disable` (chữ) | #CBCFD3 |
| Viền khung, divider | — | `border/gray-stronger` | #DFE3E8 |
| Focus ring | `component/button/border/focus/focus` | — | #8CC8A9 |
| Nền split primary | `component/button/surface/primary-accent/default` | — | #048845 |
| Nền split primary Hover | `component/button/split button/surface-hover` | — | #047C3F |
| Divider split primary | `component/button/split button/opacity-line` | — | #36A06A |
| Phủ ô mở menu khi hover (split primary) | — | `color/opacity/black/10` | #000000 10% |
| Icon nút xóa Hover / Press | `component/icon/common/danger` | — | #E33E32 |
| Icon nút xóa Weak | `component/icon/common/on-primary` | — | #7B7D80 |
| Padding | — | `spacing/md` · `spacing/sm-plus` · `spacing/sm` · `spacing/xs-plus` | 12 · 10 · 8 · 6px |
| Bo góc | — | `radius/md` · `radius/md-plus` · `radius/lg` · `radius/sm` | 8 · 10 · 12 · 4px |

Một số token trong bảng chưa qua quality gate của SDS (tên theo giá trị, trùng nghĩa hoặc chứa khoảng trắng như `component/button group/*`). Code bàn giao giữ giá trị Figma cho các token này thay vì dùng tên CSS, cho tới khi token được duyệt. Nút xóa dùng màu đỏ trong suốt không gắn token (Hover nền 6%, Press nền 8% và viền 32%); split primary Disable làm mờ cả khối 30% — các giá trị này `needs-value`.

## Hướng dẫn dùng

**Khi dùng:** Hai đến vài hành động ngang hàng, cùng đối tượng và cùng ngữ cảnh — ví dụ đổi kiểu hiển thị, tăng/giảm, hoặc một hành động chính kèm menu hành động phụ (split).

**Khi không dùng:** Hành động không liên quan nhau, hoặc cần một nút chính nổi bật đứng riêng — dùng Button. Không dùng split cho bộ lọc nếu bản thân bộ lọc là trạng thái lựa chọn chứ không phải một hành động.

### Do

Trong một thanh công cụ danh sách (ví dụ minh họa), nhóm “Grid / List / Card” giữ cùng size, cùng kiểu chữ và nhãn ngắn để người dùng so sánh nhanh.

### Don't

Không trộn ô lg với ô sm, hoặc đặt nút xóa nguy hiểm liền khối trong cùng nhóm với các hành động thường; tách nút xóa thành ô đứng riêng như cụm Sync / Fetch.

## Trợ năng

Bọc nhóm bằng `role="group"` và `aria-label` mô tả mục đích (ví dụ “Kiểu hiển thị”). Mỗi ô là phần tử `button` native: Tab đi qua từng ô, Enter/Space kích hoạt, disabled dùng thuộc tính native. Ô chỉ có icon phải có `aria-label` là hành động thật; nhãn trong ngoặc vuông ở code là chỗ cần thay. Ô mở menu dùng `aria-haspopup="menu"` và `aria-expanded`, Esc đóng và trả focus về ô. Ô đang tải dùng `aria-busy="true"`. Trạng thái chọn (segmented toggle) `[NOT FOUND]` trong Figma, nên Button Group không có hành vi toggle hoặc radio; nếu sản phẩm cần chọn một trong nhiều, cần thiết kế bổ sung. Icon thông tin trong nút Sync chỉ trang trí; nội dung giải thích đặt qua Tooltip đặt ngoài nút. Trang này không tuyên bố đạt WCAG.

## Chi tiết nguồn

<!-- sds-component-source -->

### Phạm vi, ngày và chất lượng nguồn

File Figma `cRZ5kIi4kD6j9lh1dbh5mh`, chỉ hai subtree `11666:23704` và `6831:117605`; tài khoản đọc được xác minh là `info@smartads.tech`. Metadata, design context của 54 node đại diện, variable của ba node và hai ảnh root được đọc **01/12/2026** trong hai lượt (64 lượt gọi, chỉ đọc). Ngày `updated` của bài không thay ngày dữ liệu.

Kiểm kê, số đo, bind và asset nằm trong task `SDS-workspace/ui-builds/2026-12-button-group/` (`source/inventory.json`, `source/design-reads.json`, `source/spec.md`, `source/token-map.json`). Product chỉ **Light** theo D9; breakpoint responsive sản phẩm `[NOT FOUND]`. Loại node COMPONENT_SET của chín bộ chưa xác minh được bằng công cụ chỉ đọc `[UNVERIFIED]`. Lỗi đặt tên/thiết kế cho Designer: `source/designer-feedback.md`.

### Bộ, ID và ngoại lệ

| Bộ | ID | Ghi chú |
| --- | --- | --- |
| `_actions Button Group` | `6507:177807` | 125 variant; lg dùng `Icon Position=Default` cho icon phải. |
| `_segmented-button-group` | `6836:5134` | Mẫu đọc `6836:5133`, `6837:5135`, `15767:361523`. |
| `_orientation-button-group` | `6860:19804` | Mẫu đọc `6860:19803`, `6862:19860`; gap 1px literal. |
| `_split-button-group` | `6864:20051` | Tên trùng `Size=sm, Open=true, Type=Filter` ở `6879:6113` (32px) và `6879:6279` (28px). |
| `_split-button-group-primary` | `6214:149265` | Hover, Hover Icon right, Disable đổi asset icon từ icon-plus sang add (vuesax); mẫu đọc `6214:149266`, `6214:149280`, `6214:149287`, `6214:149294`, `6214:149273`, `14206:418340`. |
| `_button-group-sync-fetch` | `14200:348555` | Mẫu đọc `14200:348554`, `14204:414919` (Fetch Loading). |
| `_primitives-single-button-delete` | `9001:26812` | Mẫu đọc `9001:26813`, `9001:26818`, `9001:26820`, `9249:38839`, `14202:410994`, `14202:388673`; màu đỏ trong suốt literal — `needs-value`. |
| `_Internal/Slot` | `6879:8055` | Variant `6879:6629`. |
| `_border-on-surface` | `14200:294065` | Variant `14200:294064` (Left); Right đọc qua instance trong `14204:414919`. |

### Button lồng bên trong và khác biệt với Button

Split `Type=Group` (`12959:179672`, `12963:266644`) lồng instance Button `5128:7887` (`button-main-system`, Ghost Border, xs, only rounded). Các ô còn lại là instance `_actions Button Group`, không phải Button. So với Button: chữ Medium 500 (Button 600), màu theo `component/button group/*` và semantic, divider giữa ô thay cho viền riêng, có size 2xs. Hai bên dùng chung `component/button/border/focus/focus` và `component/button/surface/primary-accent/default`. Code Button Group độc lập: không dùng CSS/JS của Button. Ví dụ split Type=Group chèn nút Button có sẵn (Ghost Border, xs, chỉ icon) là một phần tử `button` với class `sa-button sa-button--ghost-border sa-button--xs sa-button--icon-only`; hover, focus bàn phím, nhấn và disabled đổi ngay trên nút đó bằng CSS (`out/native/button-slot.css`, giá trị lấy từ dữ liệu Figma của component Button); muốn dùng ví dụ này cần nạp CSS này.

### Asset, token và chưa xác minh

27 SVG nguyên bản từ Figma; icon đơn sắc dùng làm CSS mask để đổi màu theo state (Figma có asset riêng cho Focus #1F1F1F, Press #048845, Disable #CBCFD3 với hình học giống hệt Default; Hover dùng đúng asset Default). Chevron Filter và Loading circle (hai màu), icon thông tin, icon trắng và chevron của split primary giữ ảnh gốc. Font Public Sans 500/600 kèm OFL.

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

### Source dùng chung và cách chạy

Native handoff: `SDS-workspace/ui-builds/2026-12-button-group/out/native/button-group.css`, `button-group.html`, `button-group.js`; phục vụ thư mục `out/` qua HTTP rồi mở `/native/`. JS chỉ cần khi có ô mở menu: `initButtonGroups(root)` trả về hàm gỡ listener.
