---
title: Date Picker
description: Chọn ngày và khoảng ngày với lịch một tháng, hai tháng, danh sách khoảng thời gian và trường nhập.
section: Components
updated: 03/12/2026
status: in-review
sources:
  - label: Figma SmartAds Design System — Date Picker
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=14155-203356&m=dev
---

## Playground

<!-- sds-playground -->

Chọn mẫu nguồn để xem và sao chép cùng mã HTML/CSS/JavaScript thuần; thiết kế sản phẩm chỉ có Light mode.

## Biến thể

Catalog gồm 35 variant đã đọc trực tiếp từ Figma ngày 03/12/2026: 11 Date Picker, 10 panel và 14 calendar cell.

### Date Picker

<!-- sds-variants -->

11 mẫu trigger theo State, PC/Mobile và đóng/mở.

### Primitive — panel lịch

<!-- sds-date-picker-panels -->

10 panel của primitive-data-picker: hai Style title × năm Type, gồm Month, Year, Months, Period months và Input Months/Input months.

### Primitive — calendar cell

<!-- sds-date-picker-cells -->

14 mẫu của primitive-calendar-cell gồm ngày, khoảng chọn, tháng và List Items; mỗi mẫu thuộc đúng inventory nguồn, không tạo tổ hợp mới.

### Thuộc tính Figma

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `State` | `_date-picker` | Placeholder / Default / Hover / Press / Focus | Placeholder và Default có PC/Mobile; Hover, Press, Focus chỉ có PC đóng. |
| `Show Date Picker` | `_date-picker` | true / false | Các mẫu true luôn đi cùng Open true; không suy ra mọi tổ hợp Boolean. |
| `Open` | `_date-picker` | true / false | Mở panel dưới trigger hoặc chỉ hiện trigger. |
| `Devices` | `_date-picker` | PC / Mobile | PC mở panel hai tháng với danh sách khoảng và trường nhập; Mobile mở panel một tháng. Đây là hai mẫu nguồn, chưa xác minh breakpoint. |
| `Style title` | `primitive-data-picker` | Style 1 / Style 2 | Style 1 dùng nút điều hướng nhẹ; Style 2 dùng nút có nền trắng, viền và bo góc. |
| `Type` | `primitive-data-picker` | Month / Year / Months / Period months / Input Months / Input months | Mỗi style có năm loại; tên Input Months và Input months giữ khác biệt hoa/thường của nguồn. |
| `Type` | `primitive-calendar-cell` | Active date / Active Last month / From date / Start date / Selected date / End date / To date / Start week of last moth / Slected date of last month / End week of last month / Active year / Slected year / List Items | Giữ nguyên tên Figma, kể cả lỗi chính tả; List Items có hai trạng thái Select. |
| `Months` | `primitive-calendar-cell` | true / false | true ở Active year, Slected year; false ở các cell ngày và List Items. |
| `Select` | `primitive-calendar-cell` | true / false | true ở From date, To date, Slected year và một mẫu List Items; không tạo thêm tổ hợp. |

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Chọn khoảng ngày cho một báo cáo bằng lịch PC; dùng lịch một tháng khi cần ít không gian ngang; dùng panel Year để chọn tháng trong một năm. Các ví dụ này không xác nhận workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Trigger** — nhãn Select dates hoặc khoảng ngày và SVG calendar gốc ở bên phải; Hover, Press và Focus giữ cùng thứ tự nhãn → icon theo lượt đối chiếu nguồn mới nhất.
2. **Tiêu đề lịch** — tháng/năm ở giữa hai nút điều hướng; Style 1 và Style 2 giữ hình thức nút khác nhau.
3. **Lưới lịch** — tuần bắt đầu từ Chủ nhật, bảy cột; ngày ngoài tháng dùng chữ xám. Hai đầu khoảng dùng layer tròn xanh 40 × 40px độc lập với chiều cao hàng; From date nối bên phải, To date nối bên trái bằng nửa nền xanh nhạt rộng 20px.
4. **Danh sách khoảng** — Today, Yesterday, Last 7 Days, Last 14 Days, Last 30 Days, Last 60 Days, Custom Range; mẫu nguồn chọn Last 60 Days.
5. **Footer** — Cancel và Apply ở Month; Input Months có thêm hai trường ngày và mũi tên nối. Months và Period months không có footer.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Trigger Default | 214 × 40px · 13,375 × 2,5rem |
| Trigger Placeholder đóng / mở | 142 / 143 × 40px · 8,875 / 8,9375 × 2,5rem |
| Khoảng cách trigger–panel | 8px · 0,5rem; panel căn phải với trigger |
| Month | 312 × 397px · 19,5 × 24,8125rem |
| Year | 312 × 268px · 19,5 × 16,75rem |
| Months | 641 × 337px · 40,0625 × 21,0625rem |
| Period months | 788 × 337px · 49,25 × 21,0625rem |
| Input Months Style 1 | 771 × 401px · 48,1875 × 25,0625rem |
| Input months Style 2 | 787 × 409px · 49,1875 × 25,5625rem |
| Cell ngày / cell tháng độc lập | 40 × 40px / 58 × 40px · 2,5rem / 3,625 × 2,5rem |
| Layer tròn From date / To date | 40 × 40px · 2,5rem; không co thành ellipse khi hàng lịch thấp hơn |
| Icon trigger / điều hướng | 20 × 20px / 16 × 16px · 1,25rem / 1rem |
| Nút điều hướng | 32 × 32px · 2rem |
| Chữ | Public Sans, 14px · 0,875rem, line-height 1,2; Regular 400, Medium 500, tiêu đề thứ Semi 600 |
| Bo panel / cell tháng chọn | 8px / 6px · 0,5rem / 0,375rem |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Nền panel | — | `background/neutral` | #FFFFFF |
| Nền ngày đầu/cuối chọn | — | `surface/primary` | #048845 |
| Dải khoảng ngày | `component/button/surface/primary-subdued/default` | — | #DFFCDD |
| Khoảng thời gian đang chọn | `component/button/surface/primary-subdued/select` | — | #F4FFF4 |
| Nút Apply | `component/button/surface/primary-accent/default` | — | #048845 |
| Viền Press | — | `border/primary` | #048845 |
| Viền Focus | `component/button/border/focus/focus` | — | #8CC8A9 |
| Chữ mặc định / nhãn trigger | — | `text/secondary-black (main)` / `text/on-primary-black-weak` | #1F1F1F / #3C4043 |
| Chữ xanh / chữ trên nền chọn | — | `text/primary-green` / `text/primary-white` | #048845 / #FFFFFF |
| Ngày ngoài tháng / ngoài tháng trong khoảng | — | `text/gray` / `text/gray-on-surface` | #9EA1A5 / #7B7D80 |
| Viền trigger / divider | — | `border/gray-stronger` / `border/gray-muted` | #DFE3E8 / #EAECF0 |
| Khoảng cách | — | `spacing/xs` / `spacing/sm` / `spacing/sm-plus` / `spacing/md` / `spacing/lg (Base)` | 4 / 8 / 10 / 12 / 16px |
| Bo góc | — | `radius/sm-plus` / `radius/md` / `radius/full` | 6 / 8 / 999px |

