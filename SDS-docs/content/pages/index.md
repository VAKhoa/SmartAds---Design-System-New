---
title: Overview
description: Nền tảng thiết kế chung cho giao diện SmartAds.
section: Introduction
updated: 01/12/2026
status: draft
sources:
  - label: SmartAds
    url: https://smartads.tech/
  - label: Figma SmartAds Design System
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System
---

<div class="sa-actions">
  <a class="sa-action sa-action-primary" href="/introduction/getting-started/">Bắt đầu với SDS <span data-icon="arrow" aria-hidden="true"></span></a>
  <a class="sa-action" href="https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System" target="_blank" rel="noopener noreferrer">Mở thư viện Figma <span data-icon="external" aria-hidden="true"></span><span class="sr-only"> (mở tab mới)</span></a>
</div>

## Một hệ thống cho đội ngũ SmartAds

SmartAds là nền tảng quảng cáo trực tuyến kết nối nhà quảng cáo với nhà xuất bản nội dung. **SmartAds Design System (SDS)** là ngôn ngữ thiết kế chung để designer, developer, PM và QA cùng tạo và kiểm tra giao diện của nền tảng.

<div class="sa-flow" aria-label="Quy trình từ thiết kế đến sản phẩm">
  <div><strong>Thiết kế trong Figma</strong><small>Variables, styles và các quyết định thiết kế.</small></div>
  <span data-icon="arrow" aria-hidden="true"></span>
  <div><strong>Tài liệu SDS</strong><small>Giải thích vai trò và cách sử dụng.</small></div>
  <span data-icon="arrow" aria-hidden="true"></span>
  <div><strong>Giao diện SmartAds</strong><small>Triển khai và đối chiếu với thiết kế.</small></div>
</div>

## Bắt đầu từ đây

<div class="sa-entry-grid">
  <a class="sa-entry" href="/introduction/design-system/"><strong>Hiểu về SDS</strong><span>SDS là gì, dành cho ai và gồm những phần nào.</span></a>
  <a class="sa-entry" href="/introduction/getting-started/"><strong>Dùng SDS trong công việc</strong><span>Các bước đầu tiên cho designer, developer, PM và QA.</span></a>
  <a class="sa-entry" href="/introduction/principles/"><strong>Nguyên tắc thiết kế</strong><span>Bốn định hướng đề xuất cho giao diện SmartAds.</span></a>
  <a class="sa-entry" href="/introduction/ai-agents/"><strong>Làm việc cùng AI agent</strong><span>Cách giao việc, prompt mẫu và cách kiểm tra kết quả.</span></a>
</div>

## Tài liệu hiện có

Mục nào trong sidebar chưa có bài thì trang để trống cho tới khi có nguồn.

- **Foundation:** [Colors](/foundation/colors/), [Typography](/foundation/typography/), [Spacing](/foundation/spacing/), [Layout](/foundation/layout/), [Icons](/foundation/icons/) và [Logo](/foundation/logo/).
- **Components:** [Avatar](/components/avatar/), [Checkbox](/components/checkbox/), [Radio Button](/components/radio-button/) và [Button](/components/button/), mỗi bài có mẫu và mã để đối chiếu.
- **Resource:** [Figma file](/resource/figma/) để mở các file thiết kế.
- **Chưa phát hành:** SDS chưa có gói token hoặc thư viện component code để cài vào sản phẩm.

<details>
<summary>Phạm vi và lịch sử dữ liệu</summary>

## Phạm vi hiện tại

- **Số trang:** 7 trang Introduction, trang Resource / Figma file, 6 bài Foundation và 5 bài Components (19 bài tổng cộng). 11 mục Foundation, Components và Patterns còn lại đang chờ bài Markdown.
- **Layout:** bản nháp dựa trên snapshot viewport/grid và node Figma; chưa có breakpoint sản phẩm được duyệt.
- **Icons:** catalog SVG MingCute public (`@mingcute/svg@3.1.0`) có tìm kiếm, lọc, sao chép và tải file; chưa xác minh subset icon đang dùng trong các frame SmartAds.
- **Logo:** bản nháp với 177 biến thể SVG xuất từ Figma và bản PNG render tương ứng; tài khoản nguồn chưa xác minh được qua `whoami`.
- **Spacing:** bộ tên numeric `--sa-space-*` là quy ước riêng của website docs, chưa phải token sản phẩm.
- **Dữ liệu Figma:** bản chụp ngày 02/11/2026 có 690 local variables thuộc 6 collections và 132 local styles. Sau khi gộp màu trung tính và xóa ba họ màu không dùng (16/11/2026), còn 660 variables.

</details>
