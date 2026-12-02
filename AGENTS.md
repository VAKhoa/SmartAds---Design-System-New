# SmartAds Design System (SDS)

Đây là file `AGENTS.md` duy nhất trong dự án: điểm vào theo quy ước để Codex, Claude Code và mọi AI khác tự đọc (Claude Code nạp qua `CLAUDE.md` chỉ chứa `@AGENTS.md`), không phải tên một agent cần gọi. Đọc hết file này trước, rồi chỉ mở thêm file được liệt kê ở mục 2 cho đúng việc. Mọi đường dẫn tính từ **thư mục gốc repo** (nơi có file này, bất kể tên thư mục trên máy).

## 1. Dự án là gì
SmartAds (smartads.tech) là nền tảng AdTech self-serve ads manager + analytics/reporting. SDS là design system của nó: **Figma là nguồn gốc (root)**, repo này chứa bản chụp token, quy tắc, báo cáo audit và website tài liệu. Chi tiết sản phẩm và người dùng: `SDS-docs/content/guides/about-smartads.md`.

## 2. Việc nào → đọc file nào
| Việc | Đọc (theo thứ tự) |
|---|---|
| Bất kỳ việc nào trong `SDS-docs/` | `SDS-docs/content/rules/SDS-rules.md` (quy tắc chung) → `SDS-docs/content/guides/workspace-guide.md` (cấu trúc thư mục, chọn quy trình và lệnh kiểm tra) |
| Cần giá trị token, style, component, tên chuẩn | `SDS-docs/docs/_audit/SDS-CONTEXT.md` (bản nén, **chỉ nội dung qua quality gate**, có ngày đọc) → khi cần chi tiết: `SDS-docs/tokens/generated/tokens.json` (sinh bằng `node scripts/build-tokens.mjs`) hoặc `SDS-docs/variable-figma-export/` |
| Hỏi "token/component nào tốt, nên sửa gì" | `SDS-docs/docs/_audit/SDS-AUDIT.md` (vấn đề, đề xuất, mapping đổi tên, lộ trình, câu hỏi chờ quyết) và `SDS-docs/docs/_audit/SDS-RECONCILIATION.md` (đối chiếu Figma ↔ repo, nhóm A–E) |
| Đặt tên / đổi tên token | skill `skills-source/ds-conventions/` (+ `references/`) và `SDS-docs/tokens/rename-map.json` |
| Đồng bộ, audit, lint token từ Figma | skill `skills-source/figma-token-workflow/` |
| Spacing / radius | skill `skills-source/sds-spacing-foundation/` + `references/spacing-radius.md` |
| Build / sửa UI website tài liệu | `SDS-docs/content/rules/website-ui-rules.md` + skill `skills-source/sds-fe-website-builder/SKILL.md` + `SDS-docs/website/README.md` |
| Viết bài tài liệu | `SDS-docs/content/guides/content-guide.md` (đường dẫn từng bài) |
| Viết / mô tả **component sản phẩm** (code bàn giao) | `SDS-docs/content/rules/component-code-rules.md` |
| QA/QC UI: so Figma với code dev ("check UI", "design review", "dev code đúng design chưa") | skill `skills-source/ui-qa-figma-vs-code/SKILL.md` (+ `references/`, `scripts/`) |
| Handoff UI/spec cho developer trong Figma (dùng bộ SmartAds - ESDS Specs) | skill `skills-source/sma-design-handoff/SKILL.md` (+ `references/`, `scripts/`) |
| Việc hằng ngày: build UI, ad format, QA báo cáo, thử nghiệm (không phải ghi nhận design system) | `SDS-workspace/README.md` → làm trong thư mục task `SDS-workspace/<loại>/<năm-tháng>-<slug>/` (khuôn: `SDS-workspace/_template/brief.md`); không ghi vào `SDS-docs/` |
| Chia việc theo vai (Agent Core điều phối · tokens / components / kho tri thức · vai kỹ năng) | `SDS-docs/docs/_audit/agents/agent-core.md` (quy trình làm rõ prompt, bản đồ giao việc, ma trận kiểm chứng chéo) → `SDS-docs/docs/_audit/agents/*.md`; tra cứu nhanh: `SDS-docs/docs/_knowledge/INDEX.md`. Bản cài cho Claude Code: `.claude/agents/` (vỏ trỏ về các file này). **Máy mới / Codex / yêu cầu "tạo lại bộ chat agent":** đọc `SDS-docs/docs/_audit/agents/SESSIONS.md` (bảng chat, cách dựng lại, script `setup-agents.ps1`) |

