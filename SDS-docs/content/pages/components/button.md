---
title: Button
description: Hành động có nhãn hoặc icon, với các biến thể và trạng thái từ Figma.
section: Components
updated: 01/12/2026
status: in-review
sources:
  - label: SmartAds Design System — Button
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11662-25211&m=dev
  - label: SmartAds Design System — Button state
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11662-25957&m=dev
---

## Playground

<!-- sds-playground -->

Chọn một tổ hợp có nguồn để thử hover, focus và nhấn trên cùng nút; Preview và mã HTML/CSS/JavaScript dùng chung source Light.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | ---: | --- |
| `button-main-system` | 1.440 | Các kiểu Primary, Secondary, Ghost, Tertiary và Link; bốn tên size. |
| `button-state` | 1.600 | Info, Warning, Success và nhóm tên Error; ba tên size. |
| `Interaction` | 2 | Helper trang trí, giữ `Property 1=Default/Variant2`. |
| `_focus-ring` | 3 | Helper trang trí, giữ `Rounded/Circle/Retangle`. |

Catalog dùng đúng **3.045 ID và tổ hợp thuộc tính thực có**, không nhân các property thành tổ hợp mới; hai helper không phải nút hành động.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
| `<- Icon left#4876:0` | `button-main-system` | true / false | Chỉ tác động layer có reference đúng property; không tạo variant mới. |
| `Icon right ->#4876:6` | `button-main-system` | true / false | Chỉ tác động layer có reference đúng property; không tạo variant mới. |
| `State` | `button-main-system` | Hover / Focus / Press / Disable / Default | State được lưu trong nguồn; không phải validation. |
| `Size` | `button-main-system` | lg / md / sm / xs | Tên size giữ riêng từng bộ; xem số đo và ngoại lệ. |
| `Icon Position` | `button-main-system` | default / left & right / fair left / fair right / center left / only (rounded) / only (circle) / center right | Bố cục icon có thật của bộ này. |
| `Type` | `button-main-system` | Primary / Outline Primary / Secondary Subdued / Secondary Tinted / Secondary Gray / Ghost Border / Tertiary / Link Tinted / Link Gray | Tên biến thể nguồn, giữ cả chính tả gốc. |
| `Property 1` | `Interaction` | Default / Variant2 | Hai mẫu helper, không tự ánh xạ thành hover. |
| `Type` | `_focus-ring` | Rounded / Circle / Retangle | Tên biến thể nguồn, giữ cả chính tả gốc. |
| `Icon right ->#12934:2452` | `button-state` | true / false | Chỉ tác động layer có reference đúng property; không tạo variant mới. |
| `<- Icon left#12934:3678` | `button-state` | true / false | Chỉ tác động layer có reference đúng property; không tạo variant mới. |
| `Type` | `button-state` | Info / Info Subdued / Info Outline / Warning / Warning Subdued / Warning Outline / Errror / Error Subdued / Error Outline / Info Tint / Warning Tint / Error Tint / Success / Success Subdued / Success Outline / Success Tint | Tên biến thể nguồn, giữ cả chính tả gốc. |
| `Size` | `button-state` | lg / md / xs | Tên size giữ riêng từng bộ; xem số đo và ngoại lệ. |
| `State` | `button-state` | Default / Hover / Focus / Press / Disable | State được lưu trong nguồn; không phải validation. |
| `Icon Position` | `button-state` | default / left & right / fair left / fair right / right / left / only (rounded) / only (circle) | Bố cục icon có thật của bộ này. |

