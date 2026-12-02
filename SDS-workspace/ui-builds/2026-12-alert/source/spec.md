# Alert — spec bàn giao (giai đoạn 1)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `body` 11799:50007, đọc **02/12/2026** bằng Figma MCP chỉ đọc (whoami = info@smartads.tech; 34 lượt gọi, 0 lượt ghi). Chỉ Light (D9). Kiểm kê: `inventory.json` (4 bộ, 117 variant). Số đo: `design-reads.json`. Token: `token-map.json` (49 variable: A 9 · B 20 · E 15 · không có trong snapshot 5). Trạng thái xác minh từng variant: `verification-status.json`.

## 1. Bốn bộ

| Bộ Figma | Node set | Variant | Property | Ghi chú |
| --- | --- | ---: | --- | --- |
| `alert-plain-inline` | 5747:108768 | 27 / 30 | Alignment (Left, Center, Right) · State (alt_info, alt_sucess, alt_error, alt_waring, alt_info_gray) · Text Color (Color State, Color Default) | `alt_info_gray` chỉ có Color Default |
| `toast-alert` | 5652:54036 | 36 / 36 | Type (Single line, Multi line, Interactive) · State (Sucess, Warning, Error, Info) · Animation (Active run, Active overtime, Hidden) · boolean `dismissible` | Mô tả component: tự đóng sau 5 giây; nhóm ở góc trên phải, cách nhau 8px |
| `inline-alert` | 2219:6598 | 52 / 192 | State (Info, Success, Error, Waring) · Style (Border Outlined, Border Left Outline, Filled Tinted, Filled Subtle (Main), Filled Neutral, System Banner) · Requirement Info · Has Description · Button Action · boolean `alertTitle`, `alertMessage`, `dismissible`, `actionButton1`, `actionButton2` | Chỉ 52 tổ hợp thực có |
| `_notification-alert` | 14478:315231 | 2 / 2 | Line (1, 2) | **Bộ nội bộ** (tên bắt đầu `_`), khối thông báo hệ thống toàn trang |

Tên property/giá trị giữ nguyên Figma, kể cả lỗi chính tả `alt_sucess`, `alt_waring`, `Sucess`, `Waring`, `Alter`, `Mesage`, `Retangle` (xem `designer-feedback.md`). Class CSS dùng tên chuẩn hóa (bảng ở §3).

## 2. Anatomy và số đo (px, cơ sở 16px)

| Phần | Giá trị | Nguồn |
| --- | --- | --- |
| Icon trạng thái | 20 × 20, SVG nhiều màu (nền tròn màu + ký hiệu trắng) | design-reads |
| Chữ tiêu đề | Public Sans Medium 500, 14px, line-height 1.2 (style Brand/Body-xs/Medium) | đọc |
| Chữ mô tả | Public Sans Regular 400, 14px, line-height 1.2 (Brand/Body-xs/Regular) | đọc |
| Khoảng cách icon–chữ | 12 (spacing/md) | đọc |
| Khoảng cách tiêu đề–mô tả | 4 (spacing/xs) | đọc |
| Padding toast / inline / notification | 12 dọc (spacing/md) · 16 ngang (spacing/lg (Base)) | đọc |
| Padding dọc khi Button Action=true / System Banner | 6 (spacing/xs-plus) | đọc |
| Bo góc | 8 (radius/md); System Banner 0 | đọc |
| Nút đóng (Button Close Filled, md) | vùng 24 = padding 4 + icon 16 | đọc |
| Nút đóng Ghost Circle md | 20, không padding (inline Desc=false trừ Info Subtle) | đọc ở Success Subtle, suy cho state khác |
| Thanh tiến trình toast | cao 3, phủ mép dưới, bo 16 | đọc |
| Toast rộng | Single 314 (Error 340); Multi/Interactive 426 (Interactive Sucess 418) | metadata |
| Toast Interactive: cụm nút | cách khối chữ 12, thụt trái 16; nút Button xs cao 32 | đọc |
| Inline Button Action: cụm nút | gap 8; Secondary Gray xs + Primary xs + nút đóng | đọc |
| Requirement Info | khung trắng p 12, bo 8, gap 8; cao cố định 234 (suy từ khung 290) có cuộn; chevron 20 (asset 24) | đọc + suy |
| Notification | viền border/primary 1px, shadow Shadow/elevation-light/400; Line=1 căn giữa dọc | đọc |
| Shadow (toast, notification) | `0 4px 8px -2px rgba(16,24,40,.05), 0 12px 24px -6px rgba(16,24,40,.1)` — style Shadow/elevation-light/400, không bind variable | đọc |

