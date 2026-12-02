# UI QA vòng 2/2 (cuối) — Button Group

- **Người kiểm:** ui-qa-auditor (VERIFY, chỉ đọc) · **Ngày:** 01/12/2026 · Vòng trước: `qa/ui-qa-round1.md`
- **Lời duyệt người dùng (qua Agent Core, 01/12):** Split Group = "Chèn nút Button có sẵn"; ô chưa đọc = "A. Gắn nhãn, không đọc thêm".
- **Code kiểm:** `out/native/button-group.css` (sha256 af52db00…), `button-group.html` (ba0ec161…), `button-group.js` (không đổi, 5cb1dd10…), mới `button-slot.css` (cbd74f43…), `button-slot.html` (39624c74…). Bản trong `SDS-docs/website/src/lib/button-group/native/` trùng byte cả 5 file; `verification-status.json` có ở cả `source/` và website. Website build `out/components/button-group/index.html` 16:08 (mới hơn `model.js` 16:02).
- **Figma:** đọc lại 1 lượt sau `whoami` = info@smartads.tech: `get_metadata` 12959:179672 (xác nhận Button 32×32). Không ghi Figma.
- **Môi trường:** server tĩnh tạm (đã tắt) — handoff `127.0.0.1:4391/native/`, website `127.0.0.1:4392/components/button-group/`; built-in browser, DPR 1.25.

## Kết luận: **PASS**

Không còn Critical/Major. Còn 1 Minor mở từ vòng 1 (không nằm trong danh sách sửa) và vài ghi chú.

## 1. Đối chiếu các lỗi vòng 1

| # | Vòng 1 | Kết quả vòng 2 | Bằng chứng |
| --- | --- | --- | --- |
| C1 | Viền ô đang tải chỉ còn cạnh trái | **Đã sửa** | `button-group.css:202-213` thêm `z-index: 3`. Browser: `z-index` 3, `::before` #048845; phóng 2,5× thấy viền xanh đủ 4 cạnh, bo phải — khớp ảnh Figma 14204:414919. Website ma trận cùng giá trị. |
| C2 | Action Single Press không đổi viền | **Đã sửa** | `css:236` `.--single:active:not(:disabled) { box-shadow: inset 0 0 0 1px var(--sa-border-primary, #048845) }` — đúng token. Website ma trận (data-preview-active) 5 size lg/md/sm/xs/2xs: viền `rgb(4,136,69)`, nền #f4fff4. md/sm/xs mang nhãn "Suy từ…" (đúng trạng thái inferred). |
| C3 | Split Type=Group thiếu Button | **Đã sửa** | `button-group.html:59-62` chèn markup Button 5128:7887 + `button-slot.css`. Nút 32×32 (Figma metadata 12959:179550 = 32×32 tại x 0); asset `/figma/button/asset-10.svg` 200. Website ma trận: 2 ô Group đều có nút 32×32. |
| M2 | Toolbar 244 vs 286 | **Đã sửa** (ghi chú) | 284,1 vs 286: hai cụm 135,4 / 100,6 vs Figma 137 / 101 — lệch do render chữ ≤1px mỗi ô. |
| C4 | Hover lên ô mở split primary sai màu | **Đã sửa** | `css:308` thêm `:not([aria-expanded="true"])`. Hover chuột thật (`:hover` = true, `aria-expanded` = true): nền #047c3f, không còn gradient. Website: gắn `data-preview-hover` lên ô mở → #047c3f. |
| M1 | Chevron Filter mở không lật | **Đã sửa** | `css:317` `[aria-expanded="true"] > .sa-button-group__img { transform: scaleY(-1) }`. Handoff và website: `matrix(1,0,0,-1,0,0)`, nền #f7f7f8. Ô 6879:5361 mang nhãn suy ra (xem ghi chú N2). |
| M3 | 97 ô `_actions` hiển thị như đã xác minh | **Đã sửa** | Website: toàn bộ 257 ô — 106 nhãn `demo-source-tag` "Suy từ biến thể cùng bộ, chưa đối chiếu Figma" (actions 91 · segmented 7 · orientation 6 · split 2), 88 ghi chú `[UNVERIFIED]` (nút xóa 58 · sync 17 · split 9 · primary 4). Khớp từng bộ với `verification-status.json` (read 60 / inferred 106 / unverified 88 / helper 3). `model.js:179-184` ném lỗi build nếu trạng thái và mẫu lệch nhau; nhãn chỉ ở ma trận, không vào mã sao chép (`model.js:189-190`). |
| m1 | Thiếu comment token gate E | **Đã sửa** | `css:51,52,54` ghi `typography/size/fs-xl`; `css:105` `typography/weight/Medium`; `css:287` `typography/weight/Semi` — tên và giá trị đúng. |
| m3 | Vòng focus Action Single -2/-3/-2/-2 | **Đã sửa** | `css:238` `.--single:focus-visible::after { inset: -3px }`. Website 5 size: -3px cả 4 cạnh, khớp 12959:237174, 14926:567961. |
| m2 | Hover đè lên ô đang tải | **Còn mở (Minor, không trong danh sách sửa)** | `css:169` (`:hover:not(:disabled)`, 0,3,0) vẫn thắng `css:202` (`[aria-busy]`, 0,2,0): rê chuột lên ô đang tải đổi nền sang #f7f7f8. Figma không có state này `[UNVERIFIED]`. Đề xuất: thêm `:not([aria-busy="true"])` vào rule hover. |

