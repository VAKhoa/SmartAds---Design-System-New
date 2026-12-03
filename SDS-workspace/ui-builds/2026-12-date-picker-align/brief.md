# Date Picker left/right states và căn giữa preview

03/12/2026. User yêu cầu sửa state trái/phải Date Picker theo node mới và căn giữa component trong box preview, áp dụng cho các trang component khác.

- Figma duy nhất được đọc: file `cRZ5kIi4kD6j9lh1dbh5mh`, node `5322:160906`, Dev Mode. Dùng Figma Local, whoami phải `info@smartads.tech`; reuse Date Picker cache/session nếu đúng follow-up, chỉ đọc bổ sung tối thiểu. Không chỉnh Figma.
- Source/Components Handler: so node được giao với cache và renderer để xác định đúng mapping From/To/Start/End/left/right, dữ liệu hoặc hình học có liên quan. Sở hữu source evidence, Markdown/rule UI/Knowledge khi cần; không website code.
- Website Builder: sở hữu website code/styles/tests/README. Sửa tận nguyên nhân Date Picker, giữ source geometry và tương tác; căn giữa bằng shared preview wrapper cho workbench/examples/catalog, không đổi bố cục nội tại component. Component vừa khung phải center; mẫu rộng/cao hơn khung có overflow/scroll tới được toàn bộ, không center làm mất cạnh trái/trên. Bảo toàn PlaygroundBox/code-format và thay đổi có sẵn từ task playground-layout; không revert file đang dirty.
- QA độc lập: chỉ ghi qa/, kiểm mapping state trái/phải đối chiếu source, Date Picker nhiều trạng thái chọn khoảng, center/scroll/reachability trên Date Picker và các component hiện có qua shared wrapper; responsive Light/Dark, copy/native không bị ảnh hưởng. Reuse phần Source Date Picker/QA trước còn đúng, không quét Figma toàn bộ hoặc full website không liên quan.
- Core mirror phân công/kết quả vào đúng chat Components, FE, QA; không tạo chat/worker trùng. Source cập nhật rule center để lần sau áp dụng nhất quán.
- Không Git mutations/checkout/commit/push/deploy; không sửa token hoặc các file audit/viewport dirty không thuộc task. Build + targeted tests và independent QA phải đạt trước hoàn tất.

## Hoàn tất — 03/12/2026

- Nguồn mới xác minh Hover/Focus/Press đều có icon sau nhãn, bên phải; đã bỏ quy tắc `order:-1` cũ. Panel mở vẫn căn phải; From/To và hình học nội tại không đổi. Bằng chứng trong `source/README.md`; durable trace `website/src/lib/date-picker/alignment-source.json`.
- Shared preview wrapper căn giữa hai trục cho mẫu vừa khung trong Playground, ví dụ, catalog/table của 7 trang component; mẫu quá khổ có safe local scroll đầy đủ các cạnh. Giữ bố cục Playground/thuộc tính, code 240px và Copy code đã được duyệt ở task khác.
- Sửa lỗi thực tế phát hiện sau Apply: trigger không còn giữ width Placeholder khi hiển thị khoảng ngày. Runtime có giá trị dùng minimum Default 214px và hug nội dung; Cancel/Escape phục hồi nhãn/kích thước đã xác nhận. Catalog giữ nguyên kích thước nguồn. Không khẳng định mọi giá trị runtime đều đúng 214px.
- Maker build 33 trang static / 21 bài PASS; 14/14 checks trước sửa cuối và 2/2 focused checks sau sửa cuối. QA độc lập PASS: 108 checks căn giữa/state và 14 checks đóng lỗi width sau Apply; không lặp lại các phần đã đạt. Báo cáo: `qa/report.md`.
- Preview mới nhất: `http://127.0.0.1:4397/components/date-picker/`, HTTP 200 khớp output build. Port 4321 đang trả bản cũ, không kill process chưa xác định chủ sở hữu; dùng 4397 để review bản sửa này.
- Không thay đổi Figma, Git hoặc deploy. Các file dirty từ task playground-layout/viewport khác được bảo toàn. Core ghi kết quả vào đúng chat chuyên trách.
