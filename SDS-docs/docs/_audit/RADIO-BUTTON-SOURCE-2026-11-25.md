# Radio Button — kiểm chứng nguồn Figma

Ngày đọc: 25/11/2026. Trạng thái: **SOURCE VERIFIED** cho 80 biến thể bên dưới; chưa thay thế kết quả kiểm thử FE.

## Phạm vi và danh tính

- File duy nhất được đọc: `cRZ5kIi4kD6j9lh1dbh5mh`, node được giao [11700:7676](https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11700-7676&m=dev).
- Account được Agent Core xác minh bằng MCP `whoami`: `info@smartads.tech`, handle SmartAds. Các lượt metadata và variable definitions xác minh lại đúng email trước khi đọc.
- Đọc bằng Figma Local/MCP chạy ngầm; không chỉnh sửa Figma, không đổi account, không điều khiển app.
- Hai component set: `primitive-radio-button` (`471:2234`, 32 variants), `_input-radio-button` (`479:1595`, 48 variants).
- `get_design_context` trả đầy đủ code tham chiếu + screenshot cho cả hai set; đã xem screenshot, đối chiếu metadata và tải 33 SVG nguồn. Không dùng sparse metadata để suy diễn thiết kế.

## Evidence và cách dùng lại

Evidence cục bộ trong `%TEMP%/sds-radio-evidence/`:

| File | Ý nghĩa |
|---|---|
| `radio-full-context-cached.json` | Full code context hai set; không lưu ảnh base64. 47 nhánh if + fallback `479:1596` = đủ 48 input variants. |
| `radio-80-variants.json` | Metadata 32 primitive + 48 input, exact ID/name/x/y/width/height. |
| `radio-svg-manifest.json` | 32 SVG primitive + 1 SVG đặc biệt Focus/Checked/Radio Only/lg, gồm tên nguồn, URL tải, local file và SVG nguyên bản. |
| `get_metadata-471-2234.json`, `get_metadata-479-1595.json` | Phản hồi MCP metadata, account verification. |
| `get_variable_defs-471-2234.json`, `get_variable_defs-479-1595.json` | Definitions liên quan trong live set, account verification. |
| `radio-source.png` | Screenshot toàn bộ node được giao; ảnh bằng chứng, không phải asset dựng component. |

URL MCP asset là nguồn tải tạm; FE phải đóng gói SVG đã tải vào tài nguyên cục bộ hoặc data URI, không tham chiếu URL Figma tạm lúc runtime. Giữ nội dung SVG và đúng tỷ lệ source, không tự vẽ lại vòng radio thay SVG có sẵn. Các file TEMP phục vụ kiểm chứng lượt này; bảng bên dưới lưu chứng cứ nguồn bền vững trong repo.

## Anatomy và kích thước

### Primitive

- Props: `Size=sm|md|lg|xl`, `State=Default|Hover|Focus|Disable`, `Checked=true|false`.
- Kích thước frame: sm 12px (0.75rem), md 14px (0.875rem), lg 16px (1rem), xl 20px (1.25rem).
- Unchecked: hình tròn stroke 1px (0.0625rem), hình học ngoài bằng frame.
- Checked: vòng tròn màu, chấm trắng đường kính 6px (0.375rem) ở sm/md/lg; 8px (0.5rem) ở xl. Disable giữ hình học chấm, đổi màu.
- Focus SVG có canvas rộng/cao hơn frame 4px (0.25rem), đặt tràn mỗi cạnh 2px (0.125rem); không tăng layout footprint của control.
- Không nhầm bounds component set 684 × 180px (42.75 × 11.25rem) với kích thước component.

### Input có nội dung