## 3. Bản đồ cấu trúc
```text
<thư-mục-gốc-repo>/
├─ AGENTS.md                      ← file này (CLAUDE.md = `@AGENTS.md`; .gitattributes = LF)
├─ skills-source/                 **NGUỒN THẬT của mọi skill** (sửa ở đây): ds-conventions · figma-token-workflow · sds-spacing-foundation · sds-fe-website-builder · ui-qa-figma-vs-code · sds-ui-ux-board-designer · sma-design-handoff · external-design-system (con trỏ tới thư mục ngoài repo; hỏng thì báo, không thay nguồn khác) · _packages/ (gói .skill dẫn xuất)
├─ .claude/                       agents/ (agent-core + 9 sub agent, chỉ cho Claude Code) · skills/ (LỐI TẮT tới skills-source/, không chứa file thật) · settings.json (`agent: agent-core` = agent chính). Thư mục cha `Docs-SMA-27102026/.claude/{agents,skills}` cũng là lối tắt trỏ về đây
├─ .agents/skills/                LỐI TẮT tới skills-source/ cho Codex và công cụ khác (tên bắt buộc theo quy ước công cụ; không chứa file thật)
├─ SDS-workspace/                     việc hằng ngày (ad-formats · ui-builds · qa-reports · _template · _tools/check-tokens.mjs · _scratch) — TÁCH khỏi SDS-docs; đọc được SDS-docs, không ghi vào; không đồng bộ sang website. Luật: `SDS-workspace/README.md`
└─ SDS-docs/
   ├─ ds.config.json              file key Figma · prefix CSS `sa` · themes · tên collection
   ├─ variable-figma-export/      bản chụp Figma (02/11/2026, đối chiếu live 14/11/2026, cập nhật 16/11/2026: 660 variable) + usage.json (token/style nào được component dùng)
   ├─ tokens/rename-map.json      đề xuất đổi tên (chưa mục nào `approved`)
   ├─ tokens/generated/           OUTPUT sinh bằng build-tokens.mjs — không sửa tay, không commit
   ├─ scripts/                    ds-tokens.mjs (lint/suggest) · build-tokens.mjs · css-name.mjs · dump-*.figma.js (mã chạy trong Figma Plugin API, chỉ đọc)
   ├─ tests/                      run-tests.mjs (+ fixtures: dữ liệu mẫu, không phải token thật)
   ├─ content/{rules,guides,pages}  quy tắc · hướng dẫn · bài hiển thị trên website
   ├─ docs/_audit/                SDS-CONTEXT · SDS-AUDIT · SDS-RECONCILIATION (báo cáo audit) · FIGMA-CHANGELOG (Figma đã đổi gì, đọc trước khi dùng số liệu) · NEUTRAL-MERGE · UNUSED-TOKENS · agents/ (file vai trò của Agent Core và cả 9 sub agent: tokens-handler, components-handler, knowledge-keeper, website-builder, ui-qa-auditor, board-designer, design-handoff, ad-format-builder, rules-verifier — mô tả công việc, không phụ thuộc công cụ)
   ├─ docs/_knowledge/            kho tri thức PHÁI SINH (chỉ mục, quyết định, câu hỏi mở, glossary) — không phải nguồn; mâu thuẫn thì file nguồn thắng
   └─ website/                    Next.js + React (JS, CSS thuần) — website tài liệu
```

## 4. Nguồn sự thật và độ ưu tiên
1. **Figma** (file key trong `SDS-docs/ds.config.json`) thắng mọi nguồn khi mâu thuẫn.
2. `variable-figma-export/` = bản chụp có ngày; dùng khi chưa cần đọc lại Figma, luôn ghi ngày. `usage.json` cho biết token nào được component dùng.
3. `docs/_audit/*` = báo cáo suy ra từ (1)–(2), có ngày; **cập nhật lại khi Figma đổi**, không coi là nguồn gốc.
4. Code repo (CSS website, script) là tham khảo phụ; nội dung chỉ dùng cho website docs (`--sa-docs-*`, `--sa-resource-*`, `--sa-space-*`) **không** phải token sản phẩm.
5. Thứ không xác minh được ghi `[UNVERIFIED]`; không có thì ghi `[NOT FOUND]`; thiếu giá trị ghi `needs-value`. Không bịa token/component/giá trị.
6. Đề xuất đổi tên chỉ nằm trong `tokens/rename-map.json` (`proposed`/`needs-decision`); chỉ người dùng được duyệt (`approved`). Không coi đề xuất là tên đã duyệt.

