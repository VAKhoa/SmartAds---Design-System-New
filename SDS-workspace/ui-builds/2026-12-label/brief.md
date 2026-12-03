# Label — Figma → component và website docs

- **Thư mục task:** `SDS-workspace/ui-builds/2026-12-label/`
- **Ngày / người giao:** 03/12/2026 · người dùng → Agent Core → components-handler
- **Trạng thái:** đang làm — giai đoạn 1 (nguồn + spec + native handoff + bài Markdown) xong, chờ kiểm; website (giai đoạn 2) chưa làm
- **Người làm / người kiểm:** components-handler (nguồn, handoff, bài) · website-builder (website, giai đoạn 2) · ui-qa-auditor + rules-verifier (kiểm)

## Lời duyệt của người dùng (nguyên văn, 03/12/2026)

> "Xử lý cho tôi component Label tạo ra mới trên sidebar @SmartAds - SDS/CLAUDE.md @SmartAds - SDS/SDS-docs/website/ https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5991-56758&m=dev"

Câu trả lời xác nhận:
- Phạm vi: "Đủ 5 bộ, 1 trang".
- Sidebar: "Sau Input" (website-builder làm).
- Nhúng (nguyên văn): "Dùng Avatar có sẵn, Badge tôi sẽ build component sau tạm có thể để tạm badge draft nhưng phải ghi nhớ về sau khi có badge từ component của tôi thì phải nhắc tôi và thay thế nó đúng với component. Avatar đã có trang và code nên nhúng lại (mỗi thành phần một phần tử, không chép khung trạng thái). Badge chưa có trang nên vẽ tối thiểu trong CSS của Label, ghi rõ là tạm."

## Mục tiêu

Component Label cho website docs SDS: một trang, năm mục cho năm bộ Figma, theo khung bài Alert (Playground → Biến thể/Thuộc tính Figma/Ví dụ thực tế → Cấu tạo & token → Hướng dẫn dùng → Trợ năng). Giai đoạn 1: nguồn, spec, code bàn giao HTML/CSS/JS thuần, bài Markdown. Giai đoạn 2: website-builder dựng trang và mục sidebar (sau Input) từ nguồn này.

## Nguồn Figma

| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5991-56758&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 5991:56758 | frame `Body` chứa 5 bộ: `primitive-label` 5990:62069 · `_content-label` 5991:56782 · `_count-character` 6011:112726 · `_hint-text` 5999:137736 · `_password-strength` 6002:108383 (+ 5 frame `Note`) | 03/12/2026 | đã kiểm (Agent Core 03/12/2026; components-handler gọi lại 03/12/2026) |

Quyền: **chỉ đọc** subtree trên (node con được đọc); không quét toàn file, không ghi Figma. Avatar không đọc lại Figma: dùng code bài Avatar (chỉ đọc). Badge không đọc component Badge riêng (chỉ thông số instance trong subtree).

## Nguồn token SDS

Snapshot `SDS-docs/tokens/generated/tokens.json` (meta.readDate 03/12/2026). Tên CSS theo `SDS-docs/scripts/css-name.mjs`. Bảng bind: `source/token-map.json` (32 variable: A 5 · B 12 · E 15).

## Phân công và quyền ghi

- **components-handler:** sở hữu `source/`, `out/`, `tools/` của task và `SDS-docs/content/pages/components/label.md`. Không sửa `SDS-docs/website/**`, bài Markdown khác, code Avatar gốc, token/snapshot/rename-map, Figma, `_knowledge`, task folder khác.
- **website-builder:** sở hữu `SDS-docs/website/` (route, sidebar “sau Input”, data, assets, tests, README) cho Label ở giai đoạn 2; dùng nguồn trong `source/` + `out/`. Không sửa Markdown hay native handoff của components-handler. Được ghi ảnh/ghi chú tự kiểm vào `out/website-check/`; không ghi chỗ khác trong `out/`.
- **ui-qa-auditor + rules-verifier:** chỉ đọc nguồn/implementation; chỉ ghi vào `qa/` của task.
- **Agent Core:** điều phối, tổng hợp quyết định cần người dùng.
- **Không commit / push / deploy.**

## Được sửa / KHÔNG được sửa

Được sửa: thư mục task này; `SDS-docs/content/pages/components/label.md` (tạo mới, `status: draft`).
Không được sửa: `SDS-docs/website/**` (trừ website-builder ở giai đoạn 2), mọi bài Markdown khác, code Avatar gốc, token/snapshot/rename-map, `_knowledge`, Figma, task folder khác.

## Đầu ra

- `source/`: `inventory.json`, `design-reads.json`, `spec.md`, `token-map.json`, `bound-variables.json`, `verification-status.json`, `designer-feedback.md`, `checkpoint.json`, `asset-map.json`, `avatar-slot.json`, `figma/metadata-5991-56758.xml`, `screenshots/*.png`, `asset-evidence/*.svg` (35 SVG gốc theo tên biến MCP).
- `out/`: `native/label.{css,html,js}`, `native/avatar.css` (sinh từ bài Avatar), `native/index.html`, `native/demo.css`, `assets/` (29 SVG + `avatar.png`), `fonts/public-sans/` (400, 500, 600, 700, OFL), `README.md` (có “Yêu cầu cho website-builder”).
- `tools/`: `parse-inventory.mjs`, `token-gate.mjs`, `build-avatar-slot.mjs`, `build-html.mjs` (sinh `label.html`, `index.html`, `verification-status.json`).
- `SDS-docs/content/pages/components/label.md`.