## 2. Bảng còn lại

| # | Mức | Vị trí | Figma | Figma ↔ code | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| m2 | Minor | `button-group.css:169` vs `:202` | 14204:414919 | không có state hover-khi-tải ↔ nền đổi #f7f7f8 khi hover | Chờ Designer/Agent Core quyết, không chặn PASS. |
| N1 | Ghi chú | `button-group.html:61-74` | 12959:179672 | 286 ↔ 284,1 | Render chữ, ≤1px mỗi ô. |
| N2 | Ghi chú | `verification-status.json` → `6879:5361` | 6879:5361 | status `inferred` | Vòng 1 auditor đã đọc design context node này (nền #f7f7f8, chevron lật); giờ code khớp → có thể nâng lên `read`. Không phải lỗi hiển thị. |
| N3 | Ghi chú / Designer | `css:317` lật asset `chevron-20` 2 màu | 6879:5361 | Figma đổi sang icon 10×6 một màu rồi lật ↔ code lật asset 2 màu | Đã có trong góp ý Designer #6 (vòng 1); màu chevron Open `[UNVERIFIED]`. |
| N4 | Ghi chú | `button-slot.css` | 5128:7887 | — | CSS sinh từ renderer Button, khai báo lại một số `--sa-*` (giá trị rgba) trong phạm vi `.sa-button`; thuộc component Button, không ảnh hưởng ô Button Group. Phạm vi "Tách riêng" được người dùng nới cho riêng recipe này. |

## 3. Không có lỗi mới

Đã soát các rule mới đổi về specificity/thứ tự: `[aria-busy]` z 3 không đè vòng focus ô bên cạnh (ô cuối nhóm); `.--single:active` không ảnh hưởng nút xóa; `[aria-expanded] > img` chỉ trúng chevron Filter và chevron split primary (ô "…" dùng `span` mask, không bị lật); rule 313 (mở) thắng hover chung 169 và rule `:is(:hover…)` 300 nhờ đứng sau cùng specificity. Asset/font website trả 200; 404 chỉ ở RSC prefetch của server tĩnh tạm.

## 4. Lệnh / công cụ

- `sha256sum`, `cmp` handoff ↔ website (5 file trùng byte); đọc `verification-status.json` (`counts`, `bySet`, trạng thái từng ID).
- Figma: `whoami`, `get_metadata` 12959:179672.
- Built-in browser: computed style, hover chuột thật lên toggle đang mở (qua ref), phóng ô Fetch Loading (đã hoàn tác), duyệt 11 trang ma trận website và từng bộ, bật `data-preview-*` tạm trên ô ma trận rồi gỡ.
- Không chạy `npm run build` / Playwright (website-builder báo 75 pass / 3 fail cũ không liên quan — chưa kiểm lại `[UNVERIFIED]`).
