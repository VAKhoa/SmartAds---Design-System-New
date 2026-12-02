---
title: AI Agents
description: Giao việc cho AI bằng nguồn, phạm vi và tiêu chí kiểm tra rõ ràng.
section: Introduction
updated: 02/12/2026
status: draft
sources:
  - label: Figma SmartAds Design System
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System
  - label: Website SDS đã triển khai
    url: https://smart-ads-design-system-new.vercel.app/
---

## Giao một task

Bạn chỉ làm việc với **Agent Core**, AI agent chính. Agent Core làm rõ yêu cầu, giao việc cho sub agent đúng chuyên môn và giao một agent khác kiểm tra kết quả.

Agent có thể chạy ngầm; Core tự báo phân công, trạng thái có ý nghĩa và kết quả vào đúng chat chuyên trách hiện có, tối thiểu hai tin phân công và kết quả. Bạn không cần nhắc lại yêu cầu báo cáo. Core gom cập nhật để tiết kiệm token; chat nhận bản mirror chỉ ghi nhận, không tạo người làm trùng hoặc chat mới. Tên chat chuẩn/legacy được đối chiếu lúc chạy theo `SESSIONS.md`.

1. **Mở thư mục gốc repo** trong AI agent (Codex, Claude Code…). AI tự đọc `AGENTS.md` để biết cần mở file và skill nào cho từng loại việc.
2. **Nêu đủ bốn ý:** cần làm gì, nguồn nào phải đối chiếu (link đúng node Figma), phạm vi được sửa và thế nào là xong. Với UI, nêu thêm light/dark, trạng thái và kích thước màn hình cần kiểm tra.
3. **Xác nhận brief:** Agent Core diễn đạt lại yêu cầu, liệt kê điểm mơ hồ và hỏi bạn xác nhận. Chưa xác nhận thì chưa giao việc.
4. **Nhận báo cáo:** file đã sửa, nguồn và ngày dữ liệu, lệnh kiểm tra và kết quả, phần chưa xác minh hoặc còn chờ bạn quyết định.

Hai giới hạn cần biết:

- Quyền sửa tài liệu hoặc website không bao gồm quyền sửa Figma. AI chỉ đọc Figma bằng tài khoản `info@smartads.tech`, đúng file được giao. Chi tiết: `AGENTS.md` mục 10.
- Thiết kế mới cho SmartAds (board, spec handoff, ad format) ở lại Figma hoặc `SDS-workspace/`, không đồng bộ sang website tài liệu.

Quy trình đầy đủ: `SDS-docs/docs/_audit/agents/agent-core.md`.

## Agent và việc phụ trách

Người làm không tự kiểm; mỗi kết quả được một agent khác kiểm ở chế độ chỉ đọc.

| Agent | Phụ trách |
| --- | --- |
| Agent Core | Làm rõ yêu cầu, giao việc, điều phối kiểm chứng chéo và báo cáo. Không tự làm thay, không tự kiểm. |
| Tokens Handler | Design token: đặt/đổi tên, lint, build, đồng bộ và audit Figma, spacing/radius. |
| Components Handler | Component sản phẩm: spec, code HTML/CSS/JavaScript thuần, bài Components. |
| Knowledge Keeper | Tra cứu kèm bằng chứng, phát hiện mâu thuẫn giữa các nguồn, recap sau mỗi cập nhật. |
| Website Builder | UI website tài liệu `SDS-docs/website/`, chỉ khi bạn giao rõ. |
| UI QA Auditor | So Figma với code (QA/QC UI); chỉ đọc, chỉ ghi báo cáo. |
| Board Designer | Thiết kế màn hình, flow mới trong Figma; element mới phải chờ duyệt. |
| Design Handoff | Spec bàn giao cho developer trong Figma bằng bộ SmartAds - ESDS Specs. |
| Ad Format Builder | Ad format quảng cáo HTML/CSS/JavaScript, đặt trong `SDS-workspace/ad-formats/`. |
| Rules Verifier | Kiểm kết quả có đúng quy tắc, phạm vi và quyết định đã chốt; chỉ đọc. |

