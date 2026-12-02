# Button Group — Figma → component và website docs

- **Thư mục task:** `SDS-workspace/ui-builds/2026-12-button-group/`
- **Ngày / người giao:** 01/12/2026 · người dùng → Agent Core → components-handler
- **Trạng thái:** đang làm — giai đoạn 1 (nguồn + spec + bài Markdown + handoff) xong, chờ kiểm; website chưa làm
- **Người làm / người kiểm:** components-handler (nguồn, handoff, bài) · website-builder (website) · ui-qa-auditor + rules-verifier (kiểm)

## Lời duyệt của người dùng (nguyên văn, 01/12/2026)

> "Tôi cần thực hiện tiếp tục build FE component lên SDS-docs/website/ component Button Group. Button Group Primitive: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11666-23704&m=dev. Các thành phần: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6831-117605&m=dev"

Xác nhận: "Theo khung Button" · "Tách riêng" (Button Group có CSS/JS độc lập hoàn toàn, KHÔNG dùng lại `website/src/lib/button-component.js`) · "Chat + kiểm sâu".

## Mục tiêu

Component Button Group cho website docs SDS, theo khung bài Button (Playground → Biến thể/Thuộc tính Figma/Ví dụ thực tế → Cấu tạo & token → Hướng dẫn dùng Do/Don't → Trợ năng). Giai đoạn 1: nguồn, spec, bài Markdown, handoff native. Giai đoạn 2: website-builder dựng website từ nguồn này.

## Nguồn Figma

| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11666-23704&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 11666:23704 | Button Group Primitive | 01/12/2026 | đã kiểm (01/12/2026) |
| 2 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6831-117605&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 6831:117605 | Các thành phần Button Group | 01/12/2026 | đã kiểm (01/12/2026) |

Quyền: **chỉ đọc** hai subtree trên (node con được đọc); không quét toàn file, không ghi Figma.

## Nguồn token SDS

Snapshot `SDS-docs/tokens/generated/tokens.json` (meta.readDate 02/11/2026). Tên CSS theo `SDS-docs/scripts/css-name.mjs`. Bảng bind: `source/token-map.json` (52 variable: A 8 · B 22 · E 20 · không có trong snapshot 2).

## Phân công và quyền ghi

- **components-handler:** sở hữu `source/`, `out/`, `tools/` của task và `SDS-docs/content/pages/components/button-group.md`. Không sửa `SDS-docs/website/**`, `button.md` hay bài khác, token/snapshot/rename-map, Figma, `_knowledge`.
- **website-builder:** sở hữu `SDS-docs/website/` (route, data, assets, tests, README) cho Button Group; dùng nguồn trong `source/` + `out/`. Không sửa Markdown hay native handoff của components-handler. Giao việc qua chat "SDS · website-builder". Được phép ghi ảnh/ghi chú tự kiểm vào `out/website-check/` (hợp thức hóa theo Agent Core, vòng sửa 1, 01/12/2026); không ghi chỗ khác trong `out/`.
- **ui-qa-auditor + rules-verifier:** chỉ đọc nguồn/implementation; chỉ ghi vào `qa/` của task. Kiểm sâu, tối đa **2 vòng** sửa.
- **Agent Core:** điều phối, tổng hợp quyết định cần người dùng.
- **Không commit / push / deploy.**

## Được sửa / KHÔNG được sửa

Được sửa: thư mục task này; `SDS-docs/content/pages/components/button-group.md`.
Không được sửa: `SDS-docs/website/**` (trừ website-builder ở giai đoạn 2), `button.md` và mọi bài khác, token/snapshot/rename-map, Figma, `_knowledge` (ghi sau), file của session khác.

## Đầu ra

- `source/`: `inventory.json`, `design-reads.json`, `spec.md`, `token-map.json`, `bound-variables.json`, `checkpoint.json`, `token-scan.json`, `figma/*.xml`, `screenshots/*.png`, `asset-evidence/*.svg`.
- `out/`: `native/button-group.{css,html,js}`, `native/index.html`, `native/demo.css`, `assets/*.svg` (27), `fonts/public-sans/` (500, 600, OFL), `README.md`.
- `source/designer-feedback.md`: lỗi Figma cho Designer (không sửa Figma).
- `tools/`: `parse-inventory.mjs`, `token-gate.mjs`.

## Điều kiện hoàn tất

- [x] check-tokens: Agent Core quyết 01/12/2026 giữ literal + comment cho token gate E, KHÔNG lập allow-tokens.json; hiện 42 phát hiện đã phân loại (`source/checkpoint.json`): 25 `button-group.css` + 7 `demo.css` + 10 `button-slot.css` (CSS component Button do renderer Button sinh), danh sách chờ tokens-handler ở `source/spec.md` §7
- [ ] ui-qa-auditor + rules-verifier PASS (tối đa 2 vòng)
- [ ] website-builder dựng trang, build/tests PASS

## Đề xuất chờ duyệt

- Token gate E đang được Figma bind cho Button Group (19 mục, ví dụ `component/button group/group-text`, `surface/neutral-white`, `border/gray-stronger`) — cần tokens-handler xử lý/duyệt trước khi dùng tên CSS.
- Nền hover nút xóa `rgba(255,0,0,0.06)` là literal trong Figma, chưa có token (`needs-value`).
- Figma: tên variant trùng ở `_split-button-group` (6879:6113 và 6879:6279 cùng `Size=sm, Open=true, Type=Filter`); `Icon Position=Default` ở lg thay cho `Icon right`; Action Single lg `Border=false` nhưng có viền — báo Designer, không tự sửa.

## Chưa xác minh / needs-value

Xem `source/spec.md` §2, §3, §6.

## Nhật ký kiểm

- 01/12/2026 · components-handler tự kiểm (không thay verifier): browser local `http://127.0.0.1:4388/native/` — font 500/600 nạp, 0 lỗi console, 0 HTTP 4xx, toggle/Esc/khởi tạo lặp PASS, width khớp metadata ≤ 0,6px. check-tokens: 27 phát hiện (exit 1).
- 01/12/2026 · Agent Core trả lời 4 câu hỏi: giữ literal token gate E, không allowlist; đọc thêm Figma xác minh [UNVERIFIED]; ghi `source/designer-feedback.md`; segmented toggle [NOT FOUND], không tự thêm.
- 01/12/2026 · components-handler lượt đọc 2 (whoami lại = info@smartads.tech, 21 lượt): xác minh padding md/sm icon phải, md/xs hai icon, radius split md/xs và Action Single md/sm, màu icon Hover/Focus, width ô mở menu split primary (40px), Fetch Loading Full, split primary Published/Hover Icon right/Dropdown=true/Disable, nút xóa Press/Disable/Weak/backgroud=true, `_border-on-surface` Right. Browser local: 0 lỗi console/4xx; split primary 178,9 (Figma 179), Published 155,6 (156), Fetch Loading Full 266,1 (267). check-tokens 32 phát hiện. Nguồn coi như ổn định để giao website-builder.
- 01/12/2026 · **Vòng sửa 1/2** (ui-qa-auditor FAIL `qa/ui-qa-round1.md` + rules-verifier FAIL). Người dùng duyệt nguyên văn: Split Group = "Chèn nút Button có sẵn"; ô chưa đọc = "A. Gắn nhãn, không đọc thêm"; 3 test cũ = "bạn đừng quan tâm việc này". components-handler sửa: C1 ô `aria-busy` z-index 3 (viền 4 cạnh); C2 Action Single Press viền `border/primary`; C4 hover ô mở menu đang mở giữ #047c3f; M1 chevron lật khi mở cho mọi toggle có ảnh (Filter Open=true vẫn [UNVERIFIED] asset); m1 comment tên token gate E (Medium/Semi/fs-xl); m3 vòng focus Action Single tràn đều 3px; C3/M2 chèn nút Button có sẵn (markup + CSS sinh từ renderer Button, `out/native/button-slot.*`, `out/figma/button/`), toolbar 284,1 so với Figma 286 (lệch do render chữ); `source/verification-status.json` (read 60 · inferred 106 · unverified 88 · helper 3); `source/designer-feedback.md` thêm #5–#12. Không đọc thêm Figma. check-tokens 42 (25 button-group.css như vòng trước, 10 button-slot.css là CSS sinh từ component Button, 7 demo.css).
- 02/12/2026 · **Sửa cách nhúng nút Button (recipe 6)** — Người dùng báo lỗi nguyên văn (02/12/2026): "Tại sao bạn luôn làm sai cái này vậy, các action interaction hover click, press,... sao lại hiển thị bên cạnh mà không lồng action của button vào ?" — phạm vi chọn: "Alert + Button Group" (trang Button gốc và website/src/lib/button-component.js giữ nguyên). components-handler: mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`. Bỏ ID Figma khỏi `out/native/*.html|css` (`tools/strip-figma-ids.mjs`, trace ở `source/native-id-trace.json`). Tự kiểm browser `http://127.0.0.1:4388/native/`: 1 nút `sa-button`, con duy nhất `sa-button__icon`, 0 `.sa-button-frame`; 32×32 (Figma 32); hover lớp phủ 2% + asset-14; :active nền #F4FFF4 + viền #048845 + icon #048845 (asset-23); Tab focus-visible vòng 3px #8CC8A9; disabled và aria-disabled opacity 0.3, viền #CBCFD3; toolbar 284,1×32 như trước (Figma 286); 0 lỗi console/4xx; 0 chuỗi số:số trong DOM và `out/native/*.html|css`. check-tokens: 35 phát hiện (button-group.css 25 · button-slot.css 3 · demo.css 7). Website-builder cần đồng bộ lại.
