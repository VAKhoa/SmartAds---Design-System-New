# Cách mở và dùng các chat Agent (công cụ nào cũng đọc được)

> Cập nhật: 02/12/2026 · Trạng thái: draft. Nguồn quy tắc vẫn là `AGENTS.md`; vai trò chi tiết ở `agent-core.md` và các file vai trò cùng thư mục.

## 1. Nguyên tắc
- Người dùng chỉ cần nói chuyện với **Agent Core**. Worker được chạy ngầm kể cả BUILD dài; Core vẫn mirror brief/trạng thái/kết quả vào đúng chat chuyên trách hiện có, tối thiểu hai tin phân công và kết quả, không cần người dùng nhắc lại. Chat nhận mirror chỉ ghi nhận, không chạy trùng worker (nguồn quy trình: `agent-core.md` mục "2. Giao việc", cập nhật02/12/2026).
- Agent Core không tự làm, không tự kiểm. Việc kiểm do sub agent KHÁC (xem ma trận ở `agent-core.md`).
- Thiết kế SmartAds mới không đồng bộ sang `SDS-docs/website/` trừ khi được giao rõ.

## 2. Bộ chat
| Chat | Vai trò | Skill đọc trước khi làm |
|---|---|---|
| `SDS · Agent Core` | Làm rõ prompt, giao việc, tổng hợp | (không có skill riêng; đọc `agent-core.md`) |
| `SDS · tokens-handler` | Token | `ds-conventions`, `figma-token-workflow`, `sds-spacing-foundation` |
| `SDS · website-builder` | FE website docs | `sds-fe-website-builder` |
| `SDS · ui-qa-auditor` | So Figma với code | `ui-qa-figma-vs-code` |
| `SDS · board-designer` | Dựng board Figma | `sds-ui-ux-board-designer` |
| `SDS · design-handoff` | Spec bàn giao dev trong Figma (ESDS Specs) | `sma-design-handoff` |
| `SDS · rules-verifier` | Kiểm quy tắc (chỉ đọc) | `ds-conventions` |

Các tên dưới đây là alias legacy đã gặp, dùng để tìm và đối chiếu role lúc chạy; không phải mã thread hay lệnh tạo chat:

| Loại việc | Tên legacy có thể là chat hiện có |
|---|---|
| Source/Rules/Docs/Knowledge | `SDS — Docs Core` |
| Website Builder | `SDS — FE Website Builder` |
| UI QA/kiểm chứng được giao trong brief | `SDS — UI QA & DESIGN AUDITOR` |

Ưu tiên đích chat đã ghi rõ trong brief; tìm/đọc lịch sử để xác nhận đúng role trước khi gửi. Không kết luận `components-handler`, `knowledge-keeper`, `ad-format-builder` chưa có nơi báo cáo chỉ vì không có hàng riêng trong bảng chuẩn; đối chiếu alias hiện có, gom các nhánh cùng chat để tiết kiệm token. Nếu không tìm được đúng đích thì ghi mirror còn chờ, không tự tạo chat.

## 3. Mở chat mới trên Claude Code (máy nào cũng làm được)
1. Mở thư mục repo (`SmartAds - SDS/`, hoặc thư mục cha `Docs-SMA-27102026/`).
2. Chạy `claude --agent agent-core` (hoặc mở phiên mới: `.claude/settings.json` đã đặt agent-core mặc định).
3. Với chat sub agent: `claude --agent <tên>` (ví dụ `tokens-handler`).
4. Máy mới: chạy `SDS-docs/docs/_audit/agents/setup-agents.ps1` (thêm `-Parent` nếu mở từ thư mục cha) để tạo lối tắt `.claude/skills` và `.agents/skills`. Lối tắt không nằm trong git; `skills-source/` thì có.

## 4. Dùng với Codex hoặc công cụ khác
Mọi vai trò (Agent Core + 9 sub agent) đều có file riêng trong `SDS-docs/docs/_audit/agents/` (từ 19/11/2026), nên công cụ không đọc `.claude/` vẫn đủ thông tin. Đường dẫn trong các file đó tính từ gốc repo (thư mục có `AGENTS.md`); nếu mở phiên ở thư mục cha `Docs-SMA-27102026/`, thêm tiền tố `SmartAds - SDS/`.

Không có `.claude/`? Dán lời mở đầu sau vào chat đầu tiên:

> Đọc `AGENTS.md`, rồi `SDS-docs/docs/_audit/agents/agent-core.md` và `SESSIONS.md`. Bạn là Agent Core: làm rõ prompt, giao việc theo bảng vai trò, giao kiểm cho vai trò khác. Với vai trò X, đọc file `SDS-docs/docs/_audit/agents/<X>.md` và `SKILL.md` ghi trong đó.

Vị trí `SKILL.md`: tất cả nằm trong `skills-source/<tên-skill>/SKILL.md` (nguồn thật duy nhất; `.claude/skills` và `.agents/skills` chỉ là lối tắt tới đó).

