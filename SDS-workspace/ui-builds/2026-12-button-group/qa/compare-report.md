# Báo cáo UI QA — Button Group — handoff native + website /components/button-group/ (vòng 1)

Figma: cRZ5kIi4kD6j9lh1dbh5mh · node 11666:23704 + 6831:117605 (đọc live 01/12/2026, info@smartads.tech) · Code: SDS-workspace/ui-builds/2026-12-button-group/out/native/button-group.{css,html,js} (= SDS-docs/website/src/lib/button-group/native/*, sha256 trùng) · http://127.0.0.1:4391/native/ · http://127.0.0.1:4392/components/button-group/ · Viewport: 1024×768 (DPR 1.25 — viền 1px đo ra 0.8px) · Snapshot token: 2026-11-02

## 1. Tóm tắt

| Component | Thuộc tính đã so | 🔴 Critical | 🟠 Major | 🟡 Minor | 📝 Ghi chú | Điểm khớp |
|---|---:|---:|---:|---:|---:|---:|
| **13** | 64 | 4 | 2 | 0 | 6 | **90.6%** |

> Điểm khớp = thuộc tính có giá trị khớp (pass + ghi chú ≤1px) / thuộc tính so được. Lỗi token không trừ điểm khớp giá trị nhưng tính vào số lỗi.

## 2. Chi tiết theo component

### Segmented › khung (Text Only lg) — 📝 Ghi chú

Figma: `6836:5133` (_segmented-button-group Text Only lg) ↔ Code: `[data-figma-node="6836:5133"]` · Ghép bằng: data-figma-node + cấu trúc 3 nhãn + 1 icon add · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| border-radius | 8px<br>`radius/md` | 8px<br>`var(--sa-radius-md, 8px)` | — | ✅ đúng token | ✅ Pass |  |
| box-shadow | 0px 1px 3px -1px #0000000d, 0px 1px 2px 0px #1018280d | 0px 1px 3px -1px #0000000d, 0px 1px 2px 0px #1018280d<br>`0 1px 3px -1px rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(16, 24, 40, 0.05)` | — | 🎨 style `Shadow/elevation-light/100` | ✅ Pass |  |
| width | 376px | 375.1px | −0.9px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 📝 Ghi chú |  render chữ |

### Ô _actions › Default lg None — ✅ Pass

Figma: `6507:177806` (_actions Button Group Default lg None) ↔ Code: `[data-figma-node="6836:5133"] .sa-button-group__item:first-child` · Ghép bằng: text 'Button Group' + vị trí ô đầu + kích thước 40 · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| height | 40px | 40px<br>`var(--_bg-h)` | — | ⚠ Figma chưa bind token (gần nhất: `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò)) | ✅ Pass |  |
| padding-left | 12px<br>`spacing/md` | 12px<br>`var(--sa-spacing-md, 12px)` | — | ✅ đúng token | ✅ Pass |  |
| font-family | Public Sans<br>`typography/family/display` | "Public Sans", sans-serif<br>`var(--sa-typography-family-display, "Public Sans")` | — | ✅ đúng token | ✅ Pass |  |
| font-weight | 500 | 500 | — | 🎨 style `Brand/Body-xs/Medium` | ✅ Pass |  |
| line-height | 16.8px | 16.8px<br>`1.2` | — | 🎨 style `Brand/Body-xs/Medium` | ✅ Pass |  |
| font-size | 14px | 14px | — | 🎨 style `Brand/Body-xs/Medium` | ✅ Pass |  typography/size/fs-2xl gate E — literal có comment đúng (button-group.css:22) |
| color | #3c4043 | #3c4043 | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  component/button group/group-text gate E — literal #3c4043 + comment đúng (css:102) |
| background-color | #ffffff | #ffffff | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  surface/neutral-white gate E — literal + comment đúng (css:101) |
| background-color :hover | #f7f7f8 | #f7f7f8 | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  surface/primary-default gate E (css:171) |
| background-color :active | #f4fff4<br>`surface/box` | #f4fff4<br>`var(--sa-surface-box, #f4fff4)` | — | ✅ đúng token | ✅ Pass |  |
| background-color :disabled | #fcfcfd<br>`surface/elevation` | #fcfcfd<br>`var(--sa-surface-elevation, #fcfcfd)` | — | ✅ đúng token | ✅ Pass |  |
| outline-color :focus | #8cc8a9<br>`component/button/border/focus/focus` | #8cc8a9<br>`var(--sa-component-button-border-focus-focus, #8cc8a9)` | — | ✅ đúng token | ✅ Pass |  |

### Ô _actions › Icon left lg (Segmented Icon + Text) — ✅ Pass

Figma: `6837:5135` (_segmented-button-group Icon + Text lg) ↔ Code: `[data-figma-node="6837:5135"] .sa-button-group__item:first-child` · Ghép bằng: nhãn Grid + icon grid · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| padding-left | 10px<br>`spacing/sm-plus` | 10px<br>`var(--sa-spacing-sm-plus, 10px)` | — | ✅ đúng token | ✅ Pass |  |
| padding-right | 12px<br>`spacing/md` | 12px<br>`var(--sa-spacing-md, 12px)` | — | ✅ đúng token | ✅ Pass |  |
| gap | 6px<br>`spacing/xs-plus` | 6px<br>`var(--sa-spacing-xs-plus, 6px)` | — | ✅ đúng token | ✅ Pass |  |
| width | 20px | 20px<br>`var(--_bg-icon)` | — | ⚠ Figma chưa bind token (gần nhất: `spacing/xl` (khác vai trò — cân nhắc thêm token đúng vai trò)) | ✅ Pass |  icon |

### Orientation H lg — ✅ Pass

Figma: `6860:19803` (_orientation-button-group lg Horizontal) ↔ Code: `[data-figma-node="6860:19803"]` · Ghép bằng: data-figma-node + 2 ô plus/minus · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| border-radius | 12px<br>`radius/lg` | 12px<br>`var(--sa-radius-lg, 12px)` | — | ✅ đúng token | ✅ Pass |  |
| gap | 1px | 1px | — | ⚠ Figma chưa bind token (gần nhất: `spacing/hairline`) | ✅ Pass |  literal gap-px trong Figma |
| width | 81px | 81px | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  |

### Split Default (lg / sm) — 📝 Ghi chú

Figma: `6864:20050` (_split-button-group lg Default) ↔ Code: `[data-figma-node="6864:20050"]` · Ghép bằng: data-figma-node + Archive + more · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| border-radius | 10px<br>`radius/md-plus` | 10px<br>`var(--sa-radius-md-plus, 10px)` | — | ✅ đúng token | ✅ Pass |  |
| border-radius :size sm (6864:20048) | 8px<br>`radius/md` | 8px<br>`var(--sa-radius-md, 8px)` | — | ✅ đúng token | ✅ Pass |  |
| width | 138px | 137.6px | −0.4px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 📝 Ghi chú |  |
| background-color :open (6870:804) | #f7f7f8 | #f7f7f8 | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  surface/primary-default gate E (css:170-171) |

### Split Filter lg Open=true › ô chevron — 🟠 Major

Figma: `6879:5361` (_split-button-group lg Open=true Filter) ↔ Code: `[aria-label="Bộ lọc"] [aria-expanded="true"] .sa-button-group__img` · Ghép bằng: website matrix ô Filter Open=true (model.js split()) · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| transform | scaleY(-1) (-scale-y-100) | none | scaleY(-1) (-scale-y-100) ≠ none | — | 🟠 Major | Thêm `.sa-button-group__item[aria-expanded="true"] > .sa-button-group__img { transform: scaleY(-1); }` cho chevron Filter, hoặc đánh dấu [UNVERIFIED] Lệch hướng icon ở state Open |
| width | 123px | 122.7px | −0.3px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 📝 Ghi chú |  120 trong metadata là khung ngoài (split + dropdown, flex-col items-end w-120), không phải cụm nút; cụm nút bên trong tự co ≈123 → PASS |

### Split Type=Group sm — 🔴 Critical

Figma: `12959:179672` (_split-button-group sm Group) ↔ Code: `[data-figma-node="12959:179672"]` · Ghép bằng: data-figma-node + Archive|Report, Snooze|more · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| element | INSTANCE button-main-system 5128:7887 (Ghost Border, xs, only rounded, arrow-left 16) ở đầu toolbar | missing | thiếu trong code | — | 🔴 Critical | Bổ sung: INSTANCE button-main-system 5128:7887 (Ghost Border, xs, only rounded, arrow-left 16) ở đầu toolbar Chỉ có comment HTML (button-group.html:61, model.js:80); ô ma trận không có ghi chú hiển thị |
| width | 286px | 244.1px | −41.9px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 🟠 Major | `width: 286px` thiếu 28px Button + 8px gap + ~6px |
| gap | 8px<br>`spacing/sm` | 8px<br>`var(--sa-spacing-sm, 8px)` | — | ✅ đúng token | ✅ Pass |  |

### Split primary › Add Product — 🔴 Critical

Figma: `6214:149266` (_split-button-group-primary Enable Add Product) ↔ Code: `[data-figma-node="6214:149266"]` · Ghép bằng: data-figma-node + nhãn Add products · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| background-color | #048845<br>`component/button/surface/primary-accent/default` | #048845<br>`var(--sa-component-button-surface-primary-accent-default, #048845)` | — | ✅ đúng token | ✅ Pass |  |
| border-radius | 8px<br>`radius/md` | 8px<br>`var(--sa-radius-md, 8px)` | — | ✅ đúng token | ✅ Pass |  |
| padding-left | 10px<br>`spacing/sm-plus` | 10px<br>`var(--sa-spacing-sm-plus, 10px)` | — | ✅ đúng token | ✅ Pass |  |
| font-weight | 600 | 600 | — | 🎨 style `Brand/Body-xs/Semi` | ✅ Pass |  |
| width | 179px | 178.9px | −0.1px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 📝 Ghi chú |  |
| width :toggle | 40px | 40px | — | ⚠ Figma chưa bind token (gần nhất: `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò)) | ✅ Pass |  |
| border-left-color :toggle | #36a06a | #36a06a | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  component/button/split button/opacity-line gate E (css:291) |
| background-color :hover main | #047c3f | #047c3f | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  split button/surface-hover gate E (css:299) |
| background-color :hover + open toggle (6214:149294) | #047c3f | #047a3e<br>`linear-gradient(var(--sa-color-opacity-black-10…)), var(--sa-component-button-surface-primary-accent-default)` | #047c3f ≠ #047a3e (màu thương hiệu) | ⚠ Figma chưa bind token (gần nhất: `surface/primary-hover`) | 🔴 Critical | Thêm `:not([aria-expanded="true"])` vào rule hover toggle (css:302) hoặc nâng rule css:307 lên cùng/specificity cao hơn Đo bằng hover thật trên browser: background-image linear-gradient rgba(0,0,0,.1) + #048845 |
| opacity :disabled (6214:149273) | 0.3 | 0.3 | — | ⚠ Figma chưa bind token | ✅ Pass |  literal trong Figma |

### Sync/Fetch Full › ô Fetch Loading — 🔴 Critical

Figma: `14204:414919` (_button-group-sync-fetch Full Fetch Loading) ↔ Code: `[data-figma-node="14204:414919"] [aria-busy="true"]` · Ghép bằng: data-figma-node + nhãn Fetch data + aria-busy · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| background-color | #f4fff4<br>`surface/box` | #f4fff4<br>`var(--sa-surface-box, #f4fff4)` | — | ✅ đúng token | ✅ Pass |  |
| border-top-color | #048845<br>`border/primary` | #dfe3e8<br>`var(--sa-border-primary, #048845)` | #048845 ≠ #dfe3e8 (màu thương hiệu) | ✅ đúng token | 🔴 Critical | Cho ô busy `z-index: 3` (như :focus-visible css:180) để ::before nằm trên viền nhóm Ảnh phóng 5× trên browser: viền xanh chỉ còn cạnh trái; cạnh trên/phải/dưới là xám #dfe3e8. Figma: xanh đủ 4 cạnh |
| width | 267px | 266.1px | −0.9px | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | 📝 Ghi chú |  |

### Action Single lg / 2xs — 🔴 Critical

Figma: `12959:237167` (_actions Button Group Action Single) ↔ Code: `.sa-button-group__item--single` · Ghép bằng: class --single + kích thước 40/16 · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| border-radius | 10px<br>`radius/md-plus` | 10px<br>`var(--sa-radius-md-plus, 10px)` | — | ✅ đúng token | ✅ Pass |  |
| border-radius :2xs | 4px<br>`radius/sm` | 4px<br>`var(--sa-radius-sm, 4px)` | — | ✅ đúng token | ✅ Pass |  |
| border-color :active (13707:212234 lg, 14926:567957 2xs) | #048845<br>`border/primary` | #dfe3e8 | #048845 ≠ #dfe3e8 (màu thương hiệu) | ❌ hard-code | 🔴 Critical | `.sa-button-group__item--single:active:not(:disabled) { box-shadow: inset 0 0 0 1px var(--sa-border-primary, #048845); }` |
| background-color :hover (12959:237171) | #f7f7f8 | #f7f7f8 | — | ❔ không có khai báo trực tiếp (kế thừa / không đọc được) | ✅ Pass |  gate E surface/primary-default |
| background-color :disabled (12959:237178) | #fcfcfd<br>`surface/elevation` | #fcfcfd<br>`var(--sa-surface-elevation, #fcfcfd)` | — | ✅ đúng token | ✅ Pass |  |
| top :focus ring (12959:237174, 14926:567961) | -3px | -2px | +1px | ⚠ Figma chưa bind token | 📝 Ghi chú |  Action Single dùng inset -3px đều 4 cạnh; code dùng -2/-3/-2/-2 của ô Group (css:188) |

### Nút xóa đơn lg Strong — ✅ Pass

Figma: `9001:26813` (_primitives-single-button-delete Default lg Strong) ↔ Code: `[data-figma-node="14200:348554"] .sa-button-group__item--delete` · Ghép bằng: aria-label Xóa + icon delete + 40×40 · Độ chắc chắn: cao

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| border-radius | 8px<br>`radius/md` | 8px<br>`var(--sa-radius-md, 8px)` | — | ✅ đúng token | ✅ Pass |  |
| width | 40px | 40px<br>`var(--_bg-h)` | — | ⚠ Figma chưa bind token (gần nhất: `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò)) | ✅ Pass |  |
| background-color :hover (9001:26818) | #ff00000f | #ff00000f | — | ⚠ Figma chưa bind token | ✅ Pass |  literal trong Figma (needs-value) |
| fill :hover | #e33e32<br>`component/icon/common/danger` | #e33e32<br>`var(--sa-component-icon-common-danger, #e33e32)` | — | ✅ đúng token | ✅ Pass |  token Figma của icon chỉ suy từ asset #E33E32 [UNVERIFIED tên bind] |
| background-color :active (9001:26820) | #ff000014 | #ff000014 | — | ⚠ Figma chưa bind token | ✅ Pass |  literal Figma |
| background-color :disabled (9249:38839) | #fcfcfd<br>`surface/elevation` | #fcfcfd<br>`var(--sa-surface-elevation, #fcfcfd)` | — | ✅ đúng token | ✅ Pass |  |
| fill :Weak (14202:410994) | #7b7d80<br>`component/icon/common/on-primary` | #7b7d80<br>`var(--sa-component-icon-common-on-primary, #7b7d80)` | — | ✅ đúng token | ✅ Pass |  |

### Ô _actions › Focus xs Icon left — ✅ Pass

Figma: `6538:37691` (_actions Button Group Focus xs Icon left) ↔ Code: `.sa-button-group--xs .sa-button-group__item--icon-start:focus-visible` · Ghép bằng: suy từ CSS state + size · Độ chắc chắn: trung bình

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| padding-left | 6px<br>`spacing/xs-plus` | 6px<br>`var(--sa-spacing-xs-plus, 6px)` | — | ✅ đúng token | ✅ Pass |  |
| padding-right | 8px<br>`spacing/sm` | 8px<br>`var(--sa-spacing-sm, 8px)` | — | ✅ đúng token | ✅ Pass |  |
| top :focus ring | -2px | -2px | — | ⚠ Figma chưa bind token | ✅ Pass |  |
| border-radius :focus ring | 4px<br>`radius/sm` | 4px<br>`var(--sa-radius-sm, 4px)` | — | ✅ đúng token | ✅ Pass |  |

### Ô _actions › Press md Icon left — ✅ Pass

Figma: `13707:215100` (_actions Button Group Press md Icon left) ↔ Code: `.sa-button-group--md .sa-button-group__item--icon-start:active` · Ghép bằng: suy từ CSS state + size · Độ chắc chắn: trung bình

| Thuộc tính | Figma (root) | Code | Chênh lệch | Token đúng? | Mức độ | Gợi ý sửa |
|---|---|---|---|---|---|---|
| background-color :active | #f4fff4<br>`surface/box` | #f4fff4<br>`var(--sa-surface-box, #f4fff4)` | — | ✅ đúng token | ✅ Pass |  |
| padding-left | 10px<br>`spacing/sm-plus` | 10px<br>`var(--sa-spacing-sm-plus, 10px)` | — | ✅ đúng token | ✅ Pass |  |
| height | 36px | 36px | — | ⚠ Figma chưa bind token | ✅ Pass |  |

## 3. Lỗi token/variable (Dev)

| Component | Selector / file | Thuộc tính | Đang viết | Loại | Token đúng cần dùng |
|---|---|---|---|---|---|
| Action Single lg / 2xs | `.sa-button-group__item--single (css:230) — không có rule :active riêng` | border-color :active (13707:212234 lg, 14926:567957 2xs) | `#dfe3e8` | Hard-code | `var(--sa-border-primary)` (`border/primary`) |

## 4. Góp ý cho Product Designer (Figma)

| Component | Thuộc tính | Giá trị trong Figma | Vấn đề | Đề xuất |
|---|---|---|---|---|
| Ô _actions › Default lg None | height | 40px | chưa bind token/style | bind `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò) |
| Ô _actions › Icon left lg (Segmented Icon + Text) | width | 20px | chưa bind token/style | bind `spacing/xl` (khác vai trò — cân nhắc thêm token đúng vai trò) |
| Orientation H lg | gap | 1px | chưa bind token/style | bind `spacing/hairline` |
| Split primary › Add Product | width | 40px | chưa bind token/style | bind `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò) |
| Split primary › Add Product | background-color | #047c3f | chưa bind token/style | bind `surface/primary-hover` |
| Split primary › Add Product | opacity | 0.3 | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |
| Action Single lg / 2xs | top | -3px | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |
| Nút xóa đơn lg Strong | width | 40px | chưa bind token/style | bind `spacing/4xl` (khác vai trò — cân nhắc thêm token đúng vai trò) |
| Nút xóa đơn lg Strong | background-color | #ff00000f | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |
| Nút xóa đơn lg Strong | background-color | #ff000014 | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |
| Ô _actions › Focus xs Icon left | top | -2px | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |
| Ô _actions › Press md Icon left | height | 36px | chưa bind token/style | [NOT FOUND] — cân nhắc thêm token hoặc đưa về thang |

<!-- AI bổ sung: token gate E đang được dùng, giá trị lệch thang, style detached, state/variant thiếu trong Figma -->

## 5. Không xác định được

<!-- AI bổ sung -->

## 6. Giả định đã dùng

<!-- AI bổ sung -->

## 7. Danh sách việc cần sửa (theo mức độ)

1. 🔴 Critical **Split Type=Group sm** — element: thiếu trong code → Bổ sung: INSTANCE button-main-system 5128:7887 (Ghost Border, xs, only rounded, arrow-left 16) ở đầu toolbar
2. 🔴 Critical **Split primary › Add Product** — background-color :hover + open toggle (6214:149294): #047c3f ≠ #047a3e (màu thương hiệu) → Thêm `:not([aria-expanded="true"])` vào rule hover toggle (css:302) hoặc nâng rule css:307 lên cùng/specificity cao hơn
3. 🔴 Critical **Sync/Fetch Full › ô Fetch Loading** — border-top-color: #048845 ≠ #dfe3e8 (màu thương hiệu) → Cho ô busy `z-index: 3` (như :focus-visible css:180) để ::before nằm trên viền nhóm
4. 🔴 Critical **Action Single lg / 2xs** — border-color :active (13707:212234 lg, 14926:567957 2xs): #048845 ≠ #dfe3e8 (màu thương hiệu) · hard-code → `.sa-button-group__item--single:active:not(:disabled) { box-shadow: inset 0 0 0 1px var(--sa-border-primary, #048845); }`
5. 🟠 Major **Split Filter lg Open=true › ô chevron** — transform: scaleY(-1) (-scale-y-100) ≠ none → Thêm `.sa-button-group__item[aria-expanded="true"] > .sa-button-group__img { transform: scaleY(-1); }` cho chevron Filter, hoặc đánh dấu [UNVERIFIED]
6. 🟠 Major **Split Type=Group sm** — width: −41.9px → `width: 286px`
