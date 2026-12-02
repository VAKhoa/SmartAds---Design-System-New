# UI QA vòng 1/2 — Button Group (Figma ↔ handoff native + website)

- **Người kiểm:** ui-qa-auditor (VERIFY, chỉ đọc) · **Ngày:** 01/12/2026 · **Skill:** `skills-source/ui-qa-figma-vs-code`
- **Figma:** `cRZ5kIi4kD6j9lh1dbh5mh`, chỉ trong subtree `11666:23704` và `6831:117605`; đọc live 01/12/2026, `whoami` = `info@smartads.tech` (gọi trước mọi lần đọc). 11 lượt gọi chỉ đọc: whoami 1 · get_design_context 9 (6879:5361, 14926:567961, 6538:37691, 12959:237174, 14926:567957, 13707:212234, 13707:215100, 12959:237171, 12959:237178) · get_screenshot 1 (14204:414919). Không ghi Figma.
- **Code:** `out/native/button-group.{css,html,js}` (sha256 trùng `source/checkpoint.json`) = `SDS-docs/website/src/lib/button-group/native/*` (diff rỗng); `public/button-group/assets/` = `out/assets/` (diff rỗng); `src/lib/button-group/inventory.json` = `source/inventory.json`.
- **Môi trường:** server tĩnh tạm trong scratchpad: handoff `http://127.0.0.1:4391/native/`, website build sẵn (`website/out/`, 01/12 15:33, mới hơn src 15:20) `http://127.0.0.1:4392/components/button-group/`. Built-in browser, viewport 1024×768, **DPR 1.25** (viền 1px đo ra 0.8px — so theo `src`). Font Public Sans 500/600 đã nạp. Không chạy `npm run build` (bản build sẵn mới hơn nguồn).
- **Dữ liệu so máy:** `qa/pairs.json` → `qa/compare-report.md`, `qa/result.json` (64 thuộc tính, 13 cặp component).

## Kết luận: **FAIL**