Tên token ở bảng là binding nguồn, không có nghĩa tất cả đã qua quality gate. Các tên chữ, viền xám, surface/neutral-white, spacing/lg (Base), typography/size/fs-2xl đang ở gate E của snapshot; code giữ giá trị nguồn thay vì công bố chúng thành token đã duyệt. Các tên padding/6, padding/none, margin/4, Text/text-white-on-color và text/black-inverse có trong definitions live nhưng chưa có trong snapshot token của repo. Mã mới chỉ dùng CSS token A/B đã xác minh; mapping và ngoại lệ nằm trong tài liệu nguồn.

## Hướng dẫn dùng

**Khi dùng:** chọn một ngày hoặc khoảng ngày, xem hai tháng liền nhau, nhập ngày chính xác hoặc chọn nhanh khoảng thời gian.

**Không dùng:** chọn giờ, múi giờ, ngày bị khóa theo chính sách sản phẩm hoặc validation Error/Disabled; thiết kế được giao chưa có những biến thể này.

### Do

Giữ nhãn và giá trị ngày rõ ràng; dùng cùng một định dạng ngày trong thao tác nhập và kết quả. Cho người dùng xem lại khoảng trước khi Apply; Cancel giữ kết quả đã xác nhận.

### Don't

Không coi độ rộng PC/Mobile trong specimen là breakpoint sản phẩm; không tự thêm state Error, Disabled, size hay Dark. Không coi các giá trị lịch mẫu là dữ liệu của tài khoản hoặc ngày hiện tại.

