---
title: FAQ
description: Trả lời nhanh các câu hỏi khi dùng SDS.
section: Introduction
updated: 27/11/2026
status: draft
sources:
  - label: SmartAds
    url: https://smartads.tech/
  - label: Figma SmartAds Design System
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System
---

## SmartAds và SDS có quan hệ như thế nào?

SmartAds là nền tảng quảng cáo. SDS là design system để đội ngũ sản phẩm tạo và duy trì giao diện cho nền tảng đó.

## Đã có thư viện code chưa?

Chưa. Phần đã có và chưa có, gồm các bài Components có mẫu và mã, được liệt kê ở [Overview](/).

## Code component dùng gì?

- Code component, snippet để copy và code handoff dùng **HTML/CSS/JavaScript thuần**, chạy độc lập với framework.
- Preview trên website và mã copy dùng cùng một source.
- Website tài liệu dùng Next.js/React; phần đó không phải code bàn giao.

Quy tắc đầy đủ: `SDS-docs/content/rules/component-code-rules.md`.

## Thêm bài cho một mục sidebar như thế nào?

1. Tra tên file chính và frontmatter của mục trong `SDS-docs/content/guides/content-guide.md`.
2. Viết bài từ nguồn thật, không dùng khung mẫu để lấp chỗ trống.
3. Chạy `npm run build` trong `SDS-docs/website/`, rồi mở route để kiểm tra. Khối “Tài liệu nguồn” tự hiện ngay dưới title/subtitle.

## Tra giá trị ở đâu?

- **Trên website:** bài Foundation tương ứng, ví dụ [Colors](/foundation/colors/), [Typography](/foundation/typography/), [Spacing](/foundation/spacing/).
- **Trong Figma:** mở file thiết kế từ [Resource / Figma file](/resource/figma/).
- **Trong repo:** `SDS-docs/variable-figma-export/` lưu bản chụp variables và styles. Bản chụp không tự cập nhật khi Figma thay đổi.

## Tìm và dùng icon SmartAds ở đâu?

Mở [Icons](/foundation/icons/) để tìm, lọc, sao chép hoặc tải SVG. Icon chức năng của website tài liệu dùng Tabler, không phải icon sản phẩm.

## Tên viết tắt và tiền tố CSS là gì?

Tên viết tắt là **SDS**. Tiền tố CSS đã chốt là **`sa`**; biến CSS có dạng `--sa-…`.

## Bản nháp có nghĩa là gì?

Nội dung đang được biên tập và cần review. Một trang nháp có thể vừa mô tả dữ liệu đã đọc được, vừa chứa hướng dẫn đề xuất. Chỉ phần đã được duyệt mới là quy tắc chính thức.

## Khi Figma và tài liệu khác nhau thì làm gì?

Figma là nguồn gốc khi có mâu thuẫn.

1. Ghi lại link Figma, tên variable hoặc component, mode và điểm khác biệt.
2. So ngày cập nhật của bài hoặc snapshot với Figma.
3. Review cùng người phụ trách trước khi sửa tài liệu.

## Có cần gọi nhiều agent để sử dụng SDS không?

Không. Bạn chỉ giao việc cho Agent Core; Agent Core tự chia việc cho sub agent và chọn skill phù hợp. Xem [AI Agents](/introduction/ai-agents/).

## Khi quy tắc hoặc file trong dự án thay đổi, website docs có tự cập nhật không?

Không. Build chỉ chuyển Markdown hiện có thành trang web. Người sửa hoặc AI agent cần:

1. Tìm các trang bị ảnh hưởng theo bảng tác động trong `SDS-docs/content/guides/workspace-guide.md`.
2. Sửa nội dung, ví dụ và prompt đã cũ, rồi cập nhật `updated` trong frontmatter.
3. Build và xem lại các route liên quan.
