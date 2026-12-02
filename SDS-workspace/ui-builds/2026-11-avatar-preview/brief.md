# Avatar: preview trực tiếp trên website

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-avatar-preview/`
- **Ngày / người giao:** 25/11/2026 / Agent Core, theo lời duyệt của người dùng (xem dưới)
- **Trạng thái:** hoàn tất; kiểm chéo cuối 25/11/2026: ui-qa-auditor PASS có điều kiện, rules-verifier vòng 2 PASS (xem mục "Kiểm chéo cuối")
- **Người làm / người kiểm:** website-builder / ui-qa-auditor và rules-verifier (do Agent Core giao; website-builder không tự kiểm)

## Mục tiêu
Trang `/components/avatar/` có preview trực tiếp đủ 4 bộ component của Figma `11667:52598`: Avatar theo size (4xs..2xl), Online indicator, Generic avatar, Avatar group, chạy từ chính code HTML/CSS trong `content/pages/components/avatar.md`.

Lời duyệt (nguyên văn): "Cả 4 bộ (Recommended)"; "Duyệt, bắt đầu (Recommended)" (cho phép sửa `SDS-docs/website/`).

## Nguồn Figma
| # | Link | File key | Node-id | Vai trò | Ngày đọc | whoami |
|---|---|---|---|---|---|---|
| 1 | `.../design/cRZ5kIi4kD6j9lh1dbh5mh/...?node-id=11667-52598` | `cRZ5kIi4kD6j9lh1dbh5mh` | `11667:52598` | thiết kế gốc (số đo lấy từ bài `avatar.md`, đọc 20/11/2026) | không đọc lại Figma trong task này | không dùng Figma |

Quyền: chỉ đọc; task này không gọi Figma.

## Nguồn token SDS
Không đổi token. Preview dùng đúng `--sa-*` và giá trị dự phòng có trong CSS của bài.

## Được sửa / KHÔNG được sửa
- Sửa: `SDS-docs/website/` (components, lib, styles, tests) và các dòng Avatar trong `SDS-docs/website/README.md`.
- Bước 2 được thêm: `SDS-docs/website/public/figma/avatar/` (ảnh xuất từ Figma).
- Không sửa: `SDS-docs/content/` (kể cả `avatar.md`), tokens, Figma, file sinh, `next.config.mjs`/`package.json`/`package-lock.json`, trang Radio Button.

## Đầu ra (trong `out/`)
(Ảnh chụp lại sau sửa Minor: xem mục "Sửa Minor sau kiểm".) Ảnh chụp lần đầu: `page-desktop-1440-full.png`, `page-mobile-390-full.png` (toàn trang), `desktop-*.png` và `mobile-*.png` (viewer ở từng bộ/state), `desktop-dark-docs-viewer.png` (docs dark, preview vẫn Light).

## Kiểm chéo đã có (ghi nguyên văn kết quả người kiểm báo; không phải xác nhận của người làm)
- **ui-qa-auditor, 25/11/2026:** PASS, 0 Critical / 0 Major / 6 Minor (M1 đến M6 theo báo cáo của họ).
- **rules-verifier:** PASS.
- (Lượt kiểm đầu, đã được lượt kiểm cuối thay thế; xem mục "Kiểm chéo cuối".)

## Sửa Minor sau kiểm (25/11/2026)
Lời duyệt (nguyên văn): "Sửa ghi chú, tài liệu". Chỉ sửa trong viewer, không đổi CSS bài, không đổi `content/`.
- **M1:** khi State Focus + Online Tắt, viewer hiện ghi chú "Lệch Figma": Figma Online=false không có vòng focus, viewer vẫn vẽ vòng 1px vì code dùng `:focus-visible` cho mọi avatar focus được (a11y).
- **M2:** ghi chú viền tương phản ở bộ Size: viewer luôn inset 1px; Figma (đọc 25/11/2026) 0,5px ở 4xs..sm, 1px ở md..2xl, ẩn ở Focus + Online=true và Disable + Online=false. CSS bài không đổi.
- **M3:** ảnh giữ chỗ đổi từ hình người pastel sang họa tiết sọc trung tính (vẫn data-URI do viewer sinh); thêm chú thích "Ảnh giữ chỗ (không phải ảnh Figma)" ngay dưới preview (bộ Size, Online indicator khi chọn Ảnh, Avatar group); nút chọn đổi nhãn thành "Ảnh giữ chỗ".
- **M5:** bộ Size dùng lưới đều (9 cột từ iframe rộng 780px, 5 cột từ 440px, 3 cột dưới 440px), nhãn nằm dưới từng avatar; hết cảnh 2xl rớt hàng một mình. Số đo avatar không đổi (14/16/20/24/32/40/48/56/64).
- **M4:** giữ nguyên (chấm online nằm trong avatar, summary đã nói rõ).
- Ảnh chụp mới (tiền tố `fix-`) trong `out/`: `fix-page-1440-full.png`, `fix-page-390-full.png`, `fix-{1440,768,390}-size-online-on.png`, `fix-{1440,768,390}-size-focus-online-on-notes.png`, `fix-{1440,768,390}-size-focus-online-off-notes.png`, `fix-{1440,390}-online-indicator-placeholder.png`. Ảnh cũ chưa chụp lại giữ nguyên.

## Bước 2: Avatar khớp Figma 1:1 (25/11/2026)
Lời duyệt (nguyên văn): "Tôi cần bạn điều chỉnh lại các thành phần component có trong preview cần sử dụng đúng với component có sẵn ở file figma của tôi chứ không được thêm hay thay đổi các thành phần của tôi"; xử lý lệch: "Theo Figma 1:1 (Recommended)"; ảnh: "Xuất ảnh từ Figma (Recommended)". `avatar.md` do components-handler sửa (website-builder không đụng); viewer theo code mới.
- Bộ "Online indicator" nay là chấm đứng riêng `sa-avatar-indicator` (xs..2xl × True/False, phần tô 6/8/10/12/14/16px, viền trắng 1/1/2/2/2/2px); bỏ nút "Avatar chứa chấm" (Ảnh/Hình người) và chấm offline trong avatar.
- Bộ Size: State Enable/Focus/Disable × Online Tắt/Bật hiện đúng hành vi CSS mới (viền 0,5px/1px/ẩn; vòng focus chỉ ở Online=true; Disable Online=false không viền). Gỡ ghi chú M1/M2 "Lệch Figma"; thay bằng một dòng sự thật theo state, đọc từ bảng variant trong bài.
- Ảnh: bỏ ảnh giữ chỗ/họa tiết sọc/chú thích M3; dùng ảnh thật 400 × 400 của Figma ở `SDS-docs/website/public/figma/avatar/avatar.png` (+ `source.json`, imageHash `85d4b947ec9772d4555bb13547f15687c74caa79`, node `519:3243`, file `cRZ5kIi4kD6j9lh1dbh5mh`). Lấy bằng Figma MCP `download_assets` (rawImages, byte gốc, chỉ đọc; `whoami` = info@smartads.tech), ngày xuất 25/11/2026. Preview nạp ảnh qua CSP `img-src 'self'` (script vẫn bị chặn); tab HTML ghi `src="avatar.png"`.
- Chỉ trong bộ Online indicator, nền xám nhạt phía sau ô chấm là chrome của viewer (để thấy viền trắng và chấm Online=False gần trắng); không thuộc component.
- Ảnh chụp mới tiền tố `figma11-` trong `out/` (1440/768/390 cho từng state và bộ; `figma11-page-1440-full.png`, `figma11-page-390-full.png`). Ảnh `fix-*` ở mục trên là của bước sửa Minor, đã lỗi thời.

## Bước 3: sửa chữ viewer, build lần cuối (25/11/2026)
Lời duyệt (nguyên văn): "Giữ, có chú thích (Recommended)" (nền xám sau chấm đứng riêng); "Chỉ sửa các câu sai"; "Tôi không cần xử lý frame Introduction chỉ xử lý các thành phần component còn thiếu sót là done".
- **Kiểm chéo lượt 2 (ghi nguyên văn kết quả người kiểm báo):** ui-qa-auditor, 25/11/2026: PASS, 0 Critical / 0 Major; Minor F1 (nền xám sau chấm đứng riêng, người dùng chọn giữ) và F2 đến F5. (Kết quả cuối của các verifier: xem mục "Kiểm chéo cuối".)
- **F2:** SourceDetails nay ghi: số đo/variant trong bài đã được đối chiếu Figma live 25/11/2026 (components-handler và ui-qa-auditor); viewer không đọc Figma khi chạy, chỉ dựng lại từ code trong bài.
- **F3:** Focus + Online Bật: "Vòng focus đã hiển thị sẵn (viewer gắn data-sa-preview); bấm Tab vào avatar trong preview cho kết quả y hệt". Câu chỉ hiện khi có ring (Online Bật).
- **Rà chữ "không có trong Figma":** chỉ còn ở 3 ô trống ma trận Generic và chú thích HTML tương ứng; avatar chữ/hình người/chip "+9" không bị gọi là ngoài Figma. JavaScript tùy chọn (tự chuyển khi ảnh lỗi, tự gộp +K) ghi ở statusText là không chạy trong viewer.
- **Nền xám chấm đứng riêng:** giữ; summary ghi "khung của viewer, không thuộc component và không có trong code". Không thêm panel/bộ mới; mục "Component liên quan trong Figma (ngoài 4 set của bài)" chỉ nằm trong bài (có trong mục lục trang, build không lỗi).
- 3 khối html/css/js của `avatar.md` không đổi byte so với báo của components-handler (md5 của nội dung khối kèm xuống dòng cuối: `3fd4aa0b`, `1fc7a709`, `d65398d7`); test spec so tab CSS/JS với khối trong md từng dòng và pass.
- Ảnh chụp tiền tố `final-` trong `out/` (1440 và 390: từng state và bộ, `final-page-1440-full.png`, `final-page-390-full.png`).
- Kiểm: `npm run build` pass; spec Avatar 11/11; e2e đầy đủ 46 pass, 1 lỗi có sẵn `tests/introduction.spec.js:300` (Radio Button, ngoài phạm vi).

## Kiểm chéo cuối (25/11/2026; ghi nguyên văn theo báo cáo của verifier, website-builder không chạy lại)
- **ui-qa-auditor:** PASS có điều kiện, 0 Critical / 0 Major. M1 và M2 đã được sửa trong `avatar.md`; M3 là tùy chọn, chưa làm. Báo cáo do ui-qa-auditor sinh ở `SDS-workspace/qa-reports/2026-11-avatar-preview/` và `SDS-workspace/qa-reports/2026-11-avatar-preview-v2/` (giữ).
- **rules-verifier, vòng 2:** PASS. Vòng 1 FAIL nhẹ ở tài liệu (`SDS-docs/website/README.md:199`, `avatar.md` dòng 680 và 692, kho tri thức); đã sửa trước vòng 2.
- **Nền xám sau chấm đứng riêng (F1):** giữ theo lời duyệt của người dùng "Giữ, có chú thích (Recommended)"; viewer có chú thích nền xám là khung viewer, không thuộc component.
- Ô "Người kiểm PASS" được tích **chỉ vì hai verifier trên báo PASS** (lượt kiểm cuối); người làm không tự kiểm và không tự xác nhận.

## Điều kiện hoàn tất
- [x] `npm run build` pass (lần đầu, sau sửa Minor, sau bước 2 và bước 3)
- [x] `tests/avatar-reference.spec.js`: 7/7 pass lần đầu; 11/11 pass sau sửa Minor, sau bước 2 (Figma 1:1) và sau bước 3. Toàn bộ e2e sau bước 2 và bước 3: 46 pass, 1 lỗi có sẵn `tests/introduction.spec.js:300` (phiên Radio Button, ngoài phạm vi).
- [x] Người kiểm (khác người làm) PASS: ui-qa-auditor PASS có điều kiện (0 Critical / 0 Major) và rules-verifier vòng 2 PASS, ngày 25/11/2026, theo báo cáo của họ (xem "Kiểm chéo cuối").

## Việc còn treo (ngoài phạm vi task này)
- 3 điểm tên Figma mới (theo báo cáo ui-qa-auditor): chưa xử lý.
- 12 phản hồi Designer trong `avatar.md` chưa được chuyển cho Designer.
- "14 route" ở một file ngoài phạm vi (theo báo cáo verifier) chưa sửa.
- `tests/introduction.spec.js:300` (phiên Radio Button) vẫn lỗi.
- M3 của ui-qa-auditor (tùy chọn) chưa làm.

## Chưa xác minh / needs-value
- JavaScript tùy chọn của bài không chạy trong viewer (iframe chặn script).
- Ảnh trong preview là ảnh mẫu thật trong file Figma (Figma ghi là ảnh giữ chỗ); code bàn giao vẫn dùng `avatar.png` do sản phẩm cấp.
- Hex gradient `#19d676`/`#6ebbff` giữ nguyên theo bài (needs-value).
- Chưa kiểm Firefox/Safari.