Độ rộng trong code: plain/inline/notification fluid 100% vùng chứa; toast dùng độ rộng Figma, tối đa 100%. Breakpoint responsive sản phẩm `[NOT FOUND]`.

## 3. Class, state và hành vi

| Bộ | Class gốc | Modifier (ánh xạ Figma) |
| --- | --- | --- |
| plain | `.sa-alert-plain` | `--info` (alt_info) · `--success` (alt_sucess) · `--error` (alt_error) · `--warning` (alt_waring) · `--info-gray` (alt_info_gray) · `--text-default` (Text Color=Color Default) · `--center` / `--right` (Alignment) |
| toast | `.sa-toast` + `.sa-toast-region` | `--success` (Sucess) · `--warning` · `--error` · `--info` · `--multi` (Multi line) · `--interactive`; `[data-state="hidden"]` = Animation Hidden; `.sa-toast__progress` = thanh Active run → overtime |
| inline | `.sa-inline-alert` | `--info/--success/--error/--warning` (Waring) · `--outlined` · `--left` · `--tinted` · `--subtle` · `--neutral` · `--banner` · `--actions` (Button Action=true) · `--requirement` (Requirement Info=true) |
| notification | `.sa-notification-alert` | `--line-1` · `--line-2`; `__highlight` cho đoạn nhấn màu xanh |

Phần tử con dùng chung: `.sa-alert__icon`, `.sa-alert__title`, `.sa-alert__message`, `.sa-alert-close` (`--ghost`).

**Toast (alert.js):**
- Thời gian tự đóng **5000 ms** — mô tả component `toast-alert` trong Figma (“Tự động biến mất sau 5 giây”). `get_motion_context` không có keyframe, nên **easing thanh tiến trình** (tạm `linear`) và **thời lượng chuyển sang Hidden** (tạm 200 ms opacity) là `needs-value`, chưa duyệt.
- Thanh tiến trình co từ phải sang trái (Active overtime: còn 4px bên trái, opacity 0), dùng CSS animation `transform: scaleX(1→0)`; JS giữ hẹn giờ riêng, tạm dừng cả hai khi: rê chuột, focus bên trong, tab trình duyệt ẩn.
- Đóng: nút X `[data-sa-toast-close]`, nút “Dismiss” `[data-sa-toast-dismiss]`, phím Esc khi focus trong toast. Focus đang ở trong toast được chuyển sang nút đóng của toast còn lại, hoặc `returnFocus` truyền vào `showToast`.
- `prefers-reduced-motion: reduce`: không chạy thanh tiến trình, không mờ dần; vẫn tự đóng và vẫn tạm dừng.
- `role="alert"` cho Error (đọc ngay), `role="status"` cho Sucess/Warning/Info (lịch sự).
- **Interactive không tự đóng** (quyết định người dùng 02/12/2026): mặc định `data-sa-toast-duration="0"`, ẩn thanh tiến trình; chỉ đóng bằng X, Dismiss, Esc. Single line / Multi line giữ 5000 ms. `data-sa-toast-duration` vẫn cho phép ghi đè.
- Sự kiện `sa-toast-close` (detail.reason: timeout / close / dismiss / escape / api).

**Inline / notification:** nút `[data-sa-alert-close]` phát `sa-alert-close` (cancelable) rồi đặt `hidden`; `data-sa-return-focus="<selector>"` để trả focus. Requirement Info không có nút đóng (Figma). Chevron của Requirement Info chỉ là hình: Figma **không có** biến thể thu gọn nên không có hành vi mở/đóng `[NOT FOUND]`. Khung danh sách cuộn được `tabindex="0"` + `role="region"` để cuộn bằng bàn phím.