Các tên `Errror`, `Retangle`, `fair left` và `fair right` giữ nguyên; Boolean chỉ khả dụng nơi có binding được xác minh.

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Lưu/Hủy minh họa hai hành động của một biểu mẫu chỉnh sửa; nhãn và tên truy cập icon-only là text slots, không xác nhận workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Container** — vùng nút và các giá trị nền, viền, bo góc, padding theo variant.
2. **Leading icon** — SVG gốc ở đầu nút khi tổ hợp nguồn có icon.
3. **Label** — nội dung chữ Public Sans SemiBold/600; mẫu nguồn dùng “Label”.
4. **Trailing icon** — SVG gốc ở cuối nút khi tổ hợp nguồn có icon.
5. **State layer** — lớp màu/opacity thể hiện state từ nguồn.
6. **Focus ring** — lớp trang trí có nguồn; không biến helper thành một control tương tác.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Main lg / md / sm | Cao 48 / 40 / 36px · 3 / 2,5 / 2,25rem. |
| Main xs | Thường cao 32px (2rem); giữ các ngoại lệ 28px và 33px từ nguồn. |
| State lg / md / xs | Cao 48 / 40 / 32px · 3 / 2,5 / 2rem; không tự thêm sm. |
| Icon | 24 / 20 / 16px · 1,5 / 1,25 / 1rem theo slot; giữ intrinsic SVG tương ứng. |
| Label | 16 / 14 / 12px · 1 / 0,875 / 0,75rem; line-height 1,2 và weight 600. |
| Interaction | Frame 255 × 48px · 15,9375 × 3rem. |
| _focus-ring | Frame 135 × 52px · 8,4375 × 3,25rem; viền 3px, không sửa frame theo tên Type. |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Nền Primary Default | `component/button/surface/primary-accent/default` | — | #048845 |
| Nền Info Default | `component/button/surface/info/default` | — | #3D63F0 |
| Viền focus | `component/button/border/focus/focus` | — | #8CC8A9 |
| Padding mẫu lg | — | `spacing/md` | 12px / 0,75rem |
| Padding ngang vùng label mẫu lg | — | `spacing/sm` | 8px / 0,5rem |
| Bo góc Rounded thông thường | — | `radius/md` | 8px / 0,5rem |

Tên size không phải một quy tắc suy chiều rộng; dữ liệu từng ID giữ cả width, height, glyph, font và các ngoại lệ nguồn.

## Hướng dẫn dùng

**Khi dùng:** Một hành động có nhãn rõ hoặc một icon có tên truy cập mô tả hành động.

**Khi không dùng:** Không dùng một nút chỉ trang trí hoặc nhãn mơ hồ để thay cho nội dung cần đọc; helper Interaction/focus-ring không thay nút native.

### Do

Trong biểu mẫu chỉnh sửa, dùng nhãn “Lưu thay đổi” để nói rõ hành động sẽ thực hiện.

### Don't

Trong cùng biểu mẫu, nhãn “OK” không cho biết nút sẽ lưu thay đổi hay chỉ đóng màn hình.

## Trợ năng

Dùng phần tử button native, nhãn rõ và focus bàn phím; Enter/Space kích hoạt nút và disabled dùng trạng thái native. Nút chỉ có icon phải có tên hành động thật; “[Cần nhãn hành động]” trong code là chỗ cần thay, không phải nhãn mặc định Figma. Giải thích lý do chưa khả dụng và giữ nhãn hiển thị khớp tên truy cập; trang này không tuyên bố đạt WCAG hoặc bổ sung validation state chưa có nguồn.

## Chi tiết nguồn

<!-- sds-component-source -->

### Phạm vi, ngày và chất lượng nguồn

File Figma `cRZ5kIi4kD6j9lh1dbh5mh`, chỉ hai subtree `11662:25211` và `11662:25957`; tài khoản đọc được xác minh là `info@smartads.tech`. Full node-values, property/ID inventory và 81 binding/122 Light alias-closure records được đọc **27/11/2026**; các icon context và ba AutoLayout flags bổ sung được đọc **30/11/2026**. Ngày updated của bài không thay ngày dữ liệu; không ghi Figma trong task này.

