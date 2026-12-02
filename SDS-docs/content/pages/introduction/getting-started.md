---
title: Getting Started
description: Chọn điểm bắt đầu theo công việc của bạn.
section: Introduction
updated: 27/11/2026
status: draft
sources:
  - label: Figma SmartAds Design System
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System
---

## Nếu bạn là designer

1. Mở file Figma SmartAds Design System từ trang [Resource / Figma file](/resource/figma/).
2. Tìm variable, style, component và mode liên quan đến màn hình bạn đang thiết kế. Tra vai trò và giá trị ở các bài Foundation như [Colors](/foundation/colors/) hoặc [Typography](/foundation/typography/).
3. Dùng lại định nghĩa đã có. Trường hợp thiếu hoặc chưa rõ vai trò, ghi lại để review cùng team.

## Nếu bạn là developer

1. Xác định màn hình và trạng thái cần triển khai, kèm link node Figma.
2. Tra tên và giá trị token ở bài Foundation tương ứng. Mỗi bài ghi nguồn và ngày snapshot; cần giá trị mới nhất thì đối chiếu lại Figma.
3. Viết component bàn giao bằng HTML/CSS/JavaScript thuần theo `SDS-docs/content/rules/component-code-rules.md`. Các bài Components đã có mẫu và mã được liệt kê ở [Overview](/).
4. Làm rõ phần chưa có quy tắc trước khi biến nó thành thành phần dùng chung.

SDS chưa có gói để cài vào sản phẩm; xem phạm vi hiện tại ở [Overview](/).

## Nếu bạn là PM hoặc QA

1. Mở thiết kế đã duyệt trong Figma và màn hình đã triển khai.
2. Kiểm tra nội dung, trạng thái và cách dùng component có khớp thiết kế không.
3. Khi báo vấn đề, ghi đủ:
   - tên màn hình và trạng thái;
   - thiết bị hoặc kích thước màn hình;
   - link Figma (node) để người sửa đối chiếu.

## Nếu bạn làm việc với AI

Giao việc cho AI agent (Codex, Claude Code…) theo các bước, bảng agent và prompt mẫu tại [AI Agents](/introduction/ai-agents/).

## Đọc tiếp

- [FAQ](/introduction/faq/): câu hỏi thường gặp khi dùng SDS.
- [Glossary](/introduction/glossary/): giải thích thuật ngữ trong tài liệu.