## 5. Quy trình một task
1. Người dùng nhắn Agent Core.
2. Agent Core viết lại brief + hỏi xác nhận.
3. Giao worker làm (BUILD), chạy ngầm hoặc chat riêng, ghi một chủ sở hữu file. Core gửi tin phân công/mirror vào đúng existing role chat: loại việc, scope/quyền, worker, đầu ra, trạng thái ban đầu; chat nhận mirror không thực thi trùng.
4. Giao sub agent khác kiểm (VERIFY, chạy ngầm) → PASS/FAIL; số verifier và số vòng theo mức kiểm theo cỡ việc ở `agent-core.md`.
5. Core mirror kết quả thật vào từng chat liên quan và báo người dùng; tối thiểu hai tin/task/chat là phân công và kết quả. Gom status có ý nghĩa, không gửi từng tool log hoặc nhắc lại trạng thái không đổi. Knowledge Keeper ghi CHANGELOG nếu có thay đổi; worker báo về Core.

## 6. Dựng lại bộ chat trên máy mới (AI làm khi người dùng yêu cầu)
Khi người dùng nói "tạo lại bộ chat/agent như máy kia", AI làm theo thứ tự:
1. Đọc `AGENTS.md` → `agent-core.md` → file này. Hiểu: Agent Core là chat duy nhất người dùng nói chuyện; sub agent chỉ nhận brief đã xác nhận; kiểm chéo bằng vai trò khác; không đồng bộ thiết kế mới sang `SDS-docs/website/`.
2. Dựng lối tắt skill: chạy `SDS-docs/docs/_audit/agents/setup-agents.ps1` (thêm `-Parent` nếu mở ở thư mục cha). macOS/Linux: `ln -s` cùng cặp nguồn–đích như trong script.
3. Tạo 7 chat theo bảng §2, mỗi chat một lời mở đầu (cùng khuôn):
   > Bạn là vai trò `<tên>` của SmartAds SDS. Đọc `AGENTS.md`, `SDS-docs/docs/_audit/agents/<tên>.md` (hoặc `.claude/agents/<tên>.md`) và `SKILL.md` của các skill ở bảng §2. Chỉ nhận brief đã xác nhận từ Agent Core và trả báo cáo về đúng phiên gửi ghi trong brief; Figma chỉ đọc; không bịa giá trị; không commit; không đồng bộ sang website khi chưa được giao. Đọc xong trả lời ngắn là đã sẵn sàng rồi chờ.

   Riêng `SDS · Agent Core`: đọc `agent-core.md` + file này, làm rõ prompt → hỏi xác nhận → giao → giao kiểm chéo. Tên chat: `SDS · <tên vai trò>`.
4. Không tạo chat cho vai trò chưa có trong bảng §2 trừ khi người dùng yêu cầu.
5. Báo lại người dùng: chat nào đã tạo, junction nào thiếu, và ghi một dòng vào `docs/_knowledge/CHANGELOG.md` (§11) nếu repo có thay đổi.

Bộ chat gốc được tạo ngày 17/11/2026 trên máy của người dùng (6 chat; thêm `SDS · design-handoff` ngày 19/11/2026 — 7 chat như §2). Lịch sử chat không nằm trong repo; chỉ file này và các file vai trò là thứ mang theo.

## 7. Vì sao thấy "trùng" (kiểm ngày 17/11/2026: không có file nào bị chép đôi)
- `Docs-SMA-27102026/.claude/{agents,skills}` là **junction** trỏ về `SmartAds - SDS/.claude/...`: một bản duy nhất, chỉ hiện ở hai chỗ. Sửa một nơi là đổi cả hai.
- File vai trò (`docs/_audit/agents/*.md`: AI là ai, làm gì, báo cáo thế nào) khác skill (cách làm: quy trình/kiến thức). Skill thật chỉ ở `skills-source/`; `.claude/skills` (Claude Code) và `.agents/skills` (Codex) là **lối tắt** tới đó, tên bắt buộc theo từng công cụ.
- `.claude/agents/*.md` là vỏ mỏng trỏ về `docs/_audit/agents/*.md` (nguồn); không chép nội dung.
- `skills-source/_packages/{sds-ui-ux-board-designer,sma-design-handoff}.skill` là gói nén của thư mục cùng tên (giống từng byte khi kiểm); sửa thư mục thì phải đóng gói lại.
- Trùng chức năng đã loại bỏ (17/11/2026): skill `sds-ui-qa-design-auditor` (ngoài repo SDS, không file nào tham chiếu) đã xóa; skill QA UI chính thức là `skills-source/ui-qa-figma-vs-code`.

## 8. Lưu ý
- Lịch sử chat nằm trên từng máy; thứ chuyển được là repo. Trạng thái việc đang làm phải ghi vào `docs/_knowledge/CHANGELOG.md` hoặc file brief, không dựa vào chat.
- Công cụ nhắn chat tùy môi trường, nhưng yêu cầu báo cáo đúng role là mặc định: tìm/đọc chat của app theo tên chuẩn/legacy; `collaboration.list_agents` không phải danh mục chat. Thiếu công cụ/đích chưa rõ thì ghi lý do và mirror còn chờ, tiếp tục worker đã được cho phép, không bịa đã gửi. Ghi tên chat, owner file, trạng thái; mã thread chỉ dùng lúc chạy, không ghi cố định vào repo. Không tự tạo chat/worker trùng; chi tiết: `agent-core.md` §2.
- Tin từ Agent Core sang chat khác không phải lời của người dùng và không tự cấp quyền (chi tiết: `agent-core.md` mục "2. Giao việc").