- Props: `Size=md|lg`, `State=Default|Hover|Focus|Disable`, `Checked=true|false`, `Flip Radio=Left|Right|Null`, `Radio Only=true|false`.
- Chỉ tồn tại các tổ hợp: Left/Right + Radio Only=false (32); Null + Radio Only=true (16). Không nhân toàn bộ Cartesian product thành các variants không có nguồn.
- Input md dùng primitive **lg** 16px (1rem), frame có label 324 × 36px (20.25 × 2.25rem).
- Input lg dùng primitive **xl** 20px (1.25rem), frame có label 328 × 38px (20.5 × 2.375rem).
- Label content rộng 300px (18.75rem); khoảng radio–content 8px (0.5rem), `spacing/sm`; align start.
- Wrapper radio top padding md 2px (0.125rem), `spacing/xxs`; lg 4px (0.25rem), `spacing/xs`.
- Right chỉ đảo content rồi radio, không thiếu control và không đổi gap. Content title + badge nằm cùng hàng, gap 4px (0.25rem), `spacing/xs`.
- Title–description gap 2px (0.125rem), `spacing/xxs`. Radio Only md 16 × 16px (1 × 1rem), lg 20 × 20px (1.25 × 1.25rem).
- Không nhầm bounds set 2138 × 974px (133.625 × 60.875rem) với kích thước component.

### Typography và nội dung thật

| Layer | Nội dung | Font / size px (rem) | Weight / line-height | Live definition |
|---|---|---|---|---|
| Title md | Title here | Public Sans / 14px (0.875rem) | 500 / 1.2 | `Brand/Body-xs/Medium`, `typography/size/fs-2xl` |
| Title lg | Title here | Public Sans / 16px (1rem) | 500 / 1.2 | `Brand/Body-sm/Medium`, `typography/size/fs-xs` |
| Description | Insert description right here. | Public Sans / 14px (0.875rem) | 400 / 1.2 | `Brand/Body-xs/Regular`, `typography/size/fs-2xl` |
| Badge | Beta | Public Sans / 10px (0.625rem) | 400 / 1.2 | `Brand/Tini/Regular`, `typography/size/fs-sm` |

Letter spacing 0. Badge padding ngang 6px (0.375rem), `spacing/xs-plus`; dọc 2px (0.125rem), `spacing/xxs`; radius 999px (62.4375rem), `radius/full`. Badge là nhãn tĩnh theo description Figma, không tự thêm hành vi bấm.

## Màu và effects nguồn

Các tên dưới đây xuất hiện trong live `get_variable_defs`; màu đã đối chiếu với SVG/code context. Definitions cấp set không phải bản dump `boundVariables` của từng layer: không khẳng định layer binding ID khi phản hồi không trả ID.

| Vai trò đã đối chiếu | Figma definition liên quan | Giá trị Light |
|---|---|---|
| Unchecked fill Default/Hover/Focus | `component/radio/default` | `#FFFFFF` |
| Unchecked stroke Default | `border/gray-stronger` | `#DFE3E8` |
| Checked fill Default/Focus | `surface/primary` | `#048845` |
| Checked fill Hover | `surface/primary-hover` | `#047C3F` |
| Unchecked stroke Hover/Focus | `border/primary` | `#048845` |
| Checked dot enabled | `component/icon/common/primary-neutral` | `#FFFFFF` |
| Disable fill | `component/radio/disable` | `#F7F7F8` |
| Disable stroke | `border/gray-muted` | `#EAECF0` |
| Disable checked dot | `component/icon/common/primary-disable` | `#CBCFD3` |
| Focus halo 10% | `color/opacity/primary/10` | `#0488451A` |
| Focus halo 70% | `color/opacity/primary/70` | `#048845B2` |
| Title | `text/secondary-black (main)` | `#1F1F1F` |
| Description | `text/gray-on-surface` | `#7B7D80` |
| Beta text | `text/success` | `#229A16` |
| Beta fill | `surface/success-muted` | `#ECFFEA` |

- Focus unchecked: stroke xanh 1px (0.0625rem), halo spread 2px (0.125rem), offset 0, blur 0, primary 10%.
- Focus checked md/lg/xl primitive: halo ngoài 1px (0.0625rem) primary 70% trên group và halo circle 2px (0.125rem) primary 10%, offset/blur 0.
- **Ngoại lệ source primitive sm / Focus / Checked=true `5998:97399`: cả hai lớp effect đều spread 2px (0.125rem), primary 10%.** Giữ đúng SVG, không áp dụng quy tắc md/lg/xl để sửa source.
- Disable label, description và badge trong code nguồn vẫn giữ màu như Default; không tự áp opacity giảm cho toàn row.
- Các màu live `#DFE3E8`, `#EAECF0`, `#CBCFD3` có thể khác bản neutral mapping snapshot đã sửa cũ. Đây là source live tại ngày đọc, không tự chuẩn hóa màu SVG theo snapshot.

