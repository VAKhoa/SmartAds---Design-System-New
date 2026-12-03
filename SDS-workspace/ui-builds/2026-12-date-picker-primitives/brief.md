# Date Picker endpoints và primitive thiếu

03/12/2026. User yêu cầu kiểm/sửa hình tròn chọn Start/End bị méo và bổ sung primitive từ Figma file `cRZ5kIi4kD6j9lh1dbh5mh`, node `1537:6861`.

- Source/Components Handler: xác minh whoami info@smartads.tech trước fresh read bằng Figma Local; chỉ node đã giao và descendants cần thiết, reuse cache/session đúng follow-up. Lập inventory primitive thực tế, so với 35 mẫu cũ để xác định thiếu; kiểm layer kích thước endpoint tròn/row có co giãn. Không suy đoán bỏ qua hoặc coi mọi primitive giống calendar cell. Không sửa Figma; đọc bổ sung có giới hạn, stop first error.
- Website Builder: sở hữu website source/README/tests. Sửa tận nguyên nhân chấm oval, tách đường kính endpoint khỏi chiều cao row nếu nguồn yêu cầu; giữ connector Start/End đúng phía, ngày/selection/focus/hit target. Bổ sung primitive đầy đủ từ contract, native HTML/CSS/JS dùng chung preview/copy và catalog; giữ center wrapper, full-panel column fix và các thay đổi dirty khác.
- QA: độc lập chỉ ghi qa/, so source inventory coverage, endpoint width=height ở calendar cell và toàn bộ panel/date picker, selected Start/End/one-day/row boundary/outside month nếu có; primitive render/copy/assets, geometry và interactions. Đo vòng tròn thực tế/pseudo-layer và xem screenshot, không chỉ bbox cell; kiểm desktop/mobile/themes liên quan. Reuse các kiểm tra cũ còn đúng, không full-site/Figma sweep.
- Core mirror vào chat Components/FE/QA liên quan. Không Git checkout/commit/push/deploy hoặc sửa token, Figma, audit/viewport ngoài phạm vi. Build + targeted tests và QA cần đạt trước hoàn tất.

## Kết quả hoàn tất

- Source xác minh bằng info@smartads.tech: layer xanh 40×40px, connector 20×40px. Sửa hình vẽ 40×36.8px thành hình tròn 40×40px căn giữa, giữ nguyên chiều cao hàng compact và kích thước panel.
- Catalog hiển thị trực tiếp ba nhóm: 11 trigger, 10 panel primitive, 14 calendar cell; tổng 35 mẫu duy nhất, không thêm biến thể ngoài nguồn.
- Build đạt 33 trang / 21 bài; 13 kiểm tra tập trung đạt. QA độc lập đạt 90 kiểm tra hình học, coverage, tương tác và 4 kiểm tra copy/standalone. Core đã đọc báo cáo và xem ảnh endpoint trên Mobile.
- Giữ nguyên sửa full panel, căn giữa, mã HTML/CSS/JS dùng chung preview và copy. Chỉ hoàn tất local; không commit, push hoặc deploy.
- Review: http://127.0.0.1:4397/components/date-picker/. Bằng chứng và giới hạn tại qa/report.md.