## 5. Quyết định đã chốt (đừng đảo ngược khi chưa được yêu cầu)
- **D1** (02/11/2026): prefix code/CSS là `sa`; tên viết tắt dự án là `SDS`.
- **D9** (14/11/2026): token sản phẩm **chỉ Light mode** (`ds.config.json` `themes: ["light"]`). Mode Dark của `Alias` và `Shadow/elevation-dark/*` vẫn còn trong Figma nhưng ngoài phạm vi (xóa/ẩn chờ người dùng duyệt). Theme dark của **website tài liệu** vẫn giữ (tách biệt với token sản phẩm).
- **D10** (12/11/2026, xác nhận 14/11/2026): component thực tế, ví dụ cho Dev copy và code handoff dùng **HTML/CSS/JavaScript thuần**, chạy độc lập framework (`SDS-docs/content/rules/component-code-rules.md`). Website tài liệu giữ Next.js/React; cấu trúc trình bày theo `website-ui-rules.md` đã duyệt 26/11/2026; React/JSX của shell, viewer, công cụ tài liệu không phải code component bàn giao. Không chuyển website sang stack khác vì quy tắc này. Skill/hướng dẫn nào nhắc Bootstrap/jQuery/Tailwind cho component bàn giao là không áp dụng.
- **D3 — trung tính** (16/11/2026, đã áp dụng trong Figma): một thang `color/neutral/{50…950}` 13 bậc, gộp từ `color/gray` + `color/secondary dark`. Không dùng lại tên `color/gray/*`; 9 token `color/secondary dark/*` còn lại là `DEPRECATED`. Chi tiết: `SDS-docs/docs/_audit/NEUTRAL-MERGE.md`.
- **Đã xóa khỏi Figma** (16/11/2026, người dùng xóa): `color/secondary light/*`, `color/red dark/*`, `color/orange/*`. Không tạo lại, không tham chiếu. Nhật ký thay đổi Figma: `SDS-docs/docs/_audit/FIGMA-CHANGELOG.md`.
- **D4** thang cỡ chữ dùng số px · **D11** spacing giữ t-shirt · **D12** mode Dark tạm ẩn, không xóa (16/11/2026; D4 và D12 chưa áp dụng vào Figma).
- D2, D5–D8 và phần còn lại của D3: còn mở — xem `skills-source/ds-conventions/references/open-decisions.md` và `SDS-docs/docs/_audit/SDS-AUDIT.md` §6.

- **Cấu trúc website docs (26/11/2026):** người dùng duyệt R2/R3 và chọn “Áp dụng cả UI website”. Nguồn quy tắc duy nhất: `SDS-docs/content/rules/website-ui-rules.md` mục “Cấu trúc nội dung đã duyệt”. Skill FE, bài Markdown và website áp dụng theo loại nội dung; bảo toàn code/asset/token và SourceFileLinks gốc. Phê duyệt này không cấp quyền sửa Figma hoặc phát hành dữ liệu sản phẩm.
- **Định danh Figma trên website (01/12/2026):** theo yêu cầu người dùng, FE không hiển thị raw IDs, kể cả details/code/tooltip hoặc hậu tố property-key; dữ liệu truy vết vẫn giữ trong source. Quy tắc chuẩn và ngoại lệ bảo toàn link/mã chức năng ở `SDS-docs/content/rules/website-ui-rules.md`, mục “Định danh Figma và bản hiển thị”; áp dụng thay hướng dẫn cũ cho mở IDs trong SourceDetails.

