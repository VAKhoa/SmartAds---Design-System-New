---
title: Design System?
description: Hiểu SDS, người sử dụng và các phần của hệ thống.
section: Introduction
updated: 27/11/2026
status: draft
sources:
  - label: SmartAds
    url: https://smartads.tech/
  - label: Figma SmartAds Design System
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System
---

## SDS là gì?

**SmartAds Design System (SDS)** là tập hợp các quyết định thiết kế, thành phần giao diện và hướng dẫn sử dụng cho sản phẩm SmartAds. Mục tiêu là để một thiết kế được hiểu giống nhau từ Figma đến code.

Ví dụ: designer chọn một màu cho trạng thái lỗi. Developer cần biết vai trò của màu đó, giá trị ở từng mode và nơi được phép dùng. Tài liệu SDS ghi lại các thông tin này.

## Ai sử dụng SDS?

| Vai trò | Dùng SDS để |
| --- | --- |
| Designer | Chọn variable, style và component phù hợp trong Figma. |
| Developer | Hiểu giá trị, vai trò và hành vi trước khi triển khai giao diện. |
| PM và QA | Review tính nhất quán và phát hiện chỗ còn thiếu hướng dẫn. |
| AI agent | Đọc ngữ cảnh và quy tắc của SmartAds trước khi hỗ trợ thiết kế hoặc code. |

Advertiser và Publisher là người dùng nền tảng SmartAds, không dùng SDS trực tiếp. Đội ngũ sản phẩm dùng SDS để tạo trải nghiệm cho họ.

## Các phần của hệ thống

- **Foundation:** màu, typography, khoảng cách, bo góc, bố cục, icon và logo.
- **Design token:** giá trị có tên và vai trò, liên kết với variable/style trong Figma.
- **Component:** thành phần giao diện có biến thể, trạng thái và hành vi xác định.
- **Tài liệu:** hướng dẫn chọn và dùng đúng các phần trên.

Phần nào đã có bài, phần nào chưa: xem [Overview](/).

## Nguồn thiết kế

Figma SmartAds Design System là nguồn gốc cho tên, giá trị và liên kết của variable/style. Khi Figma và tài liệu khác nhau, xử lý theo hướng dẫn trong [FAQ](/introduction/faq/).

Tiếp tục với [Principles](/introduction/principles/) để xem các định hướng thiết kế đang được đề xuất.
