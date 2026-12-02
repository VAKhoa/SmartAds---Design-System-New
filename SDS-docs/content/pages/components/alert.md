---
title: Alert
description: Thông báo trạng thái theo bốn mức độ — dòng chữ có icon, toast tự đóng, khối thông báo trong trang và thông báo hệ thống toàn trang.
section: Components
updated: 02/12/2026
status: draft
sources:
  - label: SmartAds Design System — Alert (bốn bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11799-50007&m=dev
  - label: SmartAds Design System — alert-plain-inline
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5747-108768&m=dev
  - label: SmartAds Design System — toast-alert
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5652-54036&m=dev
  - label: SmartAds Design System — inline-alert
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=2219-6598&m=dev
  - label: SmartAds Design System — _notification-alert (bộ nội bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=14478-315231&m=dev
---

## Playground

<!-- sds-playground -->

Chọn bộ (plain inline, toast, inline, notification), mức độ và các property của bộ đó để xem mẫu; toast chạy thật với thanh tiến trình, tạm dừng khi rê chuột hoặc focus. Preview và mã HTML/CSS/JavaScript dùng chung source Light.

## Biến thể

<!-- sds-variants -->

Alert gồm bốn bộ trong Figma, dùng chung bốn mức độ (thông tin, thành công, lỗi, cảnh báo), icon 20px và chữ Public Sans 14px.

| Bộ mẫu | Số variant | Dùng cho |
| --- | ---: | --- |
| `alert-plain-inline` | 27 | Một dòng icon + chữ, không nền, đặt sát trường nhập hoặc khối nội dung. |
| `toast-alert` | 36 | Thông báo nổi ở góc trên phải sau một thao tác; một dòng và nhiều dòng tự đóng sau 5 giây, bản có nút hành động giữ tới khi người dùng đóng. |
| `inline-alert` | 52 | Khối thông báo trong luồng trang, sáu kiểu nền/viền, có thể kèm nút hành động hoặc danh sách yêu cầu. |
| `_notification-alert` | 2 | **Bộ nội bộ** (tên bắt đầu bằng `_`): khối thông báo hệ thống toàn trang, viền xanh, một hoặc nhiều dòng. |

Catalog dùng đúng **117 variant thực có**, không nhân property thành tổ hợp mới. Tên property và giá trị giữ nguyên Figma, kể cả chính tả gốc `alt_sucess`, `alt_waring`, `Sucess`, `Waring`.

### alert-plain-inline

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `Alignment` | `alert-plain-inline` | Left / Center / Right | Left: chữ chiếm phần còn lại và xuống dòng; Center, Right: một dòng, căn giữa hoặc phải. |
| `State` | `alert-plain-inline` | alt_info / alt_sucess / alt_error / alt_waring / alt_info_gray | Mức độ; `alt_info_gray` dùng icon info với chữ xám. |
| `Text Color` | `alert-plain-inline` | Color State / Color Default | Chữ theo màu mức độ, hoặc chữ đen (xám với `alt_info_gray`). `alt_info_gray` chỉ có Color Default. |

### toast-alert

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `Type` | `toast-alert` | Single line / Multi line / Interactive | Một dòng; tiêu đề + mô tả; tiêu đề + mô tả + hai nút hành động. |
| `State` | `toast-alert` | Sucess / Warning / Error / Info | Mức độ: nền, viền, chữ, icon, nút đóng và thanh tiến trình đổi màu theo. |
| `Animation` | `toast-alert` | Active run / Active overtime / Hidden | Thanh tiến trình đầy → đã chạy hết → toast ẩn (opacity 0). Code không áp dụng cho Interactive vì bản này không tự đóng. |
| `dismissible` | `toast-alert` | true / false | Hiện nút đóng. |

### inline-alert

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `State` | `inline-alert` | Info / Success / Error / Waring | Mức độ. |
| `Style` | `inline-alert` | Border Outlined / Border Left Outline / Filled Tinted / Filled Subtle (Main) / Filled Neutral / System Banner | Viền bốn cạnh, viền trái 2px, nền màu với chữ màu, nền màu với chữ đen (kiểu chính), nền xám nhạt với viền xám, dải toàn chiều rộng không bo góc. |
| `Requirement Info` | `inline-alert` | true / false | Thêm khung trắng chứa danh sách yêu cầu cuộn được, tiêu đề có chevron. |
| `Has Description` | `inline-alert` | true / false | Có dòng mô tả dưới tiêu đề. |
| `Button Action` | `inline-alert` | true / false | Thêm nút phụ và nút chính ở bên phải; chỉ có ở Filled Subtle (Main) và System Banner. |
| `alertTitle` · `alertMessage` · `dismissible` · `actionButton1` · `actionButton2` | `inline-alert` | true / false | Ẩn/hiện tiêu đề, mô tả, nút đóng và từng nút hành động. |

### _notification-alert (bộ nội bộ)

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `Line` | `_notification-alert` | 1 / 2 | Một dòng (căn giữa dọc) hoặc nhiều dòng (căn trên). |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Toast “Processing completed” xác nhận một thao tác vừa xong; inline-alert Filled Subtle báo “4/10 creative chưa đạt yêu cầu ảnh” kèm nút “Xem chi tiết” và “Chỉnh sửa”; alert-plain-inline báo lỗi ngay dưới một trường nhập; notification báo thay đổi giá cho toàn bộ tài khoản. Nội dung là text slot; ví dụ không xác nhận workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Icon mức độ** — SVG 20 × 20px, nền tròn màu và ký hiệu trắng; toast lỗi dùng ký hiệu x, các bộ còn lại dùng dấu chấm than.
2. **Tiêu đề** — Public Sans Medium 500, 14px, line-height 1,2.
3. **Mô tả** — Public Sans Regular 400, 14px, cách tiêu đề 4px.
4. **Nút đóng** — vùng bấm 24px (icon 16px), màu theo mức độ ở toast và xám ở inline; bản Ghost 20px ở một số inline-alert không mô tả.
5. **Thanh tiến trình** (toast một dòng, nhiều dòng) — cao 3px, phủ cạnh dưới, co dần trong 5 giây; toast Interactive không có.
6. **Nút hành động** — component Button có sẵn cỡ xs, không icon.
7. **Khung danh sách** (Requirement Info) — nền trắng, cuộn khi dài.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Icon mức độ | 20 × 20px · 1,25rem |
| Chữ | 14px · 0,875rem; nút hành động 13px · 0,8125rem |
| Khoảng cách icon–chữ | 12px · 0,75rem |
| Padding toast, inline, notification | Dọc 12px, ngang 16px · 0,75 / 1rem |
| Padding dọc khi có nút hành động, System Banner | 6px · 0,375rem |
| Khoảng cách giữa các nút hành động | 8px · 0,5rem; toast Interactive: nút cách khối chữ 12px, thụt trái 16px |
| Bo góc | 8px · 0,5rem; System Banner 0 |
| Toast rộng | Single line 314px (Error 340px); Multi line, Interactive 426px |
| Khoảng cách giữa các toast | 8px · 0,5rem, nhóm ở góc trên phải |
| Thanh tiến trình | Cao 3px, bo 16px |
| Khung danh sách | Padding 12px, cao 234px, khoảng cách 8px |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Nền theo mức độ | — | `surface/info-muted` · `surface/success-muted` · `surface/danger-muted` · `surface/warning-muted` | #ECEFFE · #ECFFEA · #FCECEB · #FFF7E8 |
| Viền toast | — | `border/info-muted` · `border/success-muted` · `border/error-muted` · `border/warning-muted` | #A6B7F8 · #99D194 · #F2A6A1 · #FDD993 |
| Viền inline Outlined / viền trái | — | `border/info` · `border/success` · `border/error` · `border/warning` | #3D63F0 · #229A16 · #E33E32 · #FAAD14 |
| Chữ theo mức độ | — | `text/info-on-surface` · `text/success-on-surface` · `text/danger-on-surface` · `text/warning-on-surface` | #385ADA · #1F8C14 · #CF382E · #E49D12 |
| Chữ mặc định | — | `text/secondary-black (main)` | #1F1F1F |
| Chữ xám | — | `text/gray-on-surface` | #7B7D80 |
| Thanh tiến trình | `component/icon/common/info` · `success` · `danger` · `warning` | — | #3D63F0 · #229A16 · #E33E32 · #FAAD14 |
| Nền và viền Filled Neutral | — | `surface/elevation` · `border/gray-stronger` | #FCFCFD · #DFE3E8 |
| Nền notification, khung danh sách | — | `surface/neutral-white` | #FFFFFF |
| Viền notification | — | `border/primary` | #048845 |
| Chữ nhấn notification | — | `text/primary-green` | #048845 |
| Thanh cuộn khung danh sách | `component/divider/divider-strong` | — | #E5E9ED |
| Padding và khoảng cách | — | `spacing/md` · `spacing/lg (Base)` · `spacing/sm` · `spacing/xs-plus` · `spacing/xs` | 12 · 16 · 8 · 6 · 4px |
| Bo góc | — | `radius/md` | 8px |
| Đổ bóng toast, notification | — | Style `Shadow/elevation-light/400` | 0 4px 8px −2px 5% · 0 12px 24px −6px 10% |

Một số token trong bảng chưa qua quality gate của SDS (tên theo giá trị, trùng nghĩa, độ tương phản thấp hoặc chứa khoảng trắng như `text/secondary-black (main)`, `spacing/lg (Base)`). Code bàn giao giữ giá trị Figma cho các token này thay vì dùng tên CSS, cho tới khi token được duyệt. Thời lượng mờ dần khi toast ẩn và easing của thanh tiến trình không có trong Figma — `needs-value`; code tạm dùng 200ms và tuyến tính; vị trí vùng toast (cách mép 16px) và lớp chồng cũng là giá trị tạm, chưa duyệt.

## Hướng dẫn dùng

**Khi dùng:**
- `alert-plain-inline`: lời nhắc ngắn gắn với một trường hoặc một khối, không cần nền.
- `toast-alert`: xác nhận kết quả một thao tác mà không làm gián đoạn người dùng; xếp nhóm ở góc trên phải, mới nhất ở trên. Bản Interactive (có nút) không tự đóng.
- `inline-alert`: thông tin cần ở lại trên trang cho tới khi xử lý; Filled Subtle (Main) là kiểu mặc định, System Banner cho dải thông báo toàn chiều rộng.
- `_notification-alert`: thông báo hệ thống áp dụng cho toàn trang (bộ nội bộ, dùng theo màn hình đã thiết kế).

**Khi không dùng:** Lỗi cần người dùng sửa ngay trong biểu mẫu — dùng trạng thái lỗi của chính trường nhập. Nội dung bắt buộc xác nhận trước khi tiếp tục — dùng Dialog. Không đặt thao tác quan trọng duy nhất trong toast tự đóng.

### Do

Một thông báo cho một sự kiện, tiêu đề nói rõ điều đã xảy ra (ví dụ minh họa “Processing completed”), cùng mức độ màu với nội dung: lỗi dùng Error, cảnh báo dùng Warning.

### Don't

Không xếp nhiều inline-alert khác mức độ chồng nhau cho cùng một vấn đề, và không dùng toast để báo lỗi cần người dùng đọc kỹ rồi xử lý — dùng inline-alert ở đúng vị trí.

## Trợ năng

Icon mức độ có văn bản thay thế (Thông tin, Thành công, Lỗi, Cảnh báo) để không phụ thuộc màu. Toast lỗi được đọc ngay (`role="alert"`), các toast khác được đọc khi rảnh (`role="status"`). Toast một dòng và nhiều dòng tạm dừng đếm giờ khi rê chuột, khi focus bàn phím ở bên trong và khi tab trình duyệt bị ẩn; toast có nút hành động không tự đóng để người dùng kịp thao tác; Esc hoặc nút đóng tắt ngay; khi người dùng giảm chuyển động, thanh tiến trình và hiệu ứng mờ không chạy. Nút đóng là phần tử `button` có nhãn “Đóng thông báo”; khung danh sách cuộn được bằng bàn phím. Màu chữ cảnh báo và chữ xám có độ tương phản thấp trên nền sáng; trang này không tuyên bố đạt WCAG.

## Chi tiết nguồn

<!-- sds-component-source -->

### Phạm vi, ngày và chất lượng nguồn

File Figma SmartAds Design System, chỉ frame chứa bốn bộ Alert (link ở Tài liệu nguồn); tài khoản đọc được xác minh là `info@smartads.tech`. Metadata, design context của 29 variant riêng lẻ cộng cả bộ `alert-plain-inline` (27 variant trong một lượt) và motion context của toast được đọc **02/12/2026**, chỉ đọc. Ngày `updated` của bài không thay ngày dữ liệu.

Kiểm kê, số đo, bind và asset nằm trong task `SDS-workspace/ui-builds/2026-12-alert/` (`source/inventory.json`, `source/design-reads.json`, `source/spec.md`, `source/token-map.json`). Product chỉ **Light** theo D9; breakpoint responsive sản phẩm `[NOT FOUND]`. Loại node component set của bốn bộ suy từ tên property `[UNVERIFIED]`. Lỗi đặt tên/thiết kế cho Designer: `source/designer-feedback.md`.

### Trạng thái xác minh

**117 variant** (máy đọc: `source/verification-status.json`, sinh bằng `tools/build-html.mjs`): đã đọc Figma **56** · suy từ biến thể cùng bộ **57** · `[UNVERIFIED]` **4**.

- `[UNVERIFIED]` — 4 ô `inline-alert` Requirement Info · Filled Neutral (bốn mức độ): màu tiêu đề chưa có nguồn; trang minh họa ghi chú thay vì mẫu.
- Suy từ biến thể cùng bộ, chưa đối chiếu Figma: `toast-alert` 25 ô (Multi line Warning/Error/Info, Active overtime và Hidden ngoài bản Single line Sucess); `inline-alert` 32 ô (viền Border Outlined Success, các mức độ chưa đọc của Filled Tinted, Has Description=false, Button Action, System Banner và Requirement Info).
- `alert-plain-inline` (27) và `_notification-alert` (2): đã đọc đủ.

### Nút bên trong và khác biệt

Nút hành động là component Button có sẵn: toast Sucess dùng Secondary Tinted xs; toast Error/Warning/Info dùng Error Tint / Warning Tint / Info Tint xs của bộ button-state; inline-alert dùng Secondary Gray xs và Primary xs. Mỗi nút là một phần tử `button` với class `sa-button sa-button--<kiểu> sa-button--xs`, chỉ chứa nhãn; hover, focus bàn phím, nhấn và disabled đổi ngay trên nút đó bằng CSS (`out/native/button-slot.css`, giá trị lấy từ dữ liệu Figma của component Button); muốn dùng cần nạp CSS này. Nút đóng là component Button Close riêng, code chỉ dựng phần nhìn thấy ở trạng thái mặc định; hover/focus của nó chưa có nguồn, vòng focus 3px xanh nhạt trong code là đề xuất chờ duyệt. Chevron của Requirement Info chỉ là hình: Figma không có biến thể thu gọn, hành vi mở/thu gọn `[NOT FOUND]` và đang chờ Designer.

### Asset, token và chưa xác minh

14 SVG nguyên bản từ Figma (icon mức độ dùng chung giữa các bộ khi trùng byte; icon lỗi của toast khác), font Public Sans 400/500/600 kèm OFL. Bảng bind 49 variable: 9 khớp repo, 20 qua gate chưa có code, 15 chưa qua gate, 5 không có trong snapshot (`typography/font-size/fs-xl`, `margin/4`, `margin/8`, `padding/2`, `text/text-white-on-color`). Thanh cuộn tùy biến của khung danh sách được thay bằng thanh cuộn native tô màu `component/divider/divider-strong`.

### Source dùng chung và cách chạy

Native handoff: `SDS-workspace/ui-builds/2026-12-alert/out/native/alert.css`, `alert.html`, `alert.js`; phục vụ thư mục `out/` qua HTTP rồi mở `/native/`. `initAlerts(root)` gắn nút đóng và toast có sẵn, trả về hàm gỡ listener; `showToast(region, element, { returnFocus })` chèn toast mới vào vùng thông báo.
