# Label — góp ý cho Designer (không sửa Figma)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `Body` 5991:56758, đọc 03/12/2026. Code và bài giữ nguyên tên Figma; các mục dưới chỉ là đề xuất.

| # | Bộ / node | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| 1 | `primitive-label` 5990:62069 | Tên property `Weigh` sai chính tả. | `Weight`. |
| 2 | `_hint-text` 5999:137736 | Giá trị State `Sucess` sai chính tả (Alert cũng có `Sucess`). | `Success`, thống nhất toàn file. |
| 3 | Năm frame `Note` (vd 5996:100414) | Khung tiêu đề tên `icon/componet`. | `icon/component`. |
| 4 | Badge trong `primitive-label` | Text style của chữ “Beta” tên `Brand/Tini/Regular`. | `Brand/Tiny/Regular` (đổi tên style là việc của tokens-handler/Designer). |
| 5 | `_content-label`, `_password-strength` | Tên property viết thường `label`, `level` trong khi các bộ khác viết hoa (`Size`, `State`, `Color`). | Viết hoa thống nhất: `Label`, `Level`. |
| 6 | `_content-label` 5991:56782 | MCP sinh hai prop `dot1` (variant `Dot`) và `dot` (boolean) → có thể variant property và boolean property cùng tên “Dot” [UNVERIFIED tên gốc]. | Đổi tên một trong hai (vd boolean `Show dot`). |
| 7 | `primitive-label` Size xl / xs | xl: chữ nhãn 20px nhưng “*” và “(Option)” 18px; xs: chữ nhãn 13px nhưng “*” 14px. Các size khác dùng một cỡ cho cả ba. | Xác nhận chủ đích, hoặc dùng một cỡ cho cả dòng. |
| 8 | `primitive-label` md / sm / xs | Dấu “*” Bold khi Weigh Bold/Semi nhưng Regular khi Medium/Regular; ở xl, lg “*” luôn Bold. | Thống nhất độ đậm của “*”. |
| 9 | `_password-strength` 6002:108383 | `Error` có 0, 1, 2, 3, 5 (thiếu 4); 8/30 tổ hợp; ý nghĩa `Error` và `Confirm` không được mô tả. | Ghi ý nghĩa property; đủ bước Error hoặc đổi sang property theo từng mục yêu cầu. |
| 10 | `_password-strength` 6004:7916 (`level=Moderate, Error=2, Confirm=true`) | Tiêu đề “Weak password. Must contain at least” trong khi level Moderate (2 vạch vàng). | Sửa tiêu đề hoặc level. |
| 11 | `_password-strength` 6004:7545 và 6004:7916 | Moderate · Error=0: 2 mục chữ xám nhưng icon dấu tích XANH. Moderate · Error=2 · Confirm: 3 mục chữ xanh nhưng icon XÁM. Code giữ đúng Figma. | Đồng bộ màu icon với màu chữ. |
| 12 | `_password-strength` Error=5, Moderate Error=2 Confirm | Hai mục cuối dùng lớp `Group` (vòng đặc khoét dấu x) khác `icon_alert` (nền tròn + dấu x trắng) của các mục lỗi khác, cùng ý nghĩa. | Dùng một icon. |
| 13 | `_password-strength` | Chữ 14px và font không bind variable (`font-['Public_Sans:Regular'] text-[14px]`); bo vạch 1.2px, khoảng cách 8px literal. | Bind `typography/size/fs-2xl`, `typography/family/display`, `spacing/sm`, `radius/*`. |
| 14 | `_password-strength` | Lớp của mục chữ xám tên `Success Message` / `Error Message` không khớp nội dung. | Đặt tên lớp theo vai trò, vd `requirement-item`. |
| 15 | `_password-strength` | Không có quy tắc chấm level (bao nhiêu yêu cầu đạt thì Weak/Moderate/Strong). Code để `needs-value`, JS chỉ vẽ trạng thái được truyền vào. | Ghi quy tắc trong mô tả component. |
| 16 | `_count-character` 6011:112726 | Không có ngưỡng đổi màu Green / Yellow / Red / Black. | Ghi ngưỡng (vd theo % so với tối đa) trong mô tả. |
| 17 | `_hint-text` | Độ rộng cố định 323px nhưng Brand/Sucess (không Suggest) 320 (lg) / 318 (md). Suggest=true không có Sucess. Warning lg dùng lớp `icon_alert`, md dùng `icon_info`. | Dùng Fill container; đủ tổ hợp; thống nhất icon. |
| 18 | `_hint-text` Suggest=true · State=Default | Giá trị gợi ý màu xanh thành công (`text/success`) ở state Default. | Xác nhận chủ đích. |
| 19 | `_content-label` | Size md chỉ có ở Avatar Default / Avatar image; Switch Account chỉ ở md; label Default/Title & Badge/Sub & Badge chỉ có lg; Dot=true chỉ ở ba label chữ. | Ghi rõ tổ hợp hợp lệ hoặc bổ sung. |
| 20 | `_content-label` | Khoảng cách 6px (subtitle), 8px (hàng tiêu đề) và min-height 22px là literal. | Bind `spacing/xs-plus`, `spacing/sm`. |
| 21 | `_content-label` Dot | Chấm luôn đỏ (#E33E32) có viền mờ; không rõ ý nghĩa (lỗi, chưa đọc, trực tuyến?). | Ghi ý nghĩa và các màu hợp lệ. |
| 22 | `_content-label` Switch Account | Vòng `Union` (hai mũi tên) là vector rời, màu #9EA1A5 không bind variable; không có trạng thái hover/nhấn. Hai bản Union khác nhau chút ít (31.0009 vs 31.0018). | Tách thành icon chuẩn, bind màu, bổ sung trạng thái nếu bấm được. |
| 23 | `primitive-label`, `_content-label` | Icon thông tin là instance `_tooltips` nhưng nội dung tooltip không có trong bộ Label. | Ghi nội dung/hành vi khi dùng. |
| 24 | Toàn bộ | Màu `text/gray` (2.59:1), `text/warning` (1.90:1), `text/disable`, `text/gray-on-surface` (4.13:1) dưới 4.5:1 trên nền trắng (audit gate E a11y). | Xem lại màu chữ phụ và cảnh báo. |
| 25 | Badge (instance component Badge 540:3151) | SDS docs chưa có component Badge; Label dùng Badge tạm. | Khi Badge được build, Label thay ngay (xem brief “Việc nhắc lại”). |