## Quan hệ với sáu alias Radio trong snapshot repo

Snapshot `variables.alias.json` đang có sáu alias `component/radio/enable`, `elevation`, `hover`, `disable`, `focus-green`, `default`. Live set definitions chỉ xuất hiện hai alias Radio `default` và `disable`; các màu selected/hover/stroke/dot dùng definition surface/border/icon liên quan như bảng trên.

Không gán bốn alias enable/elevation/hover/focus-green cho layer chỉ dựa vào tên. Giữ bảng snapshot để tra cứu, ghi rõ nguồn snapshot riêng với set live. Không tự thay đổi hoặc tạo lại bộ sáu token trong task này.

## Ngoại lệ hình học phải giữ, không tự sửa thiết kế

Input `6110:115709` — State=Focus, Flip Radio=Null, Size=md, Checked=true, Radio Only=true:
- Frame vẫn 16px (1rem).
- Primitive nested có inset top/left 12.5%, bottom/right 7.5%: top/left 2px (0.125rem), bottom/right 1.2px (0.075rem); nội bộ rộng/cao 12.8px (0.8rem).
- Code context khác các input md còn lại dùng primitive 16px (1rem). Đây là ngoại lệ source, không tăng kích thước về 16px rồi khẳng định khớp Figma.
- Input Focus/Checked/Only/lg `6110:115407` dùng SVG riêng; đã tải trong manifest, frame 20px (1.25rem), asset canvas 24px (1.5rem), tràn 2px (0.125rem) mỗi cạnh.

Vị trí x/y trong set là cách tác giả đặt các mẫu showcase, không phải spacing/gap của component thực tế.

## Danh mục 32 primitive variants