## 6. Quy tắc đặt tên và tên CSS
- Mọi tên CSS của token theo **một** quy tắc trong `SDS-docs/scripts/css-name.mjs`: `--sa-` + tên Figma chữ thường, bỏ ngoặc, khoảng trắng và `/` → `-` (vd `color/red light/500` → `--sa-color-red-light-500`). Không tự nghĩ tên CSS khác.
- Giữ nguyên tên gốc trong Figma (đúng chữ hoa/thường, kể cả lỗi chính tả) khi liệt kê; chuẩn hóa chỉ là đề xuất trong rename-map.
- Phân loại token/component (báo cáo audit): **A** khớp Figma + repo · **B** chỉ Figma, qua gate, chưa có code · **C** chỉ repo · **D** cùng khái niệm khác tên/giá trị · **E** không qua gate (kèm lý do: orphan, naming, tier, hardcode, value-named, duplicate, scale-order, a11y…). Chi tiết: `SDS-RECONCILIATION.md` §3.
- Mọi file sinh tự động phải được sửa từ đầu vào hoặc script sinh, không sửa trực tiếp output (`tokens/generated/`, `website/src/styles/figma.generated.css`, `*.generated.json`, `out/`, `.next/`).

## 7. Lệnh kiểm tra (chạy từ `SDS-docs/`; chi tiết theo loại task ở workspace-guide)
```bash
node tests/run-tests.mjs                               # sau khi sửa script/token
node scripts/ds-tokens.mjs lint variable-figma-export/
node scripts/build-tokens.mjs                          # sinh tokens/generated/tokens.json
# trong website/: npm ci · npm run build · npm run test:e2e (cần Chrome)
```

## 8. Giữ thông tin liền mạch (làm sau mỗi thay đổi)
- Khi Figma đổi: đồng bộ lại `variable-figma-export/` (dump), cập nhật `usage.json`, chạy `build-tokens.mjs` và test, rồi cập nhật `docs/_audit/*` (số liệu, ngày) và `tokens/rename-map.json`.
- Sau **mọi** thay đổi trong `SDS-docs/`: kiểm tra `content/pages/`, `website/README.md` và `content/guides/workspace-guide.md` có còn đúng không (tên file, quy tắc, số liệu, lệnh, trạng thái); sửa, cập nhật `updated` trong frontmatter của trang đã sửa, rồi build. Quy trình đầy đủ: `SDS-rules.md`.
- Báo rõ nguồn, ngày dữ liệu, file đã sửa, kết quả kiểm tra và phần còn là bản nháp.

## 9. Công nghệ
- **Component bàn giao:** HTML/CSS/JS thuần (mục 5, D10). Icon sản phẩm: MingCute SVG đã khóa phiên bản, dán inline; logo/asset từ Figma.
- **Website tài liệu:** Next.js + React (JavaScript, CSS thuần), `marked`, Playwright; icon chức năng Tabler qua `website/src/components/Icon.js`. Đọc `website-ui-rules.md` khi build UI.

## 10. Truy cập Figma (bắt buộc, chỉ đọc)
- Tài khoản hợp lệ duy nhất là **`info@smartads.tech`**. Gọi `whoami` để xác minh **trước khi đọc**; không dùng phiên của bất kỳ tài khoản nào khác (kể cả tài khoản cá nhân) để kết luận về SmartAds. URL có `?m=dev` chỉ mô tả chế độ, không xác nhận tài khoản hay quyền Dev Mode.
- Ưu tiên plugin cục bộ **`figma-local@figma-local-workspace`**: dùng công cụ đọc metadata, design context, screenshot hoặc export, không điều khiển giao diện máy. Nếu plugin chưa có, được dùng **Figma MCP connector** (`get_metadata`, `get_variable_defs`, `get_design_context`, `get_screenshot`) **chỉ khi** `whoami` trả `info@smartads.tech`. Không tự chuyển sang plugin marketplace, app desktop hoặc Chrome khi người dùng chưa yêu cầu. Nếu sau này được giao dùng app desktop, chuyển sang Dev Mode ngay khi mở đúng file và xác minh panel Inspect.
- Danh sách đầy đủ token/component không lấy được bằng `get_variable_defs` (chỉ trả variable bind trong một node). Muốn đọc lại danh sách đầy đủ hoặc quét usage, chạy script **chỉ đọc** (`SDS-docs/scripts/dump-variables.figma.js`, `dump-styles.figma.js`, `dump-usage.figma.js`) qua công cụ chạy Plugin API — công cụ này về kỹ thuật có thể ghi, nên **chỉ dùng cho script đọc và chỉ khi người dùng đã cho phép rõ trong task**.
- Nếu công cụ chưa cấp, chưa xác thực đúng email, thiếu quyền đọc/Inspect hoặc bị rate limit: ghi rõ giới hạn, không kết luận từ nguồn khác như thể đã xác minh.
- Chỉ truy cập **đúng file Figma được người dùng chỉ định cho task hiện tại**: kiểm tra file key trong URL trước khi gọi; không duyệt Recents, file khác hoặc thư viện liên kết để lấy thêm dữ liệu khi chưa được giao. Nếu chưa xác định được file, hỏi rõ thay vì tự chọn.
- **Không tạo, sửa, đổi tên, di chuyển, xóa, publish hoặc thay đổi bất kỳ nội dung/cài đặt nào trong Figma** (kể cả đổi tên token/prop, xóa mode, rebind, thêm token) nếu người dùng chưa cho phép rõ ràng đúng hành động đó trên đúng file. Quyền chỉnh sửa website hoặc tài liệu SDS không đồng nghĩa quyền chỉnh sửa Figma. Đề xuất sửa Figma chỉ được ghi vào `rename-map.json` / `SDS-AUDIT.md`.