Inventory 34.846 node gồm cả nhãn/container trình bày trong Figma; export component có 34.824 node thuộc đúng 3.045 variant forests. High-fidelity context dùng làm mẫu code path; metadata đầy đủ từng node bổ sung geometry/paint/font/visibility/bindings, không suy các row chưa đọc từ một ảnh mẫu. Các ID, source checksums, alias closure, asset-slot/callsite và kiểm độc lập nằm trong task `SDS-workspace/ui-builds/2026-11-button-component/` và audit `SDS-docs/docs/_audit/BUTTON-SOURCE-2026-11-27.md`.

Product chỉ **Light** theo D9; dark của website không tạo thêm token/theme sản phẩm. Breakpoint/viewport của viewer thuộc tài liệu; chưa có breakpoint responsive sản phẩm hoặc workflow/URI được xác minh cho Button.

### Ngoại lệ kích thước và helper

| Main xs khác 32px | Số variant | ID mẫu và tên gốc |
| --- | ---: | --- |
| 28px | 20 | `5682:85696` — State=Default, Size=xs, Icon Position=only (rounded), Type=Link Tinted |
| 33px | 6 | `5682:85826` — State=Disable, Size=xs, Icon Position=default, Type=Link Tinted |

Không đổi `Interaction/Property 1=Variant2` thành Hover/Press hoặc biến `_focus-ring/Type=Circle` thành một frame vuông: frame helper vẫn theo số đo gốc. Mẫu link là kiểu hiển thị trong Figma; mã minh họa không tự thêm href hoặc điều hướng.

### Boolean, asset boundary và SVG

Trong source có **2.430 layer references** của Boolean: main 430, state 2.000; không có reference bị ẩn trong phần SVG được thay. Reference chỉ gắn trên các wrapper glyph thực có; một property được khai báo trong set không có nghĩa mọi variant đều bind property đó. Tên property và reference đầy đủ giữ trong manifest.

3.800 glyph slots dùng **38 nhóm SVG nguyên bản** được đối chiếu identity, intrinsic/viewBox, geometry, overrides và alpha. SVG không được sửa path hoặc thay bằng icon cùng tên. Với nhóm đơn sắc đã có proof, CSS mask dùng file SVG giữ nguyên và màu từ từng node; scope, màu và alpha không được suy từ tên Type. Nút `12929:15964` giữ stroke/visibility native trên wrapper, chỉ thay GROUP `I12929:15964;1:8226` bằng asset để tránh vẽ viền hai lần.

Hai horizontal VECTOR `I12932:598077;1:8229` và `I12936:38091;1:8229` có fill xanh dương nhưng **height=0** nên fill không đóng góp pixel; stroke xanh lá 1,5px vẫn đóng góp và được giữ. Raw fill/binding xanh dương không bị xóa. PNG xuất thử có nền opaque được giữ làm evidence bị loại, không nằm trong asset bàn giao.

### Token và font bàn giao

57 binding trực tiếp có gate A/B được tiêu thụ bằng tên CSS canonical; 21 gate E và ba remote chưa có trong snapshot chỉ giữ trace, dùng giá trị node đã đo để giữ thiết kế, không phê duyệt token hoặc sửa snapshot. Một CSS-name collision local/remote `component/icon/common/primary-green` có cùng giá trị Light nhưng vẫn giữ hai ID riêng. `typography/weight/Semi` là binding STRING của style; numeric font-weight thực là 600.