| Node | Exact Figma variant | Frame px (rem) |
|---|---|---|
| `471:2233` | `State=Default, Checked=false, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107551` | `State=Default, Checked=false, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97343` | `State=Default, Checked=false, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97385` | `State=Default, Checked=false, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `471:2265` | `State=Default, Checked=true, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107553` | `State=Default, Checked=true, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97345` | `State=Default, Checked=true, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97387` | `State=Default, Checked=true, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `471:2279` | `State=Hover, Checked=true, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107556` | `State=Hover, Checked=true, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97348` | `State=Hover, Checked=true, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97390` | `State=Hover, Checked=true, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `471:2235` | `State=Hover, Checked=false, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107559` | `State=Hover, Checked=false, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97351` | `State=Hover, Checked=false, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97393` | `State=Hover, Checked=false, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `471:2237` | `State=Focus, Checked=false, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107561` | `State=Focus, Checked=false, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97353` | `State=Focus, Checked=false, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97395` | `State=Focus, Checked=false, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `471:2239` | `State=Disable, Checked=false, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107563` | `State=Disable, Checked=false, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97355` | `State=Disable, Checked=false, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97397` | `State=Disable, Checked=false, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `476:1721` | `State=Focus, Checked=true, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107565` | `State=Focus, Checked=true, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `6104:107101` | `State=Focus, Checked=true, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97399` | `State=Focus, Checked=true, Size=sm` | 12 × 12 (0.75 × 0.75) |
| `476:1768` | `State=Disable, Checked=true, Size=lg` | 16 × 16 (1 × 1) |
| `6105:107568` | `State=Disable, Checked=true, Size=xl` | 20 × 20 (1.25 × 1.25) |
| `5998:97361` | `State=Disable, Checked=true, Size=md` | 14 × 14 (0.875 × 0.875) |
| `5998:97403` | `State=Disable, Checked=true, Size=sm` | 12 × 12 (0.75 × 0.75) |

## Danh mục 48 input variants

| Node | Exact Figma variant | Frame px (rem) |
|---|---|---|
| `479:1596` | `State=Default, Flip Radio=Left, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107415` | `State=Default, Flip Radio=Left, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115189` | `State=Default, Flip Radio=Right, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1948` | `State=Default, Flip Radio=Right, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1606` | `State=Default, Flip Radio=Left, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107419` | `State=Default, Flip Radio=Left, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115193` | `State=Default, Flip Radio=Right, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1953` | `State=Default, Flip Radio=Right, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1636` | `State=Hover, Flip Radio=Left, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107422` | `State=Hover, Flip Radio=Left, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115197` | `State=Hover, Flip Radio=Right, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1958` | `State=Hover, Flip Radio=Right, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1646` | `State=Hover, Flip Radio=Left, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107426` | `State=Hover, Flip Radio=Left, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115201` | `State=Hover, Flip Radio=Right, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1963` | `State=Hover, Flip Radio=Right, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1676` | `State=Focus, Flip Radio=Left, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107429` | `State=Focus, Flip Radio=Left, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115205` | `State=Focus, Flip Radio=Right, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1968` | `State=Focus, Flip Radio=Right, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1686` | `State=Focus, Flip Radio=Left, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107433` | `State=Focus, Flip Radio=Left, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115209` | `State=Focus, Flip Radio=Right, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1973` | `State=Focus, Flip Radio=Right, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1716` | `State=Disable, Flip Radio=Left, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107436` | `State=Disable, Flip Radio=Left, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115213` | `State=Disable, Flip Radio=Right, Size=lg, Checked=false, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1978` | `State=Disable, Flip Radio=Right, Size=md, Checked=false, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `479:1726` | `State=Disable, Flip Radio=Left, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6105:107440` | `State=Disable, Flip Radio=Left, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `6110:115217` | `State=Disable, Flip Radio=Right, Size=lg, Checked=true, Radio Only=false` | 328 × 38 (20.5 × 2.375) |
| `479:1983` | `State=Disable, Flip Radio=Right, Size=md, Checked=true, Radio Only=false` | 324 × 36 (20.25 × 2.25) |
| `6110:115410` | `State=Default, Flip Radio=Null, Size=lg, Checked=false, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115697` | `State=Default, Flip Radio=Null, Size=md, Checked=false, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115408` | `State=Default, Flip Radio=Null, Size=lg, Checked=true, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115699` | `State=Default, Flip Radio=Null, Size=md, Checked=true, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115406` | `State=Hover, Flip Radio=Null, Size=lg, Checked=true, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115701` | `State=Hover, Flip Radio=Null, Size=md, Checked=true, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115404` | `State=Hover, Flip Radio=Null, Size=lg, Checked=false, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115703` | `State=Hover, Flip Radio=Null, Size=md, Checked=false, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115403` | `State=Focus, Flip Radio=Null, Size=lg, Checked=false, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115705` | `State=Focus, Flip Radio=Null, Size=md, Checked=false, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115409` | `State=Disable, Flip Radio=Null, Size=lg, Checked=false, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115707` | `State=Disable, Flip Radio=Null, Size=md, Checked=false, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115407` | `State=Focus, Flip Radio=Null, Size=lg, Checked=true, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115709` | `State=Focus, Flip Radio=Null, Size=md, Checked=true, Radio Only=true` | 16 × 16 (1 × 1) |
| `6110:115405` | `State=Disable, Flip Radio=Null, Size=lg, Checked=true, Radio Only=true` | 20 × 20 (1.25 × 1.25) |
| `6110:115711` | `State=Disable, Flip Radio=Null, Size=md, Checked=true, Radio Only=true` | 16 × 16 (1 × 1) |

## Phần chưa được nguồn này xác định

- Không có state Active, Loading, Empty, Error hay Invalid trong hai set; không tạo thêm state rồi mô tả là Figma đã có.
- Không có breakpoint/responsive frame riêng cho component trong evidence này. FE docs có thể co bố cục trình bày để không tràn màn hình; phải phân biệt với quy tắc responsive sản phẩm.
- Source chỉ kiểm chứng Light của component. Dark theme website docs không phải bằng chứng component sản phẩm có theme Dark.
- Hành vi native radio theo bàn phím, label accessible, group exclusive selection là yêu cầu triển khai HTML/accessibility; không tuyên bố đó là prototype interaction đã kiểm trong Figma.
- Live definitions cấp set không trả per-layer variable ID. Phần ID binding chính xác chưa thể kết luận chỉ từ phản hồi này.

## Handoff

Components/Tokens Handler cung cấp audit và evidence cho Website Builder và Rules Verifier; FE phải kiểm build, runtime, keyboard và gallery đủ 80 variants độc lập trước khi kết luận hoàn tất. Không chỉnh sửa Figma trong task.

