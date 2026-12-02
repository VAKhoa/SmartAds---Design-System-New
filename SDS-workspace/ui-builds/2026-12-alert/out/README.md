# Alert — native handoff

Nguồn Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `body` 11799:50007, đọc 02/12/2026. Bốn bộ: `alert-plain-inline`, `toast-alert`, `inline-alert`, `_notification-alert` (bộ nội bộ). Chỉ Light (D9). CSS/JS Alert độc lập; riêng nút hành động trong toast Interactive và inline-alert Button Action là component Button có sẵn, cần CSS Button qua `native/button-slot.css`.

| File | Vai trò |
| --- | --- |
| `native/alert.css` | CSS component (prefix `sa-alert-plain`, `sa-toast`, `sa-inline-alert`, `sa-notification-alert`, dùng chung `sa-alert__*`, `sa-alert-close`). Không phụ thuộc CSS docs. |
| `native/alert.html` | Markup mẫu: plain (4), toast region + 3 `<template>` (Single Sucess, Multi Info, Interactive Error), inline (Outlined, Neutral, Button Action, System Banner, Requirement Info), notification Line=1. Sinh bằng `tools/build-html.mjs`. |
| `native/alert.js` | ES module: `initAlerts(root)` → hàm dọn; `showToast(region, el, { returnFocus })`; `initToast(el)` → `{ close, pause, resume, destroy }`; hằng `TOAST_DURATION = 5000`. |
| `native/button-slot.html` + `native/button-slot.css` | Nút Button có sẵn (toast: `sa-button--secondary-tinted` / `--error-tint` / `--warning-tint` / `--info-tint`; inline: `--secondary-gray`, `--primary`; đều `sa-button--xs`). Mỗi nút là **một** `<button>` chỉ chứa `sa-button__label`; trạng thái bằng `:hover` / `:focus-visible` / `:active` / `:disabled` / `[aria-disabled="true"]` trên chính nút. Sinh bằng `tools/build-button-slot.mjs` + `tools/button-native.mjs` từ dữ liệu Button đã đọc (chỉ đọc file Button). Đây là CSS của **component Button**, không phải Alert; `alert.css` không import nó. |
| `native/index.html` + `native/demo.css` | Trang minh họa: nút chạy toast thật cho 12 tổ hợp Type × State và ma trận đủ 117 variant với khung rộng đúng metadata Figma. `demo.css` chỉ là khung demo, **không phải handoff**. |
| `assets/*.svg` | 14 SVG nguyên bản tải từ Figma MCP (không sửa path/màu). |
| `fonts/public-sans/` | Public Sans 400, 500, 600 (+ OFL), chép từ `SDS-docs/website/public/fonts/public-sans/`. |

## Chạy

Phục vụ thư mục `out/` qua HTTP rồi mở `/native/`, ví dụ `python -m http.server 4391` trong `out/`. Không mở qua `file://` (`@font-face` và ES module bị chặn).

## Cách dùng

```html
<link rel="stylesheet" href="alert.css">
<link rel="stylesheet" href="button-slot.css"><!-- chỉ khi có nút hành động -->

<div class="sa-inline-alert sa-inline-alert--error sa-inline-alert--outlined">
  <div class="sa-inline-alert__body">
    <img class="sa-alert__icon" src="../assets/alert-error-20.svg" alt="Lỗi" width="20" height="20">
    <div class="sa-inline-alert__content">
      <p class="sa-alert__title">{Alert Title}</p>
      <p class="sa-alert__message">{Alert Mesage}</p>
    </div>
  </div>
  <button type="button" class="sa-alert-close" data-sa-alert-close aria-label="Đóng thông báo">
    <img src="../assets/close-gray-16.svg" alt="" width="16" height="16">
  </button>
</div>

<div class="sa-toast-region" aria-label="Thông báo"></div>
<script type="module">
  import { initAlerts, showToast } from './alert.js';
  initAlerts(document);
  // showToast(document.querySelector('.sa-toast-region'), template.content.firstElementChild.cloneNode(true), { returnFocus: triggerButton });
</script>
```