| Variable ID | Tên Figma gốc | Tên CSS suy theo css-name.mjs | Gate snapshot | Light đã resolve |
| --- | --- | --- | --- | --- |
| `VariableID:4865:59700` | `component/button/surface/primary-accent/default` | `--sa-component-button-surface-primary-accent-default` | B | #048845 |
| `VariableID:3826:23390` | `radius/md` | `--sa-radius-md` | A | 8 |
| `VariableID:4754:32689` | `spacing/md` | `--sa-spacing-md` | A | 12 |
| `VariableID:44:51` | `component/icon/common/primary-neutral` | `--sa-component-icon-common-primary-neutral` | B | #FFFFFF |
| `VariableID:4754:32681` | `spacing/none` | `--sa-spacing-none` | B | 0 |
| `VariableID:4754:32687` | `spacing/sm` | `--sa-spacing-sm` | A | 8 |
| `VariableID:33af805db07802bd30a1e53fff341697925f05d6/9700:83` | `Text/text-white-on-color` | `--sa-text-text-white-on-color` | NOT_FOUND | #FFFFFF |
| `VariableID:939:385` | `typography/family/display` | `--sa-typography-family-display` | A | Public Sans |
| `VariableID:939:397` | `typography/size/fs-xs` | `--sa-typography-size-fs-xs` | E | 16 |
| `VariableID:939:420` | `typography/weight/Semi` | `--sa-typography-weight-semi` | E | Semi |
| `VariableID:3826:23394` | `radius/none` | `--sa-radius-none` | B | 0 |
| `VariableID:160:444` | `surface/neutral-white` | `--sa-surface-neutral-white` | E | #FFFFFF |
| `VariableID:150:705` | `border/primary` | `--sa-border-primary` | A | #048845 |
| `VariableID:150:707` | `component/icon/common/primary-green` | `--sa-component-icon-common-primary-green` | B | #048845 |
| `VariableID:150:706` | `text/primary-green` | `--sa-text-primary-green` | E | #048845 |
| `VariableID:4921:8802` | `component/button/surface/secondary/default` | `--sa-component-button-surface-secondary-default` | B | #FFFFFF |
| `VariableID:4925:8850` | `component/button/border/secondary/default` | `--sa-component-button-border-secondary-default` | B | #DFE3E8 |
| `VariableID:1443:5908` | `component/icon/common/on-primary` | `--sa-component-icon-common-on-primary` | B | #7B7D80 |
| `VariableID:15:24` | `text/gray-on-surface` | `--sa-text-gray-on-surface` | E | #7B7D80 |
| `VariableID:4754:32688` | `spacing/sm-plus` | `--sa-spacing-sm-plus` | B | 10 |
| `VariableID:939:396` | `typography/size/fs-2xl` | `--sa-typography-size-fs-2xl` | E | 14 |
| `VariableID:4754:32684` | `spacing/xs` | `--sa-spacing-xs` | A | 4 |
| `VariableID:4900:5252` | `typography/size/fs-xl` | `--sa-typography-size-fs-xl` | E | 13 |
| `VariableID:2176:2111` | `border/gray-stronger` | `--sa-border-gray-stronger` | E | #DFE3E8 |
| `VariableID:5473:119553` | `component/icon/common/on-secondary` | `--sa-component-icon-common-on-secondary` | B | #3C3C3C |
| `VariableID:3611:38412` | `text/on-primary-black-weak` | `--sa-text-on-primary-black-weak` | E | #3C4043 |
| `VariableID:4957:4966` | `component/icon/common/link` | `--sa-component-icon-common-link` | E | #7D96F5 |
| `VariableID:4957:4924` | `text/link` | `--sa-text-link` | E | #6482F3 |
| `VariableID:205:4228` | `component/icon/common/primary` | `--sa-component-icon-common-primary` | B | #9EA1A5 |
| `VariableID:1047:451` | `text/gray` | `--sa-text-gray` | E | #9EA1A5 |
| `VariableID:4900:55141` | `component/button/surface/primary-subdued/default` | `--sa-component-button-surface-primary-subdued-default` | B | #DFFCDD |
| `VariableID:4754:32691` | `spacing/lg (Base)` | `--sa-spacing-lg` | E | 16 |
| `VariableID:4754:32685` | `spacing/xs-plus` | `--sa-spacing-xs-plus` | B | 6 |
| `VariableID:4765:36697` | `radius/full` | `--sa-radius-full` | B | 999 |
| `VariableID:11865:502` | `color/opacity/black/10` | `--sa-color-opacity-black-10` | B | #000000 · α 0.10000000149011612 |
| `VariableID:44:48` | `text/on-primary-white` | `--sa-text-on-primary-white` | E | #FCFCFD |
| `VariableID:11865:500` | `color/opacity/black/2` | `--sa-color-opacity-black-2` | B | #000000 · α 0.019999999552965164 |
| `VariableID:4865:59708` | `component/button/surface/integrity/tertiary-fg` | `--sa-component-button-surface-integrity-tertiary-fg` | B | #FCFCFD |
| `VariableID:4957:4987` | `component/button/surface/integrity/link-default` | `--sa-component-button-surface-integrity-link-default` | E | #F2F5FF |
| `VariableID:4957:5890` | `component/button/surface/secondary/link-subtle` | `--sa-component-button-surface-secondary-link-subtle` | B | #F7F7F8 |
| `VariableID:11865:501` | `color/opacity/black/4` | `--sa-color-opacity-black-4` | B | #000000 · α 0.03999999910593033 |
| `VariableID:4865:59707` | `component/button/surface/primary-subdued/select` | `--sa-component-button-surface-primary-subdued-select` | B | #F4FFF4 |
| `VariableID:4949:69059` | `component/button/border/primary/select` | `--sa-component-button-border-primary-select` | B | #B1DAC5 |
| `VariableID:11074:26278` | `component/button/border/focus/focus` | `--sa-component-button-border-focus-focus` | B | #8CC8A9 |
| `VariableID:11865:499` | `color/opacity/black/0` | `--sa-color-opacity-black-0` | B | #000000 · α 0 |
| `VariableID:4925:54294` | `component/button/border/primary/default` | `--sa-component-button-border-primary-default` | B | #048845 |
| `VariableID:4957:4989` | `component/button/border/link/default` | `--sa-component-button-border-link-default` | B | #3D63F0 |
| `VariableID:4949:69162` | `component/button/border/secondary/sub` | `--sa-component-button-border-secondary-sub` | B | #CBCFD3 |
| `VariableID:9cc60f902feddd6d3a7b156ac0ca62b2f0197288/15669:265` | `component/icon/common/primary-green` | `--sa-component-icon-common-primary-green` | NOT_FOUND | #048845 |
| `VariableID:12:853` | `text/primary-white` | `--sa-text-primary-white` | E | #FFFFFF |
| `VariableID:160:443` | `component/icon/common/secondary-gray` | `--sa-component-icon-common-secondary-gray` | E | #9EA1A5 |
| `VariableID:00cbad29e66150dee4837b2fd44ade72657406f0/16211:501` | `Primary/Normal` | `--sa-primary-normal` | NOT_FOUND | #0066FF |
| `VariableID:3826:23501` | `radius/sm` | `--sa-radius-sm` | A | 4 |
| `VariableID:4957:6792` | `component/button/surface/info/default` | `--sa-component-button-surface-info-default` | B | #3D63F0 |
| `VariableID:50:107` | `surface/success` | `--sa-surface-success` | B | #229A16 |
| `VariableID:4957:7246` | `component/button/surface/info/subtle` | `--sa-component-button-surface-info-subtle` | B | #ECEFFE |
| `VariableID:12928:350876` | `component/button/border/info/subtle` | `--sa-component-button-border-info-subtle` | B | #C3CFFA |
| `VariableID:44:90` | `component/icon/common/info` | `--sa-component-icon-common-info` | B | #3D63F0 |
| `VariableID:43:39` | `text/info` | `--sa-text-info` | B | #3D63F0 |
| `VariableID:12931:598542` | `component/button/border/success/subtle` | `--sa-component-button-border-success-subtle` | B | #BAE0B7 |
| `VariableID:44:92` | `component/icon/common/success` | `--sa-component-icon-common-success` | B | #229A16 |
| `VariableID:44:42` | `text/success` | `--sa-text-success` | E | #229A16 |
| `VariableID:6243:107373` | `component/button/surface/warning/default` | `--sa-component-button-surface-warning-default` | B | #FAAD14 |
| `VariableID:6243:107374` | `component/button/surface/warning/subtle` | `--sa-component-button-surface-warning-subtle` | B | #FFF7E8 |
| `VariableID:12931:598539` | `component/button/border/warning/subtle` | `--sa-component-button-border-warning-subtle` | B | #FDE6B6 |
| `VariableID:1473:2240` | `component/icon/common/warning` | `--sa-component-icon-common-warning` | B | #FAAD14 |
| `VariableID:200:1156` | `text/warning` | `--sa-text-warning` | E | #FAAD14 |
| `VariableID:6243:109181` | `component/button/surface/danger/subtle` | `--sa-component-button-surface-danger-subtle` | B | #FCECEB |
| `VariableID:12931:598540` | `component/button/border/danger/subtle` | `--sa-component-button-border-danger-subtle` | B | #F6C3BF |
| `VariableID:47:94` | `component/icon/common/danger` | `--sa-component-icon-common-danger` | B | #E33E32 |
| `VariableID:44:45` | `text/danger` | `--sa-text-danger` | E | #E33E32 |
| `VariableID:6243:109180` | `component/button/surface/danger/default` | `--sa-component-button-surface-danger-default` | B | #E33E32 |
| `VariableID:411:2468` | `border/info` | `--sa-border-info` | B | #3D63F0 |
| `VariableID:197:767` | `border/success` | `--sa-border-success` | B | #229A16 |
| `VariableID:199:1021` | `border/warning` | `--sa-border-warning` | B | #FAAD14 |
| `VariableID:197:639` | `border/error` | `--sa-border-error` | A | #E33E32 |
| `VariableID:4957:7244` | `component/button/border/info/default` | `--sa-component-button-border-info-default` | B | #3D63F0 |
| `VariableID:12931:598541` | `component/button/border/success/default` | `--sa-component-button-border-success-default` | B | #229A16 |
| `VariableID:6254:12539` | `component/button/border/warning/default` | `--sa-component-button-border-warning-default` | B | #FAAD14 |
| `VariableID:6254:12537` | `component/button/border/danger/default` | `--sa-component-button-border-danger-default` | B | #E33E32 |
| `VariableID:50:105` | `surface/info` | `--sa-surface-info` | E | #3D63F0 |