## Trợ năng

Trigger, nút đổi tháng và các ngày cần tên truy cập rõ ràng; điều hướng và chọn ngày phải dùng được bằng bàn phím. Mã minh họa cần giữ focus, trả focus về trigger khi đóng, hỗ trợ nhiều instance và không chỉ dùng màu để báo khoảng chọn. Cách xử lý Escape, phím mũi tên, xác nhận và validation là hành vi của bản triển khai; Figma được đọc chưa xác minh prototype hoặc chính sách sản phẩm cho các hành vi này.

## Chi tiết nguồn

<!-- sds-component-source -->

- Nguồn duy nhất: file `cRZ5kIi4kD6j9lh1dbh5mh`, node `14155:203356`; whoami xác minh `info@smartads.tech`; đọc ngày 03/12/2026, chỉ đọc, không sửa Figma.
- Task `SDS-workspace/ui-builds/2026-12-date-picker/source/`: inventory.json và coverage.json đối chiếu 35 variant với 22 high-fidelity contexts; mỗi context có mã nguồn tham chiếu và screenshot. Root context sparse chỉ dùng cho inventory, không dùng làm code triển khai.
- Đối chiếu bổ sung cùng ngày tại `SDS-workspace/ui-builds/2026-12-date-picker-align/source/`: metadata và ảnh mới của set `_date-picker`, high-fidelity contexts Hover/Focus/Press thay thế bằng chứng thứ tự icon cũ của ba state này. Cả ba đều có nhãn trước, icon bên phải; panel mở vẫn căn phải với trigger. SVG mới khớp byte với asset đã cache.
- Đối chiếu primitive tại `SDS-workspace/ui-builds/2026-12-date-picker-primitives/source/`: set calendar-cell vẫn có 14 variant thuộc inventory 35 đã có; mười panel là nhóm primitive-data-picker riêng. High-fidelity context mới và metadata hai layer Date xác nhận đường kính 40px ở cả hai trục; thay thông tin chiều cao auto trong context cũ. Khi hàng specimen thấp hơn, giữ layer tròn độc lập và căn giữa; không đổi chiều cao hàng/panel để che sai lệch. Ba catalog hiển thị đúng nhóm 11 trigger / 10 panel / 14 cell, không chỉ ẩn primitive trong bộ lọc.
- asset-map.json giữ 29 tham chiếu SVG, 5 nhóm byte giống nhau, SHA-256 và root dimensions; asset được tải nguyên bản, screenshot chỉ là mục tiêu đối chiếu.
- token-contract.json đối chiếu tên live với gate snapshot; used-variable-definitions.json chỉ đọc binding trong subtree Date Picker, không phải dump toàn file.
- Giá trị mẫu khác nhau giữa các lớp: trigger `01/10/2023 - 31/10/2024`; footer `26/10/2024` → `04/11/2024`; vùng highlight của lịch là ngày 30 → 5. Catalog tĩnh giữ đúng từng specimen. Không suy ra chính sách chọn khoảng từ sự khác biệt này; runtime tương tác phải ghi rõ quy tắc minh họa.
- Mã HTML/CSS/JavaScript bàn giao và preview dùng cùng source native trong website/src/lib/date-picker/; phụ thuộc font Public Sans và SVG local. Website React chỉ làm shell/viewer; normal build không phụ thuộc thư mục task. Chi tiết file và lệnh chạy do README website mô tả.
- Chưa xác minh: breakpoint sản phẩm, time zone/locale nghiệp vụ, min/max date, Disabled/Error, lịch ngoài Light, prototype chính thức và quy tắc tính shortcut theo ngày hiện tại. Không có token hoặc quy tắc mới được phát hành trong task này.
