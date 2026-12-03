# Sửa bố cục Date Picker đầy đủ

03/12/2026. User cung cấp ảnh lỗi: preset chiếm gần nửa panel, đẩy lịch thứ hai ra ngoài và ép footer/input. Yêu cầu rà các section Playground, Nhập ngày bắt đầu và kết thúc, Biến thể, Ví dụ thực tế của Date Picker đầy đủ.

- Dùng source Date Picker đã xác minh trong các task `2026-12-date-picker` và `2026-12-date-picker-align`; không cần đọc lại Figma khi source hiện có đủ chứng minh kích thước/cấu trúc. Ảnh user là bằng chứng lỗi, không phải yêu cầu đổi thiết kế.
- Maker Website Builder sở hữu website native CSS/renderer/tests/README cần thiết. Sửa nguyên nhân allocation nội tại panel, không che lỗi bằng tăng viewport/scroll hoặc scale component; giữ source panel widths, icon bên phải và center wrapper đã duyệt. Khảo sát đúng các cột preset/calendar/content/footer và source variants đầy đủ.
- QA độc lập chỉ ghi `qa/`: xác minh preset đúng độ rộng nguồn, 2 lịch đầy đủ không overlap/clipping, weekday/header/date grid, cả 2 input và Cancel/Apply nằm đúng footer. Kiểm mọi full mode/style và các section nêu trên, desktop/mobile/theme cần thiết; ngoài panel quá khổ vẫn safe local scroll. Dùng kiểm hình học bên trong và screenshot, không chỉ outer bbox như lượt trước.
- Maker và QA là hai worker riêng; Core mirror phân công/kết quả vào chat FE và UI QA. Không sửa Figma/token/viewport audit hoặc thay đổi dirty không liên quan; không Git mutation/deploy. Một build và targeted regression, chỉ lặp khi có finding cụ thể.
- Hoàn tất khi source nội tại khớp, các section đầy đủ hiển thị đúng, tương tác/copy/căn giữa không regress, build và QA PASS; ghi rõ bản local/current preview.

## Hoàn tất

- Nguyên nhân đã xác minh: preset và content cùng `flex:1` chia gần đôi chiều rộng panel; lịch có kích thước nguồn cố định bị ép/cắt, footer bị thiếu chỗ. Đây là lỗi allocation nội tại mà lượt kiểm outer bbox trước đó chưa bắt được.
- Sửa native CSS: preset cố định 146px, content/cặp lịch 625px hoặc 641px, giữ source panel 771/787px; Period giữ divider nguồn 1px với tổng 146+1+641=788px. Không tăng viewport, scale hoặc thêm overflow để che lỗi; không đổi icon/căn giữa/source state.
- Maker: build 33 trang static / 21 bài PASS; 4/4 focused tests PASS (hai structural tests mới và hai regression sau Apply).
- QA độc lập: 213 checks PASS, 0 lỗi trình duyệt; all 6 full type/style, 2 PC open specimens, bốn section user yêu cầu, layout từng cột/grid/footer, value fit và hit target, preset/date/Apply/keyboard trên desktop và narrow scroll. Chi tiết: `qa/report.md`.
- Core xem `qa/native-full-style2.png`: preset gọn đúng nguồn; cả hai lịch, hai input, Cancel/Apply đầy đủ. Ảnh wide-canvas này tách riêng khỏi bằng chứng scroll trên viewer hẹp. Các bất nhất mẫu ngày đã có trong Figma được bảo toàn.
- Preview hiện tại `http://127.0.0.1:4397/components/date-picker/` khớp build cuối; CSS/JS source/public/out có hash parity. Không Figma/Git/deploy hoặc thay đổi dirty ngoài phạm vi. Core ghi kết quả vào chat FE và QA.
