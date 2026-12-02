# Alert — Figma → component và website docs

- **Thư mục task:** `SDS-workspace/ui-builds/2026-12-alert/`
- **Ngày / người giao:** 02/12/2026 · người dùng → Agent Core → components-handler
- **Trạng thái:** đang làm — giai đoạn 1 (nguồn + spec + native handoff + bài Markdown) xong, chờ kiểm; website chưa làm
- **Người làm / người kiểm:** components-handler (nguồn, handoff, bài) · website-builder (website, giai đoạn 2) · ui-qa-auditor + rules-verifier (kiểm)

## Lời duyệt của người dùng (nguyên văn, 02/12/2026)

> "https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11799-50007&m=dev Xử lý tiếp các thành phần alert này của tôi nhé nếu sidebar menu chưa có thì tạo thêm @AGENTS.md @SDS-docs/website/"

Xác nhận: "1 trang Alert, 4 mục" · "Có, làm đủ 4 bộ" (kể cả `_notification-alert`) · "JS tự đóng + thanh tiến trình" (toast) · "Chat + kiểm sâu".

## Mục tiêu

Component Alert cho website docs SDS: một trang, bốn mục cho bốn bộ Figma, theo khung bài Button Group (Playground → Biến thể/Thuộc tính Figma/Ví dụ thực tế → Cấu tạo & token → Hướng dẫn dùng → Trợ năng). Giai đoạn 1: nguồn, spec, code bàn giao HTML/CSS/JS thuần, bài Markdown. Giai đoạn 2: website-builder dựng website (kể cả mục sidebar nếu chưa có) từ nguồn này.

## Nguồn Figma

| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11799-50007&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 11799:50007 | frame `body` chứa 4 bộ: `alert-plain-inline` 5747:108768 · `toast-alert` 5652:54036 · `inline-alert` 2219:6598 · `_notification-alert` 14478:315231 | 02/12/2026 | đã kiểm (Agent Core 02/12/2026; components-handler gọi lại 02/12/2026) |

Quyền: **chỉ đọc** subtree trên (node con được đọc); không quét toàn file, không ghi Figma. Instance Button bên trong được đối chiếu bằng `button-source.json` của task Button (chỉ đọc), không đọc thêm node Figma ngoài subtree.

## Nguồn token SDS

Snapshot `SDS-docs/tokens/generated/tokens.json` (meta.readDate 02/11/2026). Tên CSS theo `SDS-docs/scripts/css-name.mjs`. Bảng bind: `source/token-map.json` (49 variable: A 9 · B 20 · E 15 · không có trong snapshot 5).

## Phân công và quyền ghi

- **components-handler:** sở hữu `source/`, `out/`, `tools/` của task và `SDS-docs/content/pages/components/alert.md`. Không sửa `SDS-docs/website/**`, bài Markdown khác, token/snapshot/rename-map, Figma, `_knowledge`, task folder khác.
- **website-builder:** sở hữu `SDS-docs/website/` (route, sidebar, data, assets, tests, README) cho Alert ở giai đoạn 2; dùng nguồn trong `source/` + `out/`. Không sửa Markdown hay native handoff của components-handler. Được ghi ảnh/ghi chú tự kiểm vào `out/website-check/`; không ghi chỗ khác trong `out/`.
- **ui-qa-auditor + rules-verifier:** chỉ đọc nguồn/implementation; chỉ ghi vào `qa/` của task. Kiểm sâu.
- **Agent Core:** điều phối, tổng hợp quyết định cần người dùng.
- **Không commit / push / deploy.**

## Được sửa / KHÔNG được sửa

Được sửa: thư mục task này; `SDS-docs/content/pages/components/alert.md` (tạo mới, `status: draft`).
Không được sửa: `SDS-docs/website/**` (trừ website-builder ở giai đoạn 2), mọi bài Markdown khác, token/snapshot/rename-map, `_knowledge`, Figma, task folder khác.

## Đầu ra

- `source/`: `inventory.json`, `design-reads.json`, `spec.md`, `token-map.json`, `bound-variables.json`, `verification-status.json`, `designer-feedback.md`, `checkpoint.json`, `token-scan.json`, `button-slot.json`, `figma/metadata-11799-50007.xml`, `screenshots/*.png`, `asset-evidence/*.svg`.
- `out/`: `native/alert.{css,html,js}`, `native/button-slot.{css,html}`, `native/index.html`, `native/demo.css`, `assets/*.svg` (14), `fonts/public-sans/` (400, 500, 600, OFL), `README.md`.
- `tools/`: `parse-inventory.mjs`, `token-gate.mjs`, `build-button-slot.mjs`, `build-html.mjs` (sinh `alert.html`, `index.html`, `verification-status.json`).
- `SDS-docs/content/pages/components/alert.md`.

## Điều kiện hoàn tất