**Nút bên trong (component Button có sẵn):** mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`. Tắt hai boolean icon. Toast Sucess: `button-main-system` Secondary Tinted xs; Error/Warning/Info: `button-state` Error Tint / Warning Tint / Info Tint xs. Inline: `button-main-system` Secondary Gray xs + Primary xs. Ngoài các nút này, CSS/JS Alert độc lập.

## 4. Token (tóm tắt — đầy đủ ở token-map.json)

| Vai trò | Variable Figma | Gate | Light | Trong code |
| --- | --- | --- | --- | --- |
| Nền muted theo state | `surface/{info,success,danger,warning}-muted` | B/A | #ECEFFE · #ECFFEA · #FCECEB · #FFF7E8 | `var(--sa-…)` |
| Viền toast | `border/{info,success,error,warning}-muted` | B/A | #A6B7F8 · #99D194 · #F2A6A1 · #FDD993 | `var()` |
| Viền inline Outlined / Left | `border/{info,success,error,warning}` | B/A | #3D63F0 · #229A16 · #E33E32 · #FAAD14 | `var()`; success suy luận |
| Chữ theo state | `text/info-on-surface` · `text/success-on-surface` · `text/warning-on-surface` | E | #385ADA · #1F8C14 · #E49D12 | literal + comment |
| Chữ lỗi | `text/danger-on-surface` | B | #CF382E | `var()` |
| Chữ mặc định | `text/secondary-black (main)` | E | #1F1F1F | literal |
| Chữ xám (alt_info_gray, danh sách) | `text/gray-on-surface` | E | #7B7D80 | literal |
| Thanh tiến trình | `component/icon/common/{success,danger,warning,info}` | B | #229A16 · #E33E32 · #FAAD14 · #3D63F0 | `var()` |
| Bo thanh tiến trình | `typography/size/fs-xs` | E | 16 | literal (Figma bind biến cỡ chữ) |
| Nền Neutral | `surface/elevation` + `border/gray-stronger` | B + E | #FCFCFD · #DFE3E8 | `var()` + literal |
| Nền trắng | `surface/neutral-white` | E | #FFFFFF | literal |
| Viền notification | `border/primary` | A | #048845 | `var()` |
| Chữ nhấn notification | `text/primary-green` | E | #048845 | literal |
| Thanh cuộn | `component/divider/divider-strong` | B | #E5E9ED | `var()` (scrollbar-color) |
| Spacing | `spacing/md` · `spacing/xs` · `spacing/sm` · `spacing/xs-plus` · `spacing/lg (Base)` | A/B · E | 12 · 4 · 8 · 6 · 16 | `var()`; 16 literal |
| Cỡ chữ | `typography/size/fs-2xl` (14) · `fs-xl` (13, nút) | E | — | literal |
| Không có trong snapshot | `typography/font-size/fs-xl` (14), `margin/4`, `margin/8`, `padding/2`, `text/text-white-on-color` | [NOT FOUND] | — | literal + comment |

Tên CSS theo `css-name.mjs`. Lưu ý: `spacing/lg (Base)` và `spacing/lg` cùng ra `--sa-spacing-lg` (16 vs 18) — không dùng tên CSS này.

## 5. Trợ năng

- Icon trạng thái có `alt` (Thông tin / Thành công / Lỗi / Cảnh báo) vì màu và icon là kênh duy nhất phân biệt mức độ; nút đóng có `aria-label`, ảnh bên trong `alt=""`.
- Nhãn trong `{ngoặc nhọn}` và văn bản mẫu là text slot.
- Toast Single/Multi line tự đóng 5 giây, có tạm dừng khi hover/focus/tab ẩn. Toast Interactive (có nút) không tự đóng để tránh xung đột WCAG 2.2.1 (quyết định 02/12/2026; mô tả Figma ghi lại ở designer-feedback #17).
- Màu chữ `text/warning-on-surface` (2.30:1 trên nền trắng theo audit) và `text/gray-on-surface` (4.13:1) dưới 4.5:1 → gate E a11y; trang không tuyên bố đạt WCAG.
- Vòng focus nút đóng / khung cuộn `0 0 0 3px #8CC8A9` là **đề xuất – chờ duyệt** (Button Close focus chưa đọc Figma).

## 6. Suy luận và chưa xác minh

