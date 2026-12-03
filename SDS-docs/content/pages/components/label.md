---
title: Label
description: Nhãn chữ cho trường nhập và nội dung — nhãn có dấu bắt buộc, khối tiêu đề và mô tả, bộ đếm ký tự, văn bản hỗ trợ và độ mạnh mật khẩu.
section: Components
updated: 03/12/2026
status: draft
sources:
  - label: SmartAds Design System — Label (năm bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5991-56758&m=dev
  - label: SmartAds Design System — primitive-label
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5990-62069&m=dev
  - label: SmartAds Design System — _content-label (bộ nội bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5991-56782&m=dev
  - label: SmartAds Design System — _count-character (bộ nội bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6011-112726&m=dev
  - label: SmartAds Design System — _hint-text (bộ nội bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=5999-137736&m=dev
  - label: SmartAds Design System — _password-strength (bộ nội bộ)
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=6002-108383&m=dev
---

## Playground

<!-- sds-playground -->

Chọn bộ (primitive-label, content-label, đếm ký tự, văn bản hỗ trợ, độ mạnh mật khẩu) và các property của bộ đó để xem mẫu và mã. Preview và mã HTML/CSS/JavaScript dùng chung source Light; avatar là component Avatar có sẵn, badge là Badge tạm.

## Biến thể

<!-- sds-variants -->

Label gồm năm bộ trong Figma, cùng font Public Sans, line-height 1,2. `primitive-label` là nhãn dùng trực tiếp; bốn bộ còn lại là **bộ nội bộ** (tên bắt đầu bằng `_`): thành phần con đặt bên trong component khác như ô nhập, menu thả xuống hoặc ô mật khẩu.

| Bộ mẫu | Số variant | Dùng cho |
| --- | ---: | --- |
| `primitive-label` | 20 | Nhãn chữ quan trọng, kèm dấu bắt buộc, chữ phụ “(Option)”, badge và icon thông tin. |
| `_content-label` | 10 | **Bộ nội bộ.** Tiêu đề và mô tả, có thể kèm chấm trạng thái, badge, hoặc avatar với tên và email. |
| `_count-character` | 12 | **Bộ nội bộ.** Số ký tự đã nhập trên số tối đa, đặt dưới ô nhập. |
| `_hint-text` | 22 | **Bộ nội bộ.** Văn bản hỗ trợ dưới ô nhập hoặc menu thả xuống; bản Suggest hiện gợi ý. |
| `_password-strength` | 8 | **Bộ nội bộ.** Thanh mức độ và danh sách yêu cầu, dưới ô nhập mật khẩu. |

Catalog dùng đúng **72 variant thực có**, không nhân property thành tổ hợp mới. Tên property và giá trị giữ nguyên Figma, kể cả chính tả gốc `Weigh`, `Sucess`.

### primitive-label

“Một phương pháp đơn giản để hiển thị văn bản quan trọng, được bổ sung thêm nhiều yếu tố đi kèm khác nhau.” (mô tả trong Figma)

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `Size` | `primitive-label` | xs / sm / md / lg / xl | Cỡ chữ nhãn 13 / 14 / 16 / 18 / 20px. |
| `Weigh` | `primitive-label` | Bold 700 / Semi 600 / Medium 500 / Regular 400 | Độ đậm của chữ nhãn. |
| `required` · `sublabel` · `tag` · `information` | `primitive-label` | true / false | Dấu “*” đỏ, chữ phụ “(Option)”, badge “Beta”, icon thông tin. |

### _content-label (bộ nội bộ)

“Một cách hiệu quả để hiển thị văn bản và mô tả, kèm theo tùy chọn thêm biểu tượng, ảnh đại diện và nhiều hơn nữa.”

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `label` | `_content-label` | Default / Title & Badge / Sub & Badge / Avatar Default / Avatar image | Tiêu đề + mô tả; thêm badge cạnh tiêu đề; thêm badge cạnh mô tả; avatar chữ viết tắt; avatar ảnh. |
| `Dot` | `_content-label` | true / false | Chấm đỏ trước mô tả (ba label chữ). |
| `Size` | `_content-label` | lg / md | md chỉ có ở hai label avatar: avatar 32px, tên 14px, email 12px. |
| `Switch Account` | `_content-label` | true / false | Vòng mũi tên quanh avatar nhỏ (chỉ Size md). |
| `title` · `subtitle` · `badge` · badge Transaction / System / Campaign / Creative · `dot` | `_content-label` | true / false | Ẩn/hiện tiêu đề, mô tả, badge và chấm. |

### _count-character (bộ nội bộ)

“Hiển thị số lượng kí tự được điền vào ô nhập liệu.”

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `Color` | `_count-character` | Green / Yellow / Red / Black | Màu của số ký tự hiện tại; “/”, số tối đa và “Characters” luôn xám. |
| `Size` | `_count-character` | lg / md / sm | Cỡ chữ 14 / 13 / 12px. |
| `helpText` | `_count-character` | true / false | Chữ “Characters”. |

### _hint-text (bộ nội bộ)

“Văn bản hỗ trợ và được định vị bên dưới các thành phần khác nhau, chẳng hạn như ô nhập văn bản và menu thả xuống.”

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `State` | `_hint-text` | Default / Error / Warning / Brand / Sucess / Disable | Màu chữ và icon. |
| `Suggest` | `_hint-text` | true / false | Icon # + “Suggest:” + gợi ý màu theo State; không có bản Sucess. |
| `Size` | `_hint-text` | lg / md | Chữ 14 / 12px, icon 16 / 14px. |
| `iconLeading` | `_hint-text` | true / false | Icon đầu dòng. |

### _password-strength (bộ nội bộ)

“Thành phần hiển thị mức độ bảo mật của mật khẩu, nằm bên dưới ô nhập mật khẩu.”

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `level` | `_password-strength` | Weak / Moderate / Strong | Số vạch tô màu và tiêu đề. |
| `Error` | `_password-strength` | 0 / 1 / 2 / 3 / 5 | Số yêu cầu đang báo lỗi (đỏ). |
| `Confirm` | `_password-strength` | true / false | Có ở Strong và một bản Moderate; ý nghĩa chưa được mô tả trong Figma. |

Năm yêu cầu (chữ đúng Figma): “Password can't be blank”, “Minimum 12 characters”, “At least one number & special character”, “At least one lowercase & uppercase letter”, “Password must match”. Figma có 8 tổ hợp; quy tắc tính mức độ chưa có (`needs-value`).

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Một trường “Tên chiến dịch” có `primitive-label` sm Semi với dấu bắt buộc, `_hint-text` md bên dưới và `_count-character` sm đếm ký tự khi gõ; một ô mật khẩu có `_password-strength` hiện yêu cầu chưa đạt; một dòng chọn tài khoản dùng `_content-label` avatar với tên và email. Nội dung là text slot; ví dụ không xác nhận workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Chữ nhãn** — Public Sans, độ đậm theo `Weigh`, màu đen chính.
2. **Dấu bắt buộc** — “*” đỏ, cách chữ 1px.
3. **Chữ phụ** — “(Option)” Regular, xám.
4. **Badge** — “Beta”, “Campaign”, “Transaction”… Badge tạm, sẽ thay bằng component Badge (xem Chi tiết nguồn).
5. **Icon thông tin** — 16px, là phần kích hoạt tooltip.
6. **Avatar** — component Avatar có sẵn: chữ viết tắt nền xanh hoặc ảnh, 48 / 32 / 24px.
7. **Icon trạng thái** — icon của văn bản hỗ trợ (16 / 14px) và icon từng yêu cầu mật khẩu (20px).
8. **Thanh mức độ** — ba vạch cao 4px.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Cỡ chữ nhãn | xl 20px · lg 18px · md 16px · sm 14px · xs 13px (1,25 · 1,125 · 1 · 0,875 · 0,8125rem); ở xl dấu “*” và “(Option)” 18px, ở xs dấu “*” 14px |
| Khoảng cách nhãn ↔ badge ↔ icon thông tin | 4px · 0,25rem · 8px · 0,5rem |
| Badge pill | md, sm, xs: padding 2 × 6px, chữ 10px · lg, xl: padding 4 × 8px, chữ 12px |
| Badge thẻ (content-label) | padding 4 × 8px, chữ 12px, bo 6px |
| Content-label | tiêu đề ↔ mô tả 2px; chấm 6px cách chữ 6px; avatar ↔ chữ 8px |
| Đếm ký tự | chữ 14 / 13 / 12px, khoảng cách 1px |
| Văn bản hỗ trợ | chữ 14 / 12px, icon 16 / 14px, khoảng cách 4px |
| Độ mạnh mật khẩu | đệm trên 6px; vạch cao 4px, cách 8px; tiêu đề ↔ danh sách 12px; mục: icon 20px + chữ 14px, cách 8px |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Chữ nhãn | — | `text/secondary-black (main)` | #1F1F1F |
| Dấu bắt buộc, lỗi | — | `text/danger` | #E33E32 |
| Chữ phụ, mô tả, hint mặc định | — | `text/gray-on-surface` | #7B7D80 |
| Chữ xám (đếm ký tự, yêu cầu chưa xét) | — | `text/gray` | #9EA1A5 |
| Thành công, cảnh báo, thương hiệu, vô hiệu | — | `text/success` · `text/warning` · `text/primary-green` · `text/disable` | #229A16 · #FAAD14 · #048845 · #CBCFD3 |
| Nền badge | — | `surface/success-muted` · `surface/danger-muted` · `surface/warning-muted` | #ECFFEA · #FCECEB · #FFF7E8 |
| Vạch mật khẩu | `component/icon/common/primary-disable` · `danger` · `warning` · `success` | — | #CBCFD3 · #E33E32 · #FAAD14 · #229A16 |
| Khoảng cách | — | `spacing/hairline` · `spacing/xxs` · `spacing/xs` · `spacing/xs-plus` · `spacing/sm` · `spacing/md` | 1 · 2 · 4 · 6 · 8 · 12px |
| Bo góc badge | — | `radius/full` · `radius/sm-plus` | 999 · 6px |
| Cỡ chữ | — | `typography/size/fs-base 1` · `fs-xxl` · `fs-xs` · `fs-2xl` · `fs-xl` · `fs-lg` · `fs-sm` | 20 · 18 · 16 · 14 · 13 · 12 · 10px |

Các token màu chữ và cỡ chữ trong bảng chưa qua quality gate của SDS (tên theo giá trị, trùng nghĩa, thang cỡ chữ không theo thứ tự hoặc độ tương phản thấp). Code bàn giao giữ giá trị Figma cho các token này thay vì dùng tên CSS, cho tới khi token được duyệt. Chữ của độ mạnh mật khẩu, khoảng cách 1 / 6 / 8px trong nhãn và vạch mật khẩu là giá trị Figma không gắn token.

## Hướng dẫn dùng

**Khi dùng:**
- `primitive-label`: nhãn của trường nhập, nhóm tùy chọn hoặc khối nội dung; dùng dấu “*” cho trường bắt buộc và “(Option)” cho trường không bắt buộc.
- `_content-label`: dòng tiêu đề + mô tả trong danh sách, thẻ hoặc menu tài khoản; bản avatar cho người dùng/tài khoản, Switch Account cho mục đổi tài khoản.
- `_count-character`: dưới ô nhập có giới hạn ký tự.
- `_hint-text`: hướng dẫn, lỗi hoặc gợi ý ngay dưới ô nhập hoặc menu thả xuống.
- `_password-strength`: dưới ô nhập mật khẩu khi tạo hoặc đổi mật khẩu.

**Khi không dùng:** Thông báo cấp trang hoặc kết quả thao tác — dùng Alert. Nhãn trạng thái độc lập — dùng Badge. Nội dung giải thích dài — dùng Tooltip hoặc văn bản trang.

### Do

Một nhãn ngắn cho mỗi trường, dấu “*” khớp với ô nhập bắt buộc, văn bản hỗ trợ đổi sang Error khi trường lỗi và nói rõ cách sửa.

### Don't

Không dùng màu làm tín hiệu duy nhất cho lỗi hoặc mức độ mật khẩu: luôn kèm chữ của văn bản hỗ trợ hoặc tiêu đề mức độ, và icon có văn bản thay thế.

## Trợ năng

Dấu “*” chỉ là hình; trạng thái bắt buộc nằm trên ô nhập (`required`). Nhãn nối với ô nhập bằng phần tử `label`; văn bản hỗ trợ và bộ đếm ký tự nối bằng `aria-describedby`, bộ đếm cập nhật lịch sự (`aria-live="polite"`). Icon lỗi, cảnh báo, thành công và icon từng yêu cầu mật khẩu có văn bản thay thế; thanh mức độ bị ẩn với trình đọc màn hình vì tiêu đề đã nói mức. Avatar trong content-label là trang trí vì tên đã hiển thị. Màu chữ xám, cảnh báo và vô hiệu có độ tương phản thấp trên nền sáng; trang này không tuyên bố đạt WCAG.

## Chi tiết nguồn

<!-- sds-component-source -->

### Phạm vi, ngày và chất lượng nguồn

File Figma SmartAds Design System, chỉ frame chứa năm bộ Label và năm ghi chú mô tả (link ở Tài liệu nguồn); tài khoản đọc được xác minh là `info@smartads.tech`. Metadata, design context của cả năm bộ (mã điều kiện cho từng variant), năm ghi chú và ảnh chụp được đọc **03/12/2026**, chỉ đọc. Ngày `updated` của bài không thay ngày dữ liệu.

Kiểm kê, số đo, bind và asset nằm trong task `SDS-workspace/ui-builds/2026-12-label/` (`source/inventory.json`, `source/design-reads.json`, `source/spec.md`, `source/token-map.json`). Product chỉ **Light** theo D9; breakpoint responsive sản phẩm `[NOT FOUND]`. Loại node component set và tên gốc các boolean property `[UNVERIFIED]`. Lỗi đặt tên/thiết kế cho Designer: `source/designer-feedback.md`.

### Trạng thái xác minh

**72 variant** (máy đọc: `source/verification-status.json`, sinh bằng `tools/build-html.mjs`): đã đọc Figma **72** · suy từ biến thể cùng bộ **0** · `[UNVERIFIED]` **0**.

- `needs-value`: ngưỡng đổi màu của bộ đếm ký tự; quy tắc tính mức độ mật khẩu (Figma chỉ có năm dòng yêu cầu); nội dung tooltip của icon thông tin.
- `[UNVERIFIED]`: ý nghĩa `Error`, `Confirm` của độ mạnh mật khẩu và ý nghĩa chấm Dot.
- `[NOT FOUND]`: hành vi của Switch Account.
- Figma giữ nguyên lệch: ở độ mạnh mật khẩu, Moderate · Error 0 có hai yêu cầu chữ xám đi với icon xanh, Moderate · Error 2 · Confirm có ba yêu cầu chữ xanh đi với icon xám và tiêu đề “Weak password”; code giữ đúng như Figma và đã báo Designer.

### Thành phần nhúng và khác biệt

**Avatar** là component Avatar có sẵn: `out/native/avatar.css` chép nguyên quy tắc CSS của bài Avatar; mỗi avatar là một phần tử `.sa-avatar` (chữ viết tắt nền xanh hoặc ảnh), trạng thái của Avatar viết bằng CSS trên chính phần tử, không chép khung trạng thái.

**Badge tạm.** SDS chưa có component Badge, nên Label vẽ tối thiểu badge trong CSS của Label với class `sa-label__badge--draft` (pill nhỏ, pill lớn, thẻ bo 6px; màu thành công, lỗi, cảnh báo). **TẠM – thay bằng component Badge khi có.** Vị trí dùng: nhãn “Beta” của primitive-label (mọi size) và của tiêu đề/tên trong content-label; “Campaign” ở Title & Badge; “Transaction” (và System, Campaign, Creative khi bật) ở Sub & Badge. Danh sách đầy đủ để thay: `source/spec.md` §9.

Icon thông tin chỉ là hình: tooltip là component riêng, chưa có trong tài liệu SDS. Độ rộng cố định trong Figma (300, 276, 323, 480px…) chuyển thành rộng theo vùng chứa; yêu cầu mật khẩu được xuống dòng khi hẹp.

### Asset, token và chưa xác minh

29 SVG nguyên bản từ Figma (icon thông tin, icon và hashtag của văn bản hỗ trợ theo trạng thái và cỡ, chấm, vòng Switch Account, bốn icon yêu cầu mật khẩu), ảnh avatar mẫu của Figma dùng chung với trang Avatar, font Public Sans 400/500/600/700 kèm OFL. Bảng bind 32 variable: 5 khớp repo, 12 qua gate chưa có code, 15 chưa qua gate (7 cỡ chữ, 8 màu chữ).

### Source dùng chung và cách chạy

Native handoff: `SDS-workspace/ui-builds/2026-12-label/out/native/label.css`, `label.html`, `label.js`, `avatar.css`; phục vụ thư mục `out/` qua HTTP rồi mở `/native/`. `initCountCharacter(root)` gắn bộ đếm ký tự với ô nhập (`data-sa-count-for`) và trả về hàm gỡ listener; `setPasswordStrength(element, state)` vẽ lại thanh, tiêu đề và từng yêu cầu theo trạng thái truyền vào, không tự chấm mật khẩu.
