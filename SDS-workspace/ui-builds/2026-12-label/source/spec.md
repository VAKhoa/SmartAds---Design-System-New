# Label — spec bàn giao (giai đoạn 1)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `Body` 5991:56758, đọc **03/12/2026** bằng Figma MCP chỉ đọc (whoami = info@smartads.tech; 17 lượt gọi, 0 lượt ghi). Chỉ Light (D9). Kiểm kê: `inventory.json` (5 bộ, 72 variant). Số đo: `design-reads.json`. Token: `token-map.json` (32 variable: A 5 · B 12 · E 15). Trạng thái xác minh: `verification-status.json` (read 72). Asset: `asset-map.json`. Avatar nhúng: `avatar-slot.json`.

## 1. Năm bộ

| Bộ Figma | Node set | Variant | Property | Ghi chú (Supporting text của Note) |
| --- | --- | ---: | --- | --- |
| `primitive-label` | 5990:62069 | 20 / 20 | Size (xs, sm, md, lg, xl) · Weigh (Bold 700, Semi 600, Medium 500, Regular 400) · boolean `information`, `required`, `sublabel`, `tag` | “Một phương pháp đơn giản để hiển thị văn bản quan trọng, được bổ sung thêm nhiều yếu tố đi kèm khác nhau.” |
| `_content-label` | 5991:56782 | 10 / 40 | Dot · label (Default, Title & Badge, Sub & Badge, Avatar Default, Avatar image) · Size (lg, md) · Switch Account · boolean `title`, `subtitle`, `badge`, `badgeTransaction`, `badgeSystem`, `badgeCampaign`, `badgeCreative`, `dot` | **Bộ nội bộ.** “Một cách hiệu quả để hiển thị văn bản và mô tả, kèm theo tùy chọn thêm biểu tượng, ảnh đại diện và nhiều hơn nữa.” |
| `_count-character` | 6011:112726 | 12 / 12 | Color (Green, Yellow, Red, Black) · Size (lg, md, sm) · boolean `helpText` | **Bộ nội bộ.** “Hiển thị số lượng kí tự được điền vào ô nhập liệu” |
| `_hint-text` | 5999:137736 | 22 / 24 | State (Default, Error, Warning, Brand, Sucess, Disable) · Suggest · Size (lg, md) · boolean `iconLeading` | **Bộ nội bộ.** “Văn bản hỗ trợ và được định vị bên dưới các thành phần khác nhau, chẳng hạn như ô nhập văn bản và menu thả xuống.” Không có Suggest=true · Sucess. |
| `_password-strength` | 6002:108383 | 8 / 30 | level (Weak, Moderate, Strong) · Error (0, 1, 2, 3, 5) · Confirm | **Bộ nội bộ.** “Thành phần hiển thị mức độ bảo mật của mật khẩu, nằm bên dưới ô nhập mật khẩu.” |

Bộ có tên bắt đầu `_` là **bộ nội bộ** (thành phần con dùng bên trong component khác như ô nhập, dropdown, mật khẩu). Tên property/giá trị giữ nguyên Figma, kể cả `Weigh`, `Sucess`, `icon/componet` (xem `designer-feedback.md`). Tên boolean là tên MCP sinh (camelCase), tên gốc `[UNVERIFIED]`.

## 2. Anatomy và số đo (px, cơ sở 16px)