- **plain:** `.sa-alert-plain` + state `--info | --success | --error | --warning` (Figma `alt_info / alt_sucess / alt_error / alt_waring`), `--info-gray` (`alt_info_gray`), `--text-default` (Text Color = Color Default), `--center | --right`. Không cần JS.
- **toast:** `.sa-toast` + `--success | --warning | --error | --info` (Figma `Sucess / Warning / Error / Info`), `--multi` (Multi line), `--interactive`. Đặt trong `.sa-toast-region` (góc trên phải, cách nhau 8px). Single line / Multi line tự đóng 5 giây kèm thanh `.sa-toast__progress`, tạm dừng khi hover/focus/tab ẩn. **Interactive không tự đóng** (quyết định người dùng 02/12/2026): mặc định `data-sa-toast-duration="0"`, không có thanh tiến trình. Esc, nút X `[data-sa-toast-close]`, nút “Dismiss” `[data-sa-toast-dismiss]` đóng ngay. `role="alert"` cho Error, `role="status"` cho các state khác.
- **inline:** `.sa-inline-alert` + state `--info | --success | --error | --warning` (Figma `Waring`) + Style `--outlined | --left | --tinted | --subtle | --neutral | --banner`; `--actions` (Button Action=true, đặt `__actions` gồm nút Button + nút đóng); `--requirement` (Requirement Info=true: `__header`, `__chevron`, `__panel` cuộn, `__list`). Has Description=false: bỏ `__message`; nút đóng Ghost 20px `sa-alert-close--ghost` (trừ Info · Filled Subtle dùng bản 24px).
- **notification (nội bộ):** `.sa-notification-alert--line-1 | --line-2`, đoạn nhấn `<strong class="sa-notification-alert__highlight">`.
- Nút đóng inline/notification `[data-sa-alert-close]` phát `sa-alert-close` (cancelable) rồi đặt `hidden`; `data-sa-return-focus="<selector>"` để trả focus.
- HTML/CSS bàn giao không chứa ID Figma; truy vết ở `../source/` (`design-reads.json`, `verification-status.json`, `button-slot.json`).

## Yêu cầu cho website-builder (giai đoạn 2)

- **Một Playground duy nhất có bộ chọn 4 bộ** (`alert-plain-inline`, `toast-alert`, `inline-alert`, `_notification-alert`) — quyết định người dùng 02/12/2026. Controls đổi theo property của bộ đang chọn; Preview/HTML/CSS/JS dùng chung source trong `native/`. Bài `alert.md` giữ mỗi marker `sds-playground` / `sds-variants` / `sds-examples` một lần, mỗi bộ là một H3 trong Biến thể.
- Toast trong Playground chạy thật: Single/Multi line tự đóng 5 giây, Interactive không tự đóng.
- `_notification-alert` ghi rõ là bộ nội bộ. Ô `[UNVERIFIED]` (theo `../source/verification-status.json`) hiện ghi chú thay vì mẫu; ô suy luận gắn nhãn “Suy từ biến thể cùng bộ, chưa đối chiếu Figma”.
- Không hiện raw ID Figma (website-ui-rules, “Định danh Figma và bản hiển thị”); `out/native` đã không còn ID.
- Nút nhúng: dùng nguyên `button-slot.css` (một `<button>` mỗi nút, trạng thái bằng CSS); không dựng lại 5 khung trạng thái và không dùng `website/src/lib/button-component.js` cho các nút này.

## Token

Token qua gate A/B dùng `var(--sa-…, giá trị Light)` theo `SDS-docs/scripts/css-name.mjs`. Token gate E và variable không có trong snapshot giữ giá trị Figma kèm tên gốc trong comment (bảng: `../source/token-map.json`). `check-tokens`: 104 phát hiện (21 alert.css · 62 button-slot.css là CSS sinh từ component Button · 21 demo.css), không allowlist theo quyết định Agent Core 01/12/2026 cho Button Group. Danh sách chờ tokens-handler: `../source/spec.md` §7. Giá trị `needs-value`: thời lượng mờ dần 200 ms và easing `linear` của thanh tiến trình (đánh dấu trong `alert.css`/`alert.js`).