- [x] check-tokens chạy và phân loại: 104 phát hiện, không allowlist (theo tiền lệ Button Group: giữ literal + comment cho token gate E) — 21 `alert.css` (14 màu gate E, 1 cỡ chữ gate E, 2 vòng focus đề xuất, 4 rgba của style shadow) · 62 `button-slot.css` (CSS component Button do renderer sinh) · 21 `demo.css` (khung demo)
- [ ] ui-qa-auditor + rules-verifier PASS
- [ ] website-builder dựng trang (kể cả sidebar), build/tests PASS

## Đề xuất chờ duyệt

- Vòng focus `0 0 0 3px #8CC8A9` cho nút đóng và khung danh sách cuộn — Button Close focus chưa có nguồn.
- Thời lượng mờ dần 200 ms, easing `linear`, vùng toast cách mép 16px, z-index 1000 — `needs-value`, người dùng cho dùng tạm, giữ nhãn chưa duyệt (02/12/2026).
- Thanh cuộn native thay `_primitive-scrollBar` trong Requirement Info.
- Lỗi đặt tên/thiết kế cho Designer: `source/designer-feedback.md` (20 mục, gồm `Sucess`, `Waring`, `alt_sucess`, `alt_waring`, `Retangle`, `Mesage`, `Alter`).

## Chưa xác minh / needs-value

Xem `source/spec.md` §6 và `source/verification-status.json` (read 56 · suy từ biến thể cùng bộ 57 · `[UNVERIFIED]` 4).

## Câu hỏi chờ quyết

Đã trả lời 02/12/2026 (xem nhật ký). Còn: chevron Requirement Info chờ Designer (designer-feedback #21).

## Nhật ký kiểm

- 02/12/2026 · components-handler tự kiểm (không thay verifier): whoami = info@smartads.tech; 34 lượt gọi Figma chỉ đọc. Browser local `http://127.0.0.1:4391/native/` — font 400/500/600 nạp, 0 lỗi console, 0 HTTP 4xx, 0 ảnh hỏng; 113/113 mẫu vẽ được lệch ≤ 1px so với metadata (4 ô [UNVERIFIED] ghi chú); toast tự đóng ở 5007 ms; hover giữ toast > 6 s rồi đóng đúng phần còn lại; focusin/focusout tạm dừng/chạy tiếp; Esc đóng (reason=escape) và chuyển focus sang toast còn lại; Dismiss đóng; Error `role=alert`, khác `role=status`; reduced-motion: rule CSS có, JS gỡ ngay; khoảng cách toast 8px. Giới hạn: pane trình duyệt chạy nền nên không đo được độ khớp hình ảnh thanh tiến trình với hẹn giờ. check-tokens: 104 phát hiện (exit 1), phân loại ở trên.
- 02/12/2026 · Người dùng trả lời 4 câu hỏi (nguyên văn): (1) Toast Interactive "Không tự đóng" — Single/Multi line vẫn 5000 ms; (2) chevron Requirement Info "Không, chờ Designer" — tĩnh, [NOT FOUND]; (3) 200 ms / linear / 16px / z-index 1000 "Dùng tạm, giữ nhãn chưa duyệt"; (4) "1 Playground, có bộ chọn 4 bộ" — ghi ở out/README.md cho website-builder. components-handler sửa `alert.js` (Interactive mặc định duration 0), `tools/build-html.mjs` → `alert.html`/`index.html` (`data-sa-toast-duration="0"` cho Interactive), `spec.md` §3/§5/§8, `designer-feedback.md` #17 sửa + #21 mới, `out/README.md`, bài `alert.md`. Tự kiểm browser: sau 6 s, Single Sucess và Multi Error đã đóng, 4 toast Interactive vẫn mở; Interactive không có thuộc tính → JS đặt duration 0; thanh tiến trình Interactive display none, Single block; Dismiss (reason=dismiss) và Esc (reason=escape) đóng; 0 lỗi console, 0 HTTP 4xx, 0 ảnh hỏng.
- 02/12/2026 · **Sửa cách nhúng nút Button** — Người dùng báo lỗi nguyên văn (02/12/2026): "Tại sao bạn luôn làm sai cái này vậy, các action interaction hover click, press,... sao lại hiển thị bên cạnh mà không lồng action của button vào ?" — phạm vi chọn: "Alert + Button Group" (trang Button gốc và website/src/lib/button-component.js giữ nguyên). components-handler: mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`. Đồng thời bỏ mọi ID Figma khỏi `out/native/*.html|css` (`data-figma-node`, comment). Tự kiểm browser `http://127.0.0.1:4391/native/`: 40 nút, mỗi nút chỉ có con `sa-button__label`, 0 `.sa-button-frame`; nút Error Tint thật: Default nền trong suốt → hover nền #FCECEB + viền #F6C3BF → :active viền #E33E32 → Tab focus-visible vòng 3px #8CC8A9 → disabled opacity 0.3; Secondary Gray hover lớp phủ 2%; 113/113 mẫu lệch ≤ 1px; 0 lỗi console/4xx; 0 chuỗi dạng số:số trong DOM và `out/native/*.html|css`. check-tokens: 87 phát hiện (alert.css 21 · button-slot.css 45 · demo.css 21).
