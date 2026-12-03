# SDS Knowledge Base — INDEX

> Kho tri thức của Knowledge Keeper. **Không phải nguồn gốc**: Figma > `variable-figma-export/` > `docs/_audit/*` > kho này. Khi mâu thuẫn, nguồn gốc thắng và mâu thuẫn được ghi ở [open-questions.md](open-questions.md).
> Tổng hợp ban đầu: **2026-11-15**; rà soát chỉ mục website/component **2026-11-26**. Các số HEAD/commit trong phần lịch sử bên dưới là ghi nhận cũ, không phải trạng thái working tree hiện tại. Snapshot và thay đổi Figma theo `FIGMA-CHANGELOG.md`; lượt cập nhật cấu trúc docs này không đọc Figma live.
> Độ tin cậy: **High** = đọc trực tiếp ở file nguồn, còn nguyên; **Med** = suy ra từ báo cáo có ngày; **Low** = từ chat/chưa xác minh.
> **Button interaction follow-up acceptance PASS01/12/2026** (in-review): source3.045 variants/81 bindings/122 Light aliases/5.935 AutoLayout/3.800 slots/38 SVG giữ nguyên SHA a489…, dữ liệu27/11 +supplement30/11. Module66b2… dùng một native button/một cây nội dung, HUG text overrides giữ padding thật; static matrix tách riêng. Verifier kiểm docs8 viewport/theme +2 clipboard +catalog sample; handoff7 gates/35 actual state snapshots/5 recipes/40 dependencies, inset20/20px, pointer/keyboard/icon-only PASS; disabled được kiểm trong deep71 snapshots2ab4 (diff66b2 chỉoptionKey), không thuộc35 handoff snapshots. Current token68 findings/0 allowlist được chấp nhận có công khai:15 A/B +46 observed (31E/10NOT_FOUND/5UNBOUND) +6 host +1 parser false positive; không phải scan sạch. Task `2026-12-button-interaction-fix/qa/report.md`, `final-handoff.json`, `token-review.json`; website18 bài/11 route trống,0 package phát hành.

> Coverage gap cũ đã được sửa và ghi rõ: static3.045-scene PASS không kiểm hết pseudo-state overlap hoặc auto-width sau label/Boolean overrides. Nhãn recipe Hủy4919:8352 là Ghost Border; prose Secondary Gray cũ sai, raw source luôn đúng. Handoffb0/50-findings ở task cũ là lịch sử, không phải output hiện tại.

> **P9 — FINAL PASS02/12/2026** (rule duyệt01/12): FE không hiển thị định danh Figma, kể cả details/code pane/tooltip/accessible names/search. `.md` gốc/source và raw clipboard/native provenance vẫn được giữ cho AI/debug; tên token/CSS/giá trị/mã chức năng và Figma/Markdown links không bị xóa. Current30nav=19 bài+11 trống/5Components, build32static. Full60 observations được nối bằng các bounded closures; final Group CSS4/4,19HTML0residual/0unclassified +2ratios, preservation/source refs PASS. Map165 first-seen giữ nguyên, không claim team restore hay provenance76extra labels. Canonical `website-ui-rules.md`, mục “Định danh Figma và bản hiển thị”; task `2026-12-hide-figma-identifiers/qa/report.md`.

> **Date Picker — local build/QA PASS 03/12/2026, in-review:** nguồn live được xác minh info@smartads.tech ngày03/12, 35 variants/22 contexts có ảnh, 29 asset references/5 SVG nguyên byte. Maker build33 static pages/21 bài/7 Components; 6/6 targeted và final2/2 PASS. QA độc lập60 checks tại8 viewport/theme cases +2 Year selection checks PASS; source guard8 checks/32 CSS callsites/0 unresolved. Nguồn kết quả: `SDS-workspace/ui-builds/2026-12-date-picker/qa/report.md`; đây là bản local chờ review, chưa deploy hoặc phát hành package sản phẩm, không đổi Figma/token approval.

## Mục lục theo chủ đề