## 11. Dùng nhiều AI song song (Claude Code + Codex + khác)
- Mọi AI đọc **cùng** `AGENTS.md`; không có quy tắc riêng cho một công cụ. Thông tin cần cho việc phải nằm trong repo (file Markdown/JSON), không nằm trong trí nhớ hay phiên của một AI.
- Mọi skill có **một** nguồn thật duy nhất: `skills-source/` (định dạng `SKILL.md` dùng được cho cả Claude Code và Codex). `.claude/skills` và `.agents/skills` chỉ là lối tắt tạo bằng `SDS-docs/docs/_audit/agents/setup-agents.ps1` (không nằm trong git). Luôn sửa ở `skills-source/`; mở đúng skill theo bảng mục 2.
- Không dựa vào tính năng chỉ một công cụ có (nhắn tin giữa phiên, hook, mã phiên). Phân vai trong `docs/_audit/agents/` là mô tả công việc, ai nhận cũng làm được; `.claude/agents/` chỉ là lớp vỏ cho Claude Code, khi khác nhau thì `docs/_audit/agents/` thắng.
- **Chạy ngầm và báo vào chat đúng vai (02/12/2026):** Agent Core được giao worker chạy ngầm, kể cả việc chính của vai; Core tự mirror brief/trạng thái/kết quả vào đúng chat chuyên trách hiện có, tối thiểu hai tin phân công và kết quả cho mỗi loại việc/chat liên quan, người dùng không phải nhắc lại. Gom cập nhật có ý nghĩa để tiết kiệm token; mirror chỉ để ghi nhận, không tạo worker trùng. Tìm/đọc chat bằng công cụ thread của app theo tên chuẩn hoặc alias legacy trong `SESSIONS.md`; `collaboration.list_agents` không phải danh mục chat. Không tự tạo chat hoặc ghi mã thread cố định; công cụ thiếu thì ghi rõ báo cáo còn chờ gửi. Nguồn quy trình chi tiết duy nhất: `SDS-docs/docs/_audit/agents/agent-core.md` §2.
- **Thiết kế mới cho SmartAds không đồng bộ sang FE website** (17/11/2026): board/ad format/thiết kế mới ở lại Figma hoặc `SDS-workspace/` (thư mục task do Agent Core ghi trong brief); `SDS-docs/website/` chỉ build docs và component khi người dùng giao rõ (`docs/_audit/agents/agent-core.md`).
- Trước khi sửa: xem `git status`; không sửa cùng một file khi AI khác đang sửa. Không commit/push khi chưa được yêu cầu.
- **Thông báo khi cập nhật (yêu cầu của người dùng 16/11/2026):** mọi thay đổi liên quan sub agent (file vai trò trong `docs/_audit/agents/`, quyết định, trạng thái Figma, quy ước, cấu trúc repo) phải kèm bước: (1) AI điều phối (Agent Core) báo cho từng sub agent bị ảnh hưởng — nội dung đổi, file nào, ngày, việc họ cần làm; (2) **Knowledge Keeper gửi recap** kiến thức mới/đã sửa (thêm/sửa gì, file, nguồn, ngày, còn gì treo) về người dùng; (3) ghi một dòng vào `docs/_knowledge/CHANGELOG.md`. Không coi việc cập nhật là xong khi chưa báo và chưa có recap. Quy trình đầy đủ: `docs/_audit/agents/knowledge-keeper.md`.
- Một kiểu xuống dòng (LF, `.gitattributes`). File sinh ra (mục 6) chỉ tạo lại bằng script, không sửa tay.