- `[UNVERIFIED]` 4 variant: Requirement Info · Filled Neutral (Info/Success/Error/Waring) — màu tiêu đề không suy được (Subtle Requirement dùng màu state, Neutral thường dùng đen).
- Suy từ biến thể cùng bộ (57): toast Multi line Warning/Error/Info, toàn bộ Active overtime/Hidden trừ Single Sucess, chữ mẫu Multi line lấy từ Interactive; inline: Border Outlined Success (viền `border/success`), Filled Tinted Error/Waring, các Desc=false/Button Action/System Banner ở state chưa đọc, Requirement ở Success/Error/Waring và Border Left; Has Description=false dùng Ghost 20px theo chiều cao 44.
- Nút Button trong Alert: nhãn co theo nội dung (khung chữ Figma cao 16px). Hover/Press/Focus/Disable của nút lấy từ dữ liệu component Button, không đọc lại trong ngữ cảnh Alert. Theo dữ liệu Figma, padding ngang đổi giữa các state (Error/Warning/Info Tint: Default 8px, Hover/Focus/Press/Disable 10px; Secondary Gray: Focus/Press/Disable 10px) nên nút rộng thêm 4px khi đổi state — giữ đúng dữ liệu, báo Designer (designer-feedback #22).
- State hover/press/focus của Button Close `[UNVERIFIED]` (component khác, ngoài phạm vi đọc).
- Loại node COMPONENT_SET của 4 bộ suy từ tên property=value `[UNVERIFIED]`.
- `_primitive-scrollBar` (Requirement Info) thay bằng thanh cuộn native tô `component/divider/divider-strong`; mũi tên cuộn (asset 8×5) không dùng, lưu ở `asset-evidence/`.

## 7. Token cần tokens-handler (qua Agent Core)

Không xin token mới. Các token gate E đang được Alert dùng (giữ literal): `text/info-on-surface`, `text/success-on-surface`, `text/warning-on-surface`, `text/gray-on-surface`, `text/secondary-black (main)`, `text/primary-green`, `text/danger`, `text/warning`, `text/on-primary-black-weak`, `surface/neutral-white`, `border/gray-stronger`, `spacing/lg (Base)`, `typography/size/fs-2xl`, `typography/size/fs-xl`, `typography/size/fs-xs`. Không có trong snapshot: `typography/font-size/fs-xl`, `margin/4`, `margin/8`, `padding/2`, `text/text-white-on-color`. Style `Shadow/elevation-light/400` chưa bind variable (NOT-IN-TOKEN khi quét).

## 8. Quyết định của người dùng (nguyên văn, 02/12/2026)

1. Toast Interactive: "Không tự đóng" — giữ tới khi người dùng đóng hoặc bấm nút; Single line, Multi line vẫn tự đóng 5000 ms. Đã áp vào `alert.js` (mặc định duration 0 cho `.sa-toast--interactive`), `alert.html`/`index.html` (`data-sa-toast-duration="0"`), bài `alert.md`; designer-feedback #17.
2. Chevron Requirement Info: "Không, chờ Designer" — hiển thị tĩnh, hành vi `[NOT FOUND]`; câu hỏi ở designer-feedback #21.
3. Giá trị tạm 200 ms / linear / 16px, z-index 1000: "Dùng tạm, giữ nhãn chưa duyệt" — giữ `needs-value` trong code, spec và bài.
4. Playground: "1 Playground, có bộ chọn 4 bộ" — giữ cấu trúc bài; yêu cầu cho website-builder ghi ở `out/README.md`.

## 9. Nút nhúng: một <button>, trạng thái bằng CSS (02/12/2026)

Người dùng báo lỗi nguyên văn (02/12/2026): "Tại sao bạn luôn làm sai cái này vậy, các action interaction hover click, press,... sao lại hiển thị bên cạnh mà không lồng action của button vào ?" — phạm vi chọn: "Alert + Button Group" (trang Button gốc và website/src/lib/button-component.js giữ nguyên).

Áp dụng: mỗi nút nhúng là MỘT `<button type="button" class="sa-button sa-button--<type> sa-button--<size>">` chỉ chứa `sa-button__label` (hoặc `sa-button__icon`); trạng thái viết bằng CSS trên chính nút: `:hover`, `:focus-visible` (vòng focus 3px theo Figma qua `::after`), `:active`, `:disabled` / `[aria-disabled="true"]`; lớp state-layer Figma là `::before`. Giá trị từng state lấy từ dữ liệu Button đã đọc (renderer + `button-source.json` của task Button, chỉ đọc) qua `tools/button-native.mjs` (giống hệt ở hai task) và `tools/build-button-slot.mjs`. Không còn 5 khung `.sa-button-frame`, không còn `data-sa-variant/source/node` hay class `sa-button-n-…`; ID Figma chỉ ở `source/button-slot.json`. Thứ tự ưu tiên khi nhiều state cùng lúc: Hover < Focus < Press < Disable (cùng specificity, phần loại trừ disabled bọc trong `:where()`).