| Chủ đề | Tóm tắt | Tổng hợp | Nguồn gốc | Dữ liệu | Tin cậy |
|---|---|---|---|---|---|
| Sản phẩm & người dùng | SmartAds = nền tảng AdTech (Advertiser/Publisher/Reader); SDS = nguồn tham chiếu thiết kế chung | [topics/product.md](topics/product.md) | `SDS-docs/content/guides/about-smartads.md` | 2026-11-03 | High |
| Nguồn sự thật & thứ tự ưu tiên | Figma > snapshot > audit > code repo > kho | [topics/sources-of-truth.md](topics/sources-of-truth.md) | `AGENTS.md` §4 | 2026-11-15 | High |
| Quyết định D1–D12 | Đã chốt: D1, D3 (neutral), D4, D9, D10, D11, D12; mở: D2, D5–D8 | [decisions.md](decisions.md) | `AGENTS.md` §5; `open-decisions.md` | 2026-11-15 | High |
| Token | 660 variable/6 collection (2026-11-16), 132 style; gate A17/B219/E424; Light-only; trung tính = `color/neutral` | [topics/tokens.md](topics/tokens.md) | `SDS-CONTEXT.md`, `SDS-RECONCILIATION.md`, `SDS-AUDIT.md`, `rename-map.json` | 2026-11-14 | High/Med |
| Component | 7 bài Avatar/Checkbox/Radio Button/Button/Button Group/Alert/Date Picker; 0 thư viện sản phẩm phát hành; code HTML/CSS/JS thuần, shared docs workbench | [topics/components.md](topics/components.md) | `component-code-rules.md`, `content-guide.md`, `website/README.md`, Date Picker QA report | 2026-12-03 (inventory, Date Picker); ngày nguồn khác giữ trong từng bài | High/Med |
| Website docs | Next.js + React; 31 route điều hướng =21 bài (7 Introduction + Resource +6 Foundation +7 Components), 10 route trống; build33 static pages. Date Picker bounded source/native/UI QA PASS03/12, local in-review; lịch sử P9/khung docs giữ phạm vi riêng | [topics/website.md](topics/website.md) | `website-ui-rules.md`, `website/README.md`, `content-guide.md`, Date Picker QA report | 2026-12-03 | High/Med |
| Quy trình & lệnh kiểm tra | Chọn việc → file; lệnh test/build; checklist đồng bộ sau mỗi thay đổi | [topics/workflow.md](topics/workflow.md) | `workspace-guide.md`, `AGENTS.md` §7–8 | 2026-11-13 | High |
| Truy cập Figma | Chỉ đọc; `whoami` = `info@smartads.tech`; chỉ đúng file được giao | [topics/figma-access.md](topics/figma-access.md) | `AGENTS.md` §10 | 2026-11-15 | High |
| Hệ thống agent | Agent Core + Tokens/Components Handler + Knowledge Keeper + 6 vai kỹ năng (Website Builder, UI QA Auditor, Board Designer, Design Handoff, Ad Format Builder, Rules Verifier); kiểm chứng chéo; bản cài Claude Code ở `.claude/agents/` | [agents.md](agents.md) | `docs/_audit/agents/*` | 2026-11-19 | High |
| Thuật ngữ | A–E, gate, Light-only, handoff… | [glossary.md](glossary.md) | nhiều file | 2026-11-15 | High |
| Việc/câu hỏi chờ quyết + mâu thuẫn phát hiện | 9 câu Audit §6, D2–D8, lệch thông tin giữa file | [open-questions.md](open-questions.md) | `SDS-AUDIT.md` §6 + rà soát | 2026-11-15 | High |
| Nhật ký kho | Ai duyệt, thêm/sửa gì | [CHANGELOG.md](CHANGELOG.md) | — | 2026-11-15 | — |

## Lịch sử thay đổi repo (HEAD `9f903d3`, 12 commit tại 2026-11-18)
Các thay đổi trước đó về audit, token, vai trò agent, `skills-source/` và `SDS-workspace/` đã nằm trong lịch sử commit; HEAD ngày 2026-11-18 là `9f903d3` (“Add Claude Code agents, skills-source, SDS-workspace; restructure skills and docs”). **Riêng lượt sửa trang Colors 2026-11-18 vẫn chưa commit** theo `git status` lúc rà soát chỉ mục. Figma đã gộp `color/neutral` và xóa ba họ màu ngày 2026-11-16; đọc `docs/_audit/FIGMA-CHANGELOG.md` trước khi dùng số liệu trong SDS-CONTEXT/AUDIT/RECONCILIATION.

## Bản đồ nhanh "cần gì → mở file nào"
- Giá trị token/component có ngày: `SDS-docs/docs/_audit/SDS-CONTEXT.md`.
- Vấn đề + đề xuất sửa: `SDS-AUDIT.md`; đối chiếu Figma↔repo: `SDS-RECONCILIATION.md`.
- Tên chuẩn: skill `ds-conventions/references/naming.md` + `tokens/rename-map.json`.
- Code component: `content/rules/component-code-rules.md`.
- Chủ đề ngoài danh sách: hỏi Knowledge Keeper qua Agent Core.