| Bộ | Phần | Giá trị |
| --- | --- | --- |
| primitive-label | Khoảng cách | khối chữ+badge ↔ icon thông tin 8 (spacing/sm) · chữ ↔ badge 4 (spacing/xs) · chữ ↔ “*” ↔ “(Option)” 1 (literal) |
| | Cỡ chữ (nhãn / “*” / “(Option)”) | xl 20/18/18 · lg 18 · md 16 · sm 14 · xs 13/14/13; line-height 1.2 |
| | Độ đậm | nhãn theo Weigh 700/600/500/400; “*” 700, riêng md/sm/xs + Medium/Regular là 400; “(Option)” 400 |
| | Badge “Beta” (TẠM) | md/sm/xs: padding 2 × 6, chữ 10 · lg/xl: padding 4 × 8, chữ 12; bo full |
| | Icon thông tin | khung 16, hình 14 × 14 (#9EA1A5) |
| | Cao (metadata) | xl 24 · lg 22 · md 19 · sm 17 · xs 17 |
| _content-label | Cột chữ | gap 2 (spacing/xxs); rộng Figma 300 (chữ) / 276 (avatar), code fluid 100% |
| | Tiêu đề | primitive-label md Bold (“Title here”) |
| | Mô tả / subtitle | 14 Regular #7B7D80; Dot=true: chấm 6 (SVG 10) + chữ, gap 6 |
| | Title & Badge | hàng tiêu đề gap 8 + badge thẻ “Campaign” (TẠM, bo 6, padding 4 × 8, chữ 12, warning) |
| | Sub & Badge | subtitle min-height 22, nhóm badge gap 4: “Transaction” (TẠM, success) |
| | Avatar lg / md | avatar 48 / 32 + cột: tên Medium 16 / SemiBold 14 + badge “Beta”; email 14 / 12; hàng gap 8 |
| | Switch Account (md) | khung 32: avatar xs 24 ở giữa + vòng Union 31 |
| _count-character | Hàng | gap 1 (spacing/hairline); chữ lg 14 · md 13 · sm 12; số hiện tại + “/” + tối đa SemiBold 600, “Characters” 400 |
| _hint-text | Hàng | gap 4 (spacing/xs); lg: chữ 14, icon 16 trong khung padding-top 1; md: chữ 12, icon 14; Suggest: căn giữa dọc, không xuống dòng, giá trị lg Medium 500 / md Regular |
| _password-strength | Khối | cột gap 12 (spacing/md), padding-top 6 (spacing/xs-plus); thanh: 3 vạch cao 4, bo 1.2, gap 8; tiêu đề 14; danh sách gap 8, mục: icon 20 + chữ 14, gap 8; cao 179 |

## 3. Class và cấu trúc HTML

| Bộ | Gốc | Modifier (ánh xạ Figma) | Phần tử con |
| --- | --- | --- | --- |
| primitive-label | `.sa-label` | `--xs/--sm/--md/--lg/--xl` (Size) · Weigh: Bold mặc định, `--semi`, `--medium`, `--regular` | `__main` (Container) › `__content` (Content: `__text`, `__required`, `__sublabel`) + `__badge` (TẠM) · `__info` |
| _content-label | `.sa-content-label` | `--lg/--md` · `--avatar` (label Avatar …) · `--title-badge` · `--sub-badge` | `__title`, `__description`, `__subtitle` (`__dot`, `__subtitle-text`, `__badges`), `__body`, `__email`, `__switch` (+ `__switch-ring`) |
| _count-character | `.sa-count-character` | `--lg/--md/--sm` · `--green/--yellow/--red/--black` | `__current`, `__divider`, `__max`, `__help` (helpText) |
| _hint-text | `.sa-hint-text` | `--lg/--md` · `--error/--warning/--brand/--sucess/--disable` (Default không modifier) · `--suggest` | `__icon` (`__info` cho Default), `__text`; Suggest: `__prefix`, `__value` |
| _password-strength | `.sa-password-strength` | — (trạng thái nằm ở phần tử con) | `__level` › `__bars` (`__bar--danger/--warning/--success`, mặc định xám) + `__title`; `__list` › `__item--met/--unmet` (mặc định xám) › `__icon` + `__text` |

- Gắn với ô nhập: `.sa-label__content` đổi thành `<label for>`; dấu “*” `aria-hidden="true"`, ô nhập đặt `required`. `_hint-text`, `_count-character` nối với ô nhập bằng `aria-describedby`.
- Icon thông tin: chỉ là hình (`alt=""`) vì tooltip là component riêng `_tooltips` chưa có trong SDS docs; khi gắn tooltip thật, bọc bằng `<button type="button" aria-label="…">` — **đề xuất, chưa duyệt**.
- Boolean Figma ánh xạ bằng có/không có phần tử: `required` → `__required`, `sublabel` → `__sublabel`, `tag` → badge, `information` → `__info`, `helpText` → `__help`, `iconLeading` → `__icon`, `title`/`subtitle`/`badge*`/`dot` → phần tử tương ứng.
- **Avatar** (Avatar Default, Avatar image): component Avatar có sẵn (`out/native/avatar.css`, chép nguyên quy tắc CSS của bài Avatar bằng `tools/build-avatar-slot.mjs`). Mỗi avatar là MỘT phần tử `.sa-avatar` chỉ chứa nội dung của chính Avatar (`__initials` hoặc `__image`); không có khung trạng thái chép song song, không có ID Figma. Ánh xạ: Avatar Default lg/md/Switch → `sa-avatar--lg|sm|xs sa-avatar--green` (chữ “AJ”); Avatar image → `sa-avatar--lg|sm|xs` + `avatar.png`. Avatar là trang trí (`aria-hidden="true"`, `alt=""`) vì tên đã hiển thị.

## 4. Hành vi (label.js, tùy chọn)

- `initCountCharacter(root)` → hàm dọn: phần tử `.sa-count-character[data-sa-count-for="<id>"]` cập nhật số ký tự khi ô nhập đổi (`input`), `aria-live="polite"`. **Màu không tự đổi**: Figma không ghi ngưỡng Green/Yellow/Red/Black → `needs-value`; sản phẩm tự đặt modifier.
- `setPasswordStrength(el, { bars, title, items })`: vẽ lại vạch, tiêu đề, màu chữ và icon từng mục theo trạng thái truyền vào. **Chỉ minh họa, không chấm mật khẩu**: Figma chỉ có 5 dòng yêu cầu (“Password can't be blank”, “Minimum 12 characters”, “At least one number & special character”, “At least one lowercase & uppercase letter”, “Password must match”); quy tắc tính level / Error / Confirm `needs-value`. Không tự đặt thêm luật.
- primitive-label, _content-label, _hint-text: tĩnh, không cần JS. Switch Account: chỉ hiển thị, hành vi `[NOT FOUND]`.

## 5. Token (đầy đủ ở token-map.json)

| Vai trò | Variable Figma | Gate | Light | Trong code |
| --- | --- | --- | --- | --- |
| Font | `typography/family/display` | A | Public Sans | `var()` |
| Khoảng cách | `spacing/sm` · `spacing/xs` · `spacing/md` · `spacing/xs-plus` · `spacing/xxs` · `spacing/hairline` · `spacing/none` | A · A · A · B · B · B · B | 8 · 4 · 12 · 6 · 2 · 1 · 0 | `var()` |
| Bo góc badge | `radius/full` · `radius/sm-plus` | B | 999 · 6 | `var()` |
| Nền badge | `surface/success-muted` · `surface/danger-muted` · `surface/warning-muted` | B · A · B | #ECFFEA · #FCECEB · #FFF7E8 | `var()` |
| Vạch mật khẩu | `component/icon/common/primary-disable` · `danger` · `warning` · `success` | B | #CBCFD3 · #E33E32 · #FAAD14 · #229A16 | `var()` |
| Cỡ chữ | `typography/size/fs-base 1` · `fs-xxl` · `fs-xs` · `fs-2xl` · `fs-xl` · `fs-lg` · `fs-sm` | E | 20 · 18 · 16 · 14 · 13 · 12 · 10 | literal + comment |
| Chữ | `text/secondary-black (main)` · `text/danger` · `text/gray-on-surface` · `text/gray` · `text/success` · `text/warning` · `text/primary-green` · `text/disable` | E | #1F1F1F · #E33E32 · #7B7D80 · #9EA1A5 · #229A16 · #FAAD14 · #048845 · #CBCFD3 | literal + comment |
| Literal Figma (không bind) | gap 1 (Content), gap 6/8, min-height 22, vạch 4 × bo 1.2, chữ 14 của _password-strength | — | — | literal + comment |

Tên CSS theo `css-name.mjs`. Token gate E giữ literal kèm comment, không lập allowlist (tiền lệ Alert / Button Group).

## 6. Trợ năng

- “*” chỉ là hình (`aria-hidden`); trạng thái bắt buộc phải nằm trên ô nhập (`required` / `aria-required`).
- Icon của `_hint-text` Error/Warning/Sucess có `alt` (Lỗi / Cảnh báo / Thành công); Default/Brand/Disable `alt=""`. Icon mục mật khẩu có `alt` theo icon: Đạt / Chưa đạt / Chưa kiểm tra (**đề xuất chữ, chưa duyệt**). Thanh mức `aria-hidden` (tiêu đề đã nói mức).
- `_count-character` gắn ô nhập có `aria-live="polite"`.
- Màu `text/gray` (2.59:1), `text/warning` (1.90:1), `text/disable`, `text/gray-on-surface` (4.13:1) dưới 4.5:1 → gate E a11y; bài không tuyên bố đạt WCAG.
- `_hint-text` Disable chỉ đổi màu chữ; trạng thái disabled phải nằm trên ô nhập.

## 7. Token cần tokens-handler (qua Agent Core)

Không xin token mới. Token gate E đang dùng (literal): 7 cỡ chữ `typography/size/*` và 8 màu `text/*` ở §5. Literal không bind ở §5 đã báo Designer (designer-feedback #13, #20).

## 8. Suy luận, chưa xác minh, needs-value

- Cả 72 variant có design context của chính bộ (mã điều kiện cho từng variant) → **read 72 · suy luận 0 · `[UNVERIFIED]` 0**.
- `[UNVERIFIED]`: tên gốc các boolean property (MCP đổi sang camelCase); loại node COMPONENT_SET suy từ tên property=value; ý nghĩa `Error`, `Confirm` của `_password-strength`; ý nghĩa chấm Dot.
- `needs-value`: ngưỡng màu `_count-character`; quy tắc chấm level mật khẩu; nội dung tooltip của icon thông tin.
- `[NOT FOUND]`: hành vi Switch Account; trạng thái hover/focus của các bộ (Figma không có).
- Khác Figma có chủ ý: độ rộng cố định (300/276/323/320/318/480) thành fluid 100% vùng chứa; mục “At least one number & special character” Figma `nowrap`, code cho xuống dòng khi hẹp.
- Đo độ rộng: Figma làm tròn LÊN từng khối chữ (vd `_count-character` lg: “0” 8.83→9, “/” 5.16→6, “65” 18.23→19, “Characters” 71.39→72); mỗi khối chữ lệch < 1px, nên tổng độ rộng các bộ co theo chữ (primitive-label, _count-character) hẹp hơn metadata 1.2–2.5px. Chiều cao và độ rộng bộ cố định lệch ≤ 1px.

## 9. Badge TẠM — việc nhắc lại: thay Badge tạm

Lời người dùng (nguyên văn, 03/12/2026): “Badge tôi sẽ build component sau tạm có thể để tạm badge draft nhưng phải ghi nhớ về sau khi có badge từ component của tôi thì phải nhắc tôi và thay thế nó đúng với component.”

**TẠM – thay bằng component Badge khi có.** Mọi badge là MỘT phần tử `<span class="sa-label__badge sa-label__badge--draft …">`. Khi component Badge của SDS có code, thay đúng các vị trí sau bằng instance Badge thật (đúng variant Figma), xóa khối “Badge TẠM” trong CSS, rồi nhắc người dùng:

| # | Bộ / vị trí | Nội dung mẫu | Class TẠM | Thông số Figma cần map sang Badge thật |
| --- | --- | --- | --- | --- |
| 1 | `primitive-label` Size md, sm, xs (boolean `tag`) | Beta | `--draft --draft-sm` | padding 2 × 6, chữ 10, bo full, success-muted / text/success |
| 2 | `primitive-label` Size lg, xl (boolean `tag`) | Beta | `--draft --draft-lg` | padding 4 × 8, chữ 12, bo full |
| 3 | `_content-label` tiêu đề (primitive-label md trong Default, Dot Default, Title & Badge, Sub & Badge) | Beta | `--draft --draft-sm` | như #1 |
| 4 | `_content-label` tên (Avatar Default/Avatar image lg, md, Switch Account) | Beta | `--draft --draft-sm` | như #1 |
| 5 | `_content-label` Title & Badge (boolean `badge`) | Campaign | `--draft --draft-tag --draft-warning` | padding 4 × 8, chữ 12, bo 6 (radius/sm-plus), warning-muted / text/warning |
| 6 | `_content-label` Sub & Badge (boolean `badgeTransaction`, bật mặc định) | Transaction | `--draft --draft-tag` | như #5 nhưng success |
| 7 | `_content-label` Sub & Badge (boolean `badgeSystem`, `badgeCampaign`, `badgeCreative`, tắt mặc định) | System · Campaign · Creative | `--draft-tag --draft-danger` / `--draft-warning` | như #5, danger / warning |

File chứa Badge TẠM: `out/native/label.css` (khối cuối), `out/native/label.html`, `out/native/index.html`, `tools/build-html.mjs` (hàm `badge()`), `SDS-docs/content/pages/components/label.md`.