## Điều kiện hoàn tất

- [x] check-tokens chạy và phân loại: 104 phát hiện (exit 1), không allowlist (tiền lệ Alert/Button Group): `label.css` 51 HARDCODED (gate E: 30 màu `text/*`, 21 cỡ chữ `typography/size/*`) · `avatar.css` 40 (38 UNKNOWN-VAR biến nội bộ `--sa-avatar-*` của Avatar, 2 NOT-IN-TOKEN gradient Avatar đã `needs-value` ở bài Avatar) · `demo.css` 13 (khung demo)
- [ ] ui-qa-auditor + rules-verifier PASS
- [ ] website-builder dựng trang (kể cả sidebar sau Input), build/tests PASS
- [ ] Thay Badge TẠM bằng component Badge khi có (mục dưới)

## Đề xuất chờ duyệt

- Chữ `alt` icon mục mật khẩu (Đạt / Chưa đạt / Chưa kiểm tra) và icon `_hint-text` (Lỗi / Cảnh báo / Thành công).
- Bọc icon thông tin bằng `<button aria-label>` khi gắn Tooltip thật (Tooltip ngoài phạm vi).
- Độ rộng cố định của Figma chuyển thành fluid; mục mật khẩu được xuống dòng khi hẹp.
- Lỗi đặt tên/thiết kế cho Designer: `source/designer-feedback.md` (25 mục, gồm `Weigh`, `Sucess`, `icon/componet`, `Brand/Tini/Regular`, màu icon/chữ lệch ở `_password-strength`).

## Chưa xác minh / needs-value

Xem `source/spec.md` §8: verification read 72 · suy luận 0 · `[UNVERIFIED]` 0 (ở cấp variant). `[UNVERIFIED]` tên gốc boolean, ý nghĩa `Error`/`Confirm`, ý nghĩa Dot. `needs-value`: ngưỡng màu `_count-character`, quy tắc chấm level mật khẩu, nội dung tooltip. `[NOT FOUND]`: hành vi Switch Account.

## Còn treo

### Việc nhắc lại: thay Badge tạm

Lời người dùng (nguyên văn, 03/12/2026): "Badge tôi sẽ build component sau tạm có thể để tạm badge draft nhưng phải ghi nhớ về sau khi có badge từ component của tôi thì phải nhắc tôi và thay thế nó đúng với component."

**Khi component Badge của SDS có code: Agent Core nhắc người dùng và giao components-handler thay Badge TẠM.** Badge TẠM = `<span class="sa-label__badge sa-label__badge--draft …">`, CSS ở khối “Badge TẠM” cuối `out/native/label.css` (ghi “TẠM – thay bằng component Badge khi có”). Vị trí dùng:

1. `primitive-label` md/sm/xs — “Beta”, `--draft-sm` (20 variant có boolean `tag`: 12 dùng bản sm).
2. `primitive-label` lg/xl — “Beta”, `--draft-lg` (8 variant).
3. `_content-label` tiêu đề (Default, Dot Default, Title & Badge, Sub & Badge) — “Beta”, `--draft-sm`.
4. `_content-label` tên avatar (Avatar Default/Avatar image lg, md, Switch Account) — “Beta”, `--draft-sm`.
5. `_content-label` Title & Badge — “Campaign”, `--draft-tag --draft-warning`.
6. `_content-label` Sub & Badge — “Transaction”, `--draft-tag` (+ System `--draft-danger`, Campaign/Creative `--draft-warning` khi bật boolean).

File cần sửa khi thay: `out/native/label.css`, `tools/build-html.mjs` (hàm `badge()`) → chạy lại sinh `label.html`/`index.html`, `SDS-docs/content/pages/components/label.md`, `source/spec.md` §9, và website (giai đoạn 2). Chi tiết thông số: `source/spec.md` §9.

### Khác

- Chờ ui-qa-auditor + rules-verifier; chờ website-builder giai đoạn 2.
- Câu hỏi Designer: designer-feedback #9–#11, #15, #16, #21.

## Nhật ký kiểm

- 03/12/2026 · components-handler tự kiểm (không thay verifier): whoami = info@smartads.tech; 17 lượt gọi Figma chỉ đọc (whoami 1, get_metadata 3, get_design_context 10, get_screenshot 3), 0 ghi. Avatar: code bài Avatar dùng state bằng CSS trên một phần tử (`:focus-visible`, `[aria-disabled]`, `:disabled`), không có khung trạng thái chép → nhúng lại được. Browser local `http://127.0.0.1:4392/native/` (index + label.html): font 400/500/600/700 loaded, 0 lỗi console, 0 HTTP 4xx, 0 ảnh hỏng; 72/72 mẫu: chiều cao lệch ≤ 1px; độ rộng bộ cố định khớp; primitive-label (20) và `_count-character` (12) hẹp hơn metadata 1.2–2.5px vì Figma làm tròn lên từng khối chữ (đối chiếu get_metadata hai variant: mỗi khối chữ lệch < 1px). 6 avatar đều là một phần tử `.sa-avatar` (con chỉ `__initials` hoặc `__image`, 0 avatar lồng), 32 badge đều một phần tử không có con, đều có class `--draft`. Đếm ký tự: gõ 14 ký tự → hiện 14. `setPasswordStrength`: 8 trạng thái đúng vạch/màu/icon, cao 178.8 (Figma 179). Grep `\d+:\d+` trên `out/native/*.html|css`: 0; DOM label.html: 0. check-tokens: 104 phát hiện (phân loại ở trên).