Public Sans 600 normal và OFL đi kèm artifact; font-face, SVG và CSS component không phụ thuộc stylesheet nội bộ của docs shell. Không dùng CSS docs dark, Tabler React hoặc runtime framework trong code Dev copy.

### Source dùng chung và cách chạy

`website/src/lib/button-component.js` là renderer JavaScript thuần canonical: website viewer/copy và artifact task/out đều sinh từ cùng module và dữ liệu nguồn. Mã người dùng copy là HTML/CSS/JavaScript thuần; hàm renderer và React shell của website không phải API component đã phát hành. Handoff giữ public paths `/figma/button/` và `/fonts/public-sans/`; phục vụ thư mục out bằng static server, không mở HTML qua file://. Giữ font/license cùng asset khi đưa mã vào dự án khác và gắn hành vi nghiệp vụ bằng DOM events của dự án đích.

Mẫu Default của viewer là một lựa chọn hiển thị ban đầu, không phải default API/package/version được phê duyệt. Chỉ matrix dùng cây source tĩnh của biến thể đã chọn; Playground, ví dụ và HTML copy dùng cùng một nút, một cây nội dung với style state loại trừ nhau từ các trạng thái thực có. Text slots minh họa tự co giãn theo HUG/Auto Layout khi đổi nhãn hoặc ẩn icon; giữ nguyên padding/gap nguồn, không giữ hộp chữ “Label” làm chiều rộng cố định. Các nhãn Lưu/Hủy, “Lưu thay đổi”/“OK” và tên truy cập icon-only có caption minh họa; không đổi label của catalog nguồn. Chưa phát hành thư viện component, commit, push hoặc deploy trong task.