| Mức | Số | Ghi chú |
| --- | ---: | --- |
| Critical | 4 | 2 viền `border/primary` sai (ô đang tải, Action Single Press), 1 thiếu element (Button trong Type=Group), 1 màu hover+mở split primary |
| Major | 3 | chevron Filter Open không lật · độ rộng Type=Group lệch 42px (hệ quả Critical #3) · 97 ô `_actions` hiển thị như đã xác minh dù chỉ 28/125 có nguồn đọc |
| Minor | 4 | comment gate E thiếu ở 3 chỗ · hover đè lên ô đang tải · focus ring Action Single lệch 1px · 2xs focus |
| Điểm khớp giá trị (compare.mjs) | 90,6% | 58/64 |

Phần đúng (Pass) đáng ghi: kích thước, padding, gap, radius split lg 10 / md-sm-xs 8, typography 500/600 · 14/13 · line-height 1.2, Hover/Press/Focus/Disable ô Group (lg + mẫu md Press, xs Focus), focus icon `#1F1F1F`, ô toggle split primary 40px + viền trái `#36a06a`, Published, nút xóa Hover/Press/Disable/Weak/backgroud=true, shadow `Shadow/elevation-light/100`, 19 biến `--sa-*` đều tồn tại, gate A/B, fallback đúng giá trị Light. 88 ô `[UNVERIFIED]` hiển thị chữ ghi chú, không suy style (xác nhận trên website).

## 1. Lỗi Dev

| # | Mức | Vị trí (file:dòng) | Figma node | Figma | Code | Bằng chứng / gợi ý sửa |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | Critical | `button-group.css:89` (`.sa-button-group__item { z-index: 0 }`) + `:41-49` (`::after` nhóm z-index 2) + `:205-213` (`[aria-busy]::before`) | 14204:414919 (Full · Fetch Loading), `_border-on-surface` 14200:294066 | Viền 1px `border/primary` #048845 đủ 4 cạnh ô Fetch, bo tr/br 10 | Chỉ cạnh trái xanh; trên/phải/dưới là #dfe3e8 (viền nhóm phủ lên) | Ô có `z-index:0` tạo stacking context nên `::before` z 3 không vượt được `::after` z 2 của nhóm. Đã phóng 5× trên browser và so ảnh Figma. Sửa: cho `[aria-busy="true"]` `z-index: 3` (giống `:focus-visible` dòng 180). |
| C2 | Critical | `button-group.css:226-231` (không có rule `--single:active`) | 13707:212234 (Press lg), 14926:567957 (Press 2xs) | Viền 1px `border/primary` #048845, nền `surface/box` | Viền giữ #dfe3e8 (nền đúng #f4fff4) | Ô Group Press không đổi viền (13707:215100 đúng), riêng Action Single có. Sửa: `.sa-button-group__item--single:active:not(:disabled) { box-shadow: inset 0 0 0 1px var(--sa-border-primary, #048845); }`. md/sm/xs Press chưa đọc — nhiều khả năng cùng mẫu `[UNVERIFIED]`. |
| C3 | Critical (thiếu element; có chủ đích) | `button-group.html:59-61`, `website/src/lib/button-group/model.js:79-80` | 12959:179672, 12963:266644 (Split Type=Group sm) | Instance `button-main-system` 5128:7887 (Ghost Border, xs, only rounded, arrow-left 16) đầu thanh, gap 8 | Chỉ có comment HTML; ô ma trận website không hiện ghi chú nào; toolbar 244,1 vs 286 | Đúng nghi vấn #3 của builder. Quyết định "Tách riêng" cấm dùng `button-component.js`/CSS Button trong bàn giao, không cấm hiển thị. Cần Agent Core chọn: (a) hiện ghi chú nhìn thấy được trong ô ma trận/ví dụ (ví dụ `demo-note` "[Vị trí Button — xem component Button]") hoặc (b) chèn khung giữ chỗ 28×28 không định kiểu Button. Không để comment ẩn. |
| C4 | Critical theo luật (màu thương hiệu), mức cảm nhận thấp | `button-group.css:302-305` (specificity 0,4,0) thắng `:307-309` (0,3,0) | 6214:149294 (Hover Icon right, Dropdown=true) | Ô mở menu `component/button/split button/surface-hover` #047c3f | Hover thật trên ô đang mở: `linear-gradient(rgba(0,0,0,.1))` trên #048845 ≈ #047a3e | Đúng nghi vấn #1 của builder (đo bằng hover chuột thật, `:hover` = true). Website ma trận tránh được vì model.js:105-106 bỏ `data-preview-hover` khi mở, nhưng playground/ví dụ "Add products" vẫn lỗi. Sửa: thêm `:not([aria-expanded="true"])` vào selector dòng 302. |
| M1 | Major | `button-group.css:310` (lật chevron chỉ cho `--primary-toggle`), `model.js:84-87` | 6879:5361 (Split lg Open=true Filter) | Ô chevron nền #f7f7f8, chevron lật dọc (`-scale-y-100`), asset 10×6 khác | Nền #f7f7f8 đúng; chevron không lật (`transform: none`) | Variant này **chưa có trong design-reads** nhưng được hiển thị như đã xác minh. Sửa: lật `img` trong mọi toggle `[aria-expanded="true"]` có chevron, hoặc gắn `[UNVERIFIED]`. |
| M2 | Major (hệ quả C3) | — | 12959:179672 | 286×32 | 244,1×32 | Đóng khi xử lý C3. |
| M3 | Major (phạm vi xác minh) | `model.js:43-56` (`actions()` không bao giờ trả `unverified`) | `_actions Button Group` 6507:177807 | 28/125 variant có nguồn đọc (`design-reads.json`) | 125/125 vẽ như đã xác minh | Lấy mẫu 6 variant chưa đọc: 4 khớp, 1 sai (C2), 1 lệch 1px (m3). Cần đọc thêm state md/sm/xs + Action Single (ưu tiên Press/Focus) hoặc đánh dấu `[UNVERIFIED]` các ô chưa đọc giống cách làm với nút xóa/sync-fetch. |
| m1 | Minor (truy vết token) | `button-group.css:105` (`font: 500 …`), `:281` (`font-weight: 600 /* Brand/Body-xs/Semi */`), `:52`, `:54` (`--_bg-fs: 13px` không comment) | — | `typography/weight/Medium`, `typography/weight/Semi`, `typography/size/fs-xl` (gate E) | Literal đúng giá trị, thiếu tên variable gate E trong comment | Các literal gate E khác (14 tên) có comment đúng tên và giá trị (xem §3). |
| m2 | Minor | `button-group.css:169` (`:hover:not(:disabled)` 0,3,0) thắng `:201` (`[aria-busy]` 0,2,0) | 14204:414919 | Figma không có state hover khi đang tải | Rê chuột lên ô đang tải đổi nền sang #f7f7f8, mất nền `surface/box` | `[UNVERIFIED]` ý đồ thiết kế; đề xuất giữ nền tải khi hover (`:not([aria-busy="true"])`). |
| m3 | Ghi chú (≤1px) | `button-group.css:188` | 12959:237174 (Focus lg), 14926:567961 (Focus 2xs) | Vòng focus Action Single `inset -3px` đều 4 cạnh | `inset -2px -3px -2px -2px` (theo ô Group 11122:1232) | Lệch 1px trên/dưới/trái. Ô Group xs Focus (6538:37691) khớp. |

Nghi vấn #2 của builder: **không phải lỗi**. 120 là chiều rộng khung ngoài của variant Open=true (`flex-col items-end w-[120px]` chứa cụm split + `_dropdown-list-item`); cụm nút bên trong tự co ≈123 bằng Open=false 6879:4948 (123). Code 122,7 → Pass. Segmented lệch ≤1,7px (376→375,1; 229→227,4) là do render chữ trên 3–4 nhãn, mỗi ô ≤0,6px → Ghi chú.

## 2. [UNVERIFIED] và hiển thị ma trận website

- Model đếm lại trên 257 dòng inventory: **88** ô `[UNVERIFIED]` (nút xóa 58 · split 9 · split primary 4 · sync-fetch 17) + 3 helper (`_border-on-surface` 2, `_Internal/Slot` 1). Trên trang build: chọn bộ nút xóa trang 1 = 20 ghi chú `[UNVERIFIED]`, sync-fetch 17, split 9, split primary 4 — hiển thị bằng chữ `demo-note`, không có nút suy style. **PASS** cho yêu cầu này.
- Ngoại lệ: `_actions Button Group` (97 ô chưa đọc) và 6879:5361, 12963:266644 (split Open=true Filter lg / Group Open) hiển thị như đã xác minh → M1, M3.
- Không thấy raw Figma ID trong text hiển thị trang (quét regex `\d+:\d+` = 0).

## 3. Token

- 19 biến `var(--sa-*)` trong CSS đều có trong snapshot 02/11/2026, gate A (spacing/md, spacing/sm, radius md/lg/sm, border/primary, typography/family/display) hoặc B; fallback = giá trị Light. Không có `--bs-*` hay biến tự đặt ngoài `--_bg-*` nội bộ.
- Literal gate E có comment, đối chiếu `token-index.mjs name`: `component/button group/group-text` #3c4043 · `group-icon-default` #3c3c3c · `surface/neutral-white` #ffffff · `surface/primary-default` #f7f7f8 · `border/gray-stronger` #dfe3e8 · `text/primary-green` #048845 · `text/disable` #cbcfd3 · `text/on-primary-black-weak` #3c4043 · `text/primary-white` #ffffff · `split button/opacity-line` #36a06a · `split button/surface-hover` #047c3f · `component/icon/common/secondary-black (main)` #1f1f1f · `typography/size/fs-2xl` 14 · `fs-xl` 13 — **tên và giá trị đúng** (theo quyết định Agent Core 01/12: giữ literal + comment, không tính lỗi). Thiếu comment: m1.
- Literal không bind trong Figma (đúng là literal): nút xóa rgba(255,0,0,.06/.08/.32), opacity 0.3, gap 1px, inset vòng focus.
- `color/opacity/black/10` (Primitives) dùng trực tiếp trong component vì Figma bind như vậy — góp ý Designer bên dưới, không phải lỗi Dev.

## 4. Góp ý Designer (mới, bổ sung cho `source/designer-feedback.md`; không sửa Figma)

| # | Vấn đề | Node | Đề xuất |
| --- | --- | --- | --- |
| 5 | `Size=lg, Open=true, Type=Filter` đặt khung cố định `w-[120px]` nhỏ hơn cụm nút bên trong (≈123px, `items-end`) → metadata báo 120 gây hiểu nhầm, cụm nút tràn khung | 6879:5361 | Để khung hug nội dung (hoặc ≥123). |
| 6 | Filter đổi asset chevron giữa state: Open=false `icon-chevron` 20 hai màu (#9EA1A5/#828282), Open=true icon 10×6 một màu lật dọc | 6879:4948 so với 6879:5361 | Dùng một asset, chỉ lật khi mở (giống mục 4 cũ). |
| 7 | Mô tả component `_split-button-group` ghi "Tại sao không dùng cho Filter?" nhưng set vẫn có `Type=Filter` (8 variant) | 6864:20051 | Thống nhất: bỏ Type=Filter hoặc sửa mô tả. |
| 8 | Hình học vòng focus không đồng nhất: ô Group `inset -2/-3/-2/-2`, Action Single `inset -3` đều | 11122:1232 so với 12959:237175, 14926:567962 | Chọn một quy tắc focus ring cho cả set. |
| 9 | Press chỉ Action Single đổi viền sang `border/primary`; ô Group Press giữ divider xám | 13707:212234, 14926:567957 so với 13707:215100 | Xác nhận ý đồ; nếu đúng, ghi vào mô tả component. |
| 10 | Split primary Hover Icon right bind token Primitives `color/opacity/black/10` trực tiếp cho stateLayer | 6214:149287 | Đưa về token Alias/component (tier). |
| 11 | Nút xóa Hover hiện sẵn tooltip "Xóa toàn bộ dữ liệu sản phẩm" dù `Tooltip=false` | 9001:26818 | Ẩn tooltip ở variant Tooltip=false. |

## 5. Không xác định được

- Action Single Press md/sm/xs, Group Focus md/sm, mọi state 2xs ngoài Focus/Press: chưa đọc (lấy mẫu có chọn lọc).
- Tên variable bind cho icon nút xóa Hover (#E33E32) — chỉ suy từ asset; code dùng `component/icon/common/danger` cùng giá trị.
- Màu chevron Filter Open=true (asset tạm của MCP, không tải).
- Split Group Open=true (12963:266644): nền ô "…" khi mở chưa đọc.
- Chuyển động spinner, dark mode (ngoài phạm vi D9).

## 6. Giả định

- Ghép cặp theo `data-figma-node` (độ chắc chắn cao) cho mẫu handoff; ô ma trận website theo tổ hợp property trong `inventory.json`.
- DPR 1.25: so viền theo giá trị viết (`src`), không báo lệch 0,2px.
- C4 xếp Critical theo bảng mức độ của skill (màu thương hiệu sai giá trị/token); độ lệch cảm nhận chỉ ~1 mức kênh G.
- C3 xếp Critical theo luật "thiếu element", dù là quyết định có chủ đích — cần quyết định của Agent Core/người dùng.
- File vai trò ghi thư mục báo cáo `SDS-workspace/qa-reports/…`; brief của Agent Core chỉ định `ui-builds/2026-12-button-group/qa/` — làm theo brief.

## 7. Lệnh / công cụ đã chạy

- Figma MCP (chỉ đọc): `whoami`, `get_design_context` ×9 node, `get_screenshot` 14204:414919.
- `node skills-source/ui-qa-figma-vs-code/scripts/token-index.mjs css|name|style …` (19 biến CSS, 19 tên gate E, `Brand/Body-xs/Semi`, `Shadow/elevation-light/100`).
- `diff`/`sha256sum`: handoff ↔ website native, assets, inventory.
- Node (scratchpad): import `website/src/lib/button-group/model.js`, render 257 dòng → đếm 88 `[UNVERIFIED]`.
- Built-in browser: `extract-computed.js` (`__uiqa.env`), đo computed, hover thật lên toggle split primary đang mở, phóng 5× ô Fetch Loading (đã hoàn tác), đổi bộ lọc ma trận website, đọc network (asset/font 200; 404 chỉ ở RSC prefetch `__next.$d$…` do server tĩnh tạm không map — không thuộc component).
- `node skills-source/ui-qa-figma-vs-code/scripts/compare.mjs qa/pairs.json --out qa/compare-report.md --json qa/result.json`.

## 8. Việc cho vòng 2

Sửa C1, C2, C4, M1, m1 (Dev); Agent Core quyết C3 (+M2) và M3 (đọc thêm Figma hay gắn `[UNVERIFIED]`); website-builder rebuild sau khi handoff đổi (bản copy native phải đồng bộ lại).