- **Vai trò chi tiết và ma trận kiểm chứng:** `SDS-docs/docs/_audit/agents/` (mỗi agent một file, ví dụ `agent-core.md`).
- **Claude Code:** agent đã cài sẵn trong `.claude/agents/`, Agent Core là agent chính. Nếu vừa thêm hoặc sửa agent, mở phiên Claude Code mới để nạp lại.
- **Codex hoặc AI khác:** nhắc AI đọc `SDS-docs/docs/_audit/agents/agent-core.md` để làm theo cùng quy trình.
- **Máy mới hoặc cần dựng lại bộ chat agent:** `SDS-docs/docs/_audit/agents/SESSIONS.md`.

## Prompt mẫu

Thay phần trong `[...]` bằng thông tin của task.

**Prompt chung**

```text
Đọc AGENTS.md và hướng dẫn cho [loại việc]. Sửa [phạm vi] dựa trên [nguồn].
Giữ dữ liệu, code và asset nguồn; ghi rõ chỗ thiếu dữ liệu. Kiểm tra
[route, mode, viewport, hành vi]; cập nhật bài bị ảnh hưởng và báo kết quả
cùng giới hạn.
```

**Component sản phẩm từ Figma**

```text
Đọc AGENTS.md và SDS-docs/content/rules/component-code-rules.md. Triển khai
component [tên] từ node [URL] bằng HTML/CSS/JavaScript thuần trong [thư mục
đích]. Giao markup, CSS, JS khi có tương tác, token/asset phụ thuộc và cách
chạy độc lập. Kiểm tra [state, viewport], bàn phím, focus và nhiều instance.
Preview, snippet và code bàn giao dùng cùng source. Ghi nguồn và phần chưa
xác minh.
```

**UI website tài liệu từ Figma**

```text
Đọc AGENTS.md và SDS-docs/content/rules/website-ui-rules.md. Sửa [trang hoặc
component] trong website theo node Figma [URL]. Phạm vi: [light/dark, state,
desktop/mobile]. Giữ font, cỡ chữ, màu, icon và cấu trúc trang theo
website-ui-rules.md. Chạy build, kiểm tra route, rà các bài docs bị ảnh hưởng
và báo nguồn cùng phần Figma chưa rõ.
```

**Audit token**

```text
Đọc AGENTS.md, skill figma-token-workflow và ds-conventions. Audit collection
[tên] trong file Figma SDS; đối chiếu variable-figma-export/, ghi ID, mode,
alias và ngày đọc. Chạy lint/suggest; ghi đề xuất vào rename-map với trạng
thái phù hợp. Không đổi tên trong Figma khi chưa có quyết định được duyệt.
Rà các bài docs phụ thuộc vào tên, số liệu hoặc trạng thái vừa đổi.
```

**Viết tài liệu**

```text
Đọc AGENTS.md, SDS-docs/content/guides/content-guide.md và bài liên quan.
Chọn đúng mục sidebar và file chính cho trang [tên]. Viết cho [người đọc]
dựa trên [nguồn cụ thể]. Tách rõ dữ liệu đã xác nhận, đề xuất và quyết định
còn mở. Cập nhật frontmatter, build website, mở route và file .md gốc để
kiểm tra link. Rà các trang khác phụ thuộc vào bài vừa đổi.
```

## Kiểm tra kết quả

Trước khi chấp nhận kết quả, đối chiếu báo cáo của AI với các câu hỏi sau:

- **Đúng nguồn?** Có link node Figma hoặc file/ID đã đối chiếu, kèm ngày dữ liệu; không lấy giá trị từ website mẫu.
- **Đúng quy tắc?** Dùng `SDS`, prefix `sa` và các quyết định đã chốt trong `AGENTS.md` mục 5. D2, D5–D8 và phần còn lại của D3 vẫn mở. Đề xuất chưa duyệt không được trình bày như quy tắc.
- **Đúng file?** Nội dung sửa trong Markdown, UI sửa trong component/CSS; không sửa tay file sinh tự động.
- **Docs còn đúng?** Build không tự viết lại bài. Các trang bị ảnh hưởng đã được rà, sửa và cập nhật `updated`.
- **Đã kiểm đủ?** Build/test đạt; đã xem đúng route, mode, state và kích thước theo phạm vi.
- **Có người kiểm?** Một agent khác đã kiểm và trả PASS.

Lệnh chạy và test website: `SDS-docs/website/README.md`. Bảng rà trang khi repo thay đổi: `SDS-docs/content/guides/workspace-guide.md`.
