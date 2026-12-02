# Alert — góp ý cho Designer (không sửa Figma)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `body` 11799:50007, đọc 02/12/2026. Code giữ nguyên tên Figma; các mục dưới chỉ là đề xuất.

| # | Bộ / node | Vấn đề | Đề xuất |
| --- | --- | --- | --- |
| 1 | `alert-plain-inline` 5747:108768 | Giá trị State sai chính tả: `alt_sucess`, `alt_waring`. | `alt_success`, `alt_warning`. |
| 2 | `toast-alert` 5652:54036 | State `Sucess` sai chính tả; bộ này viết đúng `Warning` trong khi `inline-alert` viết `Waring` → hai bộ không thống nhất. | `Success`, thống nhất `Warning` cho cả bốn bộ. |
| 3 | `inline-alert` 2219:6598 | State `Waring` sai chính tả. Lớp `Alter` (nhiều variant) và `titleAlter/messageAlter`, chữ mẫu `{Alert Mesage}` sai chính tả. | `Warning`, `Alert`, `titleAlert/messageAlert`, `{Alert Message}`. |
| 4 | Button Close (dùng trong cả 4 bộ) | Giá trị `Geometry=Retangle` sai chính tả. | `Rectangle`. |
| 5 | Bốn bộ dùng tên State khác nhau | `alt_info…` / `Sucess…` / `Info…` cho cùng một khái niệm mức độ. | Một bộ giá trị chung `info / success / warning / danger` (ds-conventions §5). |
| 6 | `inline-alert` 14470:207736 | `State=Waring, Has Description=true, Button Action=true` nhưng nội dung chỉ có tiêu đề, không có mô tả; cùng chiều cao 44 với các bản `Has Description=false`. | Đổi thành `Has Description=false` hoặc thêm mô tả. |
| 7 | `inline-alert` Button Action | Chỉ có ở Filled Subtle và System Banner; Info/Success/Error đi với `Has Description=false`, Waring với `true`. | Thống nhất tổ hợp. |
| 8 | `inline-alert` Has Description=false | Info Subtle (8466:142921) dùng Button Close Filled 24px (cao 48), Success Subtle (8466:142929) dùng Ghost Circle 20px (cao 44). | Chọn một kiểu nút đóng cho cùng property. |
| 9 | `inline-alert` Filled Tinted (3610:27928, 3610:27932) và Success Subtle Desc=false (8466:142929) | Cột chữ cố định rộng 330px, lớn hơn chỗ trống (≈314px khi có nút đóng) → tràn/chồng nút đóng khi chữ dài. | Cho cột chữ Fill container như các Style khác. Code đang dùng fill. |
| 10 | `inline-alert` Requirement Info | Chevron gợi ý mở/đóng nhưng không có biến thể thu gọn; Subtle Requirement dùng màu state cho tiêu đề còn Subtle thường dùng đen. | Thêm property Expanded (true/false) hoặc bỏ chevron; thống nhất màu tiêu đề. |
| 11 | `inline-alert` Requirement Info | Khung danh sách dùng style `Body-small/*` với variable `Typography/Font size/fs-xl` (14px) và `margin/4` — không có trong snapshot variable hiện tại (bộ cũ). `typography/size/fs-xl` hiện là 13px → cùng tên khác giá trị. | Đổi sang `Brand/Body-xs/*` (`typography/size/fs-2xl` 14) và `spacing/xs`. |
| 12 | `inline-alert` Requirement Info | Khung danh sách tên lớp `Bidding Price Input` (tên copy từ màn khác). | Đổi tên lớp theo vai trò, ví dụ `requirement-list`. |
| 13 | `toast-alert` thanh tiến trình | Bo góc bind `typography/size/fs-xs` (biến cỡ chữ 16px) thay vì biến radius. | Bind `radius/*` tương ứng. |
| 14 | `toast-alert` Hidden (5652:54059…) | Dùng biến `margin/8`, `margin/4`, `padding/2` không có trong snapshot; cấu trúc lớp khác Active run (thêm khung `text`). | Đồng bộ cấu trúc ba Animation; dùng `spacing/*`. |
| 15 | `toast-alert` độ rộng | Single Error 340 còn các state 314; Warning Hidden 310; Interactive Sucess 418 còn state khác 426. | Thống nhất độ rộng hoặc dùng Hug/min-width. |
| 16 | `toast-alert` | Không có thời lượng/easing cho chuyển Active run → overtime → Hidden (không có prototype/keyframe; `get_motion_context` rỗng). Mô tả chỉ ghi “5 giây”. | Ghi easing thanh tiến trình và thời lượng mờ dần. |
| 17 | `toast-alert` Interactive | Mô tả component “Tự động biến mất sau 5 giây” áp cho cả toast có nút hành động → xung đột WCAG 2.2.1 (Timing Adjustable): người dùng có thể mất thao tác trước khi kịp bấm. Người dùng đã quyết 02/12/2026: code cho Interactive **không tự đóng**, không có thanh tiến trình. | Sửa mô tả: chỉ Single line / Multi line tự đóng 5 giây; Interactive giữ tới khi người dùng đóng; bỏ thanh tiến trình và Animation Active run/overtime khỏi Interactive (hoặc ghi rõ không áp dụng). |
| 18 | `_notification-alert` 14478:315230 | Một khoảng trắng mang style Bold riêng trước đoạn nhấn; hiệu ứng MCP xuất `drop-shadow 0 4 4 / 0 12 12` khác thông số style `Shadow/elevation-light/400` (0 4 8 −2 / 0 12 24 −6). | Bỏ style lẻ; kiểm cách gán shadow. |
| 19 | `_notification-alert` | Tên bắt đầu `_` (bộ nội bộ) nhưng là khối người dùng thấy trực tiếp. | Xác nhận có công bố như component dùng chung không. |
| 20 | `alert-plain-inline` alt_info_gray | Chữ xám nhưng icon vẫn xanh info. | Xác nhận đây là chủ đích. |
| 21 | `inline-alert` Requirement Info | **Câu hỏi:** chevron có nghĩa mở/thu gọn danh sách không? Nếu có, cần biến thể thu gọn (property Expanded) và trạng thái chevron xoay; nếu không, bỏ chevron. Code hiện hiển thị tĩnh, hành vi `[NOT FOUND]` (quyết định người dùng 02/12/2026: “Không, chờ Designer”). | Designer trả lời và bổ sung biến thể. |
| 22 | Button (`button-state` Error/Warning/Info Tint xs; `button-main-system` Secondary Gray xs) dùng trong Alert | Padding ngang khác nhau giữa các state (8px ở Default, 10px ở Hover/Focus/Press/Disable) → nút đổi bề rộng 4px khi rê chuột/nhấn. | Giữ padding cố định giữa các state. |
