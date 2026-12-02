# Tag trạng thái ở sidebar website tài liệu

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-sidebar-status-tags/`
- **Ngày / người giao:** 25/11/2026 · người dùng → Agent Core → website-builder
- **Trạng thái:** đã sửa sau kiểm chéo vòng 1, chờ kiểm vòng 2
- **Người làm / người kiểm:** website-builder / ui-qa-auditor + rules-verifier + tokens-handler (vòng 1 xong, chờ vòng 2)

## Lời duyệt của người dùng (nguyên văn, 25/11/2026; Agent Core xác nhận từ chat)
- Yêu cầu gốc: "Tôi cần bạn bổ sung một số tag status vào menu sidebar [SDS-docs/website/] với tab có nội dung tất cả đều để là In Review màu yellow, hãy viết lại rule thông tin khi các tab nào mới được tạo sẽ sẽ được gắn chữ trên tag In Review. Và trên tab nav item menu sidebar sẽ có các trạng thái như sau: In Review (vàng), BETA (xanh biển), New (xanh green), Error (Lỗi đỏ danger), hãy sử dụng khi mà tôi yêu cầu cụ thể, tạm thời các tag sẽ sử dụng cho toàn bộ tab có nội dung là In Review"
- "Mọi tab đã có bài (Khuyến nghị)": 17 tab (Getting Started 7 gồm Overview, Design System?, Principles, Getting Started, AI Agents, FAQ, Glossary; Figma file 1; Foundation 6; Components 3 gồm Avatar, Checkbox, Radio Button). Tab chưa có bài không gắn tag.
- "Trường mới `tag` (Khuyến nghị)": mỗi bài có trường `tag` trong frontmatter (giá trị `in-review`, `beta`, `new`, `error`); thiếu trường thì mặc định `in-review`. Trạng thái `status` ở tiêu đề trang (draft, in-review, beta, stable; hiển thị "Bản nháp", "Chờ duyệt"…) GIỮ NGUYÊN, không đổi.
- "Token SDS, Light và Dark (Khuyến nghị)": màu 4 tag chọn từ token SDS đã có (không bịa màu/hex ngoài token), có bản Light và Dark cho theme docs.
- "UI rules + content guide + README (Khuyến nghị)": quy tắc mới ghi ở `content/rules/website-ui-rules.md`, `content/guides/content-guide.md`, `website/README.md` (không sửa `SDS-rules.md`, `AGENTS.md`).
- Giao việc website: cho `website-builder`.

## Mục tiêu
Tag nhỏ (pill, chỉ chữ, không icon) cạnh tên tab ở sidebar desktop và menu mobile, Light và Dark. Chỉ **In Review** được dùng thật (17 tab). **BETA, New, Error** chỉ có style và logic sẵn sàng, chứng minh bằng fixture trong test, **không gắn cho bài thật**. Viết lại quy tắc: tab/bài mới tạo tự động có In Review; `beta`, `new`, `error` chỉ khi người dùng yêu cầu cụ thể.

## Nguồn Figma
Không đọc Figma ở task này (không có link Figma, không ghi Figma). Màu lấy từ snapshot token đã chụp.

| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | không dùng | | | | | không áp dụng (không đọc Figma) |

Quyền: chỉ đọc; không ghi gì vào Figma.

## Nguồn token SDS
Snapshot `SDS-docs/variable-figma-export/` (đọc 25/11/2026; alias `readDate` 2026-11-02, file key `cRZ5kIi4kD6j9lh1dbh5mh`), đối chiếu `SDS-docs/tokens/generated/tokens.json` (gate). Tên CSS theo `SDS-docs/scripts/css-name.mjs`. Khai báo trong `SDS-docs/website/scripts/theme-tokens.mjs` để `figma.generated.css` sinh.

| Tag | Light nền / viền / chữ | Dark nền / viền / chữ |
|---|---|---|
| In Review | `--sa-color-yellow-50` / `--sa-color-yellow-200` / `--sa-color-neutral-950` | `--sa-color-opacity-yellow-10` / `--sa-color-yellow-600` / `--sa-color-yellow-100` |
| BETA | `--sa-color-blue-50` / `--sa-color-blue-200` / `--sa-color-neutral-950` | `--sa-color-opacity-blue-10` / `--sa-color-blue-400` / `--sa-color-blue-100` |
| New | `--sa-color-green-50` / `--sa-color-green-200` / `--sa-color-neutral-950` | `--sa-color-opacity-green-8` / `--sa-color-green-500` / `--sa-color-green-100` |
| Error | `--sa-surface-danger-muted` / `--sa-border-error-muted` / `--sa-color-neutral-950` | `--sa-color-opacity-red-10` / `--sa-border-error` / `--sa-color-base-white` |

Gate (theo `tokens.json` hiện có, 25/11/2026): primitive `color/yellow/{50,100,200,600}`, `color/blue/{50,100,200,400}`, `color/green/{50,100,200,500}`, `color/opacity/{yellow/10,blue/10,green/8,red/10}` là B, `color/neutral/950` và `color/base/white` là A; alias `surface/danger-muted`, `border/error-muted`, `border/error` là B. Không dùng `color/red light/*` (mọi bậc gate E, naming), không dùng `color/gray/*`, không dùng token Button (`component/button/*`; sửa sau kiểm chéo vòng 1). Chữ Light dùng `color/neutral/950` (gate A) cho cả 4 tag: token trung tính, đạt 14.39 đến 15.74 trên cả 4 nền. Chữ theo màu đạt 4.5:1 ở bậc đậm hơn (`color/yellow/800` 5.30, `color/green/700` 6.20, `color/blue/600` 5.04, `color/red light/700` 6.32 trên nền 50) nhưng chỉ `color/blue/600` qua gate (B); ba token kia gate E (orphan; red thêm naming). Bậc 500 đến 600 thấp (`yellow/600` 2.16, `green/600` 4.16, `red light/500` 3.67, `red light/600` 4.31). Dark: In Review, BETA, New chỉ dùng Base, không dùng Semantic nhóm vàng vì mode Dark của Alias đảo vai (`surface/warning-muted` Dark trỏ `color/green/900` `#0e4109`, `surface/warning` Dark trỏ `color/green/500`). Error Dark dùng một Alias, `border/error`, vì giá trị Dark của nó bằng Light (`#e33e32`, trỏ `color/red light/500` còn tồn tại, không treo); không còn Alias nào trỏ `color/red dark/*` đã xóa.

Tương phản (WCAG 2.x, đo lại 25/11/2026 sau sửa). Cách tính: Light nền đặc; Dark ghép alpha thật của nền (`#faad141a` = 26/255, `#3d63f01a` = 26/255, `#229a1614` = 20/255, `#e33e321a` = 26/255, không làm tròn giữa chừng) lên nền sidebar `#09090a` và nền hover/selected `#1f1f22`. Chữ/nền Light: In Review 15.48, BETA 14.40, New 15.74, Error 14.39. Chữ/nền Dark (sidebar / hover): In Review 14.11 / 11.03, BETA 12.07 / 9.73, New 12.87 / 10.36, Error 18.58 / 15.04 (Error cũ 10.95 / 8.86). Viền Dark so với nền tag đã ghép: In Review 7.50 / 5.86, BETA 5.34 / 4.31 (cũ `blue/600` 3.23 / 2.60), New 5.08 / 4.09 (cũ `green/600` 4.30 / 3.46), Error 4.42 / 3.58. Test đọc alpha computed đã làm tròn (0.1, 0.08) nên in số cao hơn 0.01 đến 0.05 (vd In Review 14.16 / 11.07, khớp số ui-qa-auditor).

## Được sửa / KHÔNG được sửa
Được (đã sửa): `SDS-docs/website/src/components/DocsShell.js`, `SidebarTag.js` (mới), `src/lib/sidebar-tags.js` (mới), `src/styles/sidebar-tags.css` (mới), `src/app/layout.js` (một dòng import CSS), `scripts/prepare.mjs`, `scripts/theme-tokens.mjs` (thêm 20 token; ngoài danh sách gốc, xem báo cáo), `website/.gitignore` (một dòng cho file sinh mới), `tests/sidebar-tags.spec.js` (mới), `website/README.md`, `content/rules/website-ui-rules.md`, `content/guides/content-guide.md`, thư mục task này.
Không: Figma, `content/pages/**` (không sửa file nào; 17 bài nhận mặc định `in-review`), `SDS-rules.md`, `AGENTS.md`, `docs/_knowledge/`, `docs/_audit/`, `tokens/`, `variable-figma-export/`, file sinh, `next.config.mjs`, `package*.json`, `introduction.spec.js`.

## Đầu ra (trong `out/`)
`desktop-light-1440.png`, `desktop-dark-1440.png`, `sidebar-4-tags-light-1440.png`, `sidebar-4-tags-dark-1440.png`, `mobile-menu-light-390.png`, `mobile-menu-dark-390.png`, `mobile-menu-4-tags-light-390.png`, `mobile-menu-4-tags-dark-390.png` (sinh bằng `SDS_CAPTURE=1 npx playwright test tests/sidebar-tags.spec.js`). Ảnh "4 tags" dùng fixture chèn bằng test; không phải bài thật.

## Điều kiện hoàn tất
- [ ] `node SDS-workspace/_tools/check-tokens.mjs <thư mục task>` sạch, hoặc mọi ngoại lệ có `allow-tokens.json` kèm lý do
- [ ] Người kiểm (khác người làm) PASS

## Đề xuất chờ duyệt (element/token/component mới — chưa vào SDS-docs)
Không có token hoặc component mới cho SDS. `theme-tokens.mjs` chỉ đưa token đã có trong snapshot vào theme website (19 token riêng cho tag sau vòng 1; tag còn dùng lại `color/neutral/950`, `color/base/white`). Sau vòng 1: bỏ `component/button/surface/danger/subtle`, `component/button/border/danger/subtle`, `component/button/border/danger/default`, `color/blue/600`, `color/green/600`; thêm `surface/danger-muted`, `border/error`, `color/blue/400`, `color/green/500`. `node tests/run-tests.mjs` báo gate A 36 / B 200 / E 424; `tokens/generated/tokens.json` chưa sinh lại (tokens-handler chạy build-tokens).

## Chưa xác minh / needs-value
- Không có Figma node cho tag sidebar (yêu cầu của người dùng không kèm thiết kế); kích thước/bo/chữ 11px là quyết định UI docs, ghi trong website-ui-rules.
- Test `introduction.spec.js:300` (`toBeEmpty` trên route Components) hỏng sẵn, không do task này.

## Nhật ký kiểm (PASS/FAIL, ai kiểm, bằng chứng, kết quả check-tokens)
Chưa kiểm. Người làm tự chạy: `npm run build`, `npx playwright test` (toàn bộ), `node tests/run-tests.mjs`, `ds-tokens lint`; kết quả ở báo cáo gửi Agent Core.

### Kiểm chéo vòng 1 (25/11/2026)
- ui-qa-auditor: PASS có điều kiện, 0 Critical / 1 Major / 2 Minor. Major: tag Error dùng token Button, Dark trỏ alias treo `color/red dark/*`, token viền dùng làm màu chữ. Minor (theo brief Agent Core): viền Dark BETA, New < 3:1 trên nền hover/selected (chỉ trang trí); số tương phản Dark trong rules/brief cần tính lại bằng alpha chính xác.
- rules-verifier: PASS với 1 Major (câu sai trong rules/brief: "token chữ qua gate không đạt 4.5:1", "Dark không dùng giá trị Dark của Alias"; `ai-agents.md` thiếu `sidebar-tags.generated.json` trong danh sách file sinh).
- tokens-handler: PASS có điều kiện với 1 Major (Error dùng token Button và alias Dark treo).

### Website-builder đã sửa sau vòng 1 (25/11/2026)
- Error Light: nền `surface/danger-muted` (B), viền `border/error-muted` (B), chữ `color/neutral/950` (A). Error Dark: nền `color/opacity/red/10` (B), viền `border/error` (B, Light = Dark `#e33e32`), chữ `color/base/white` (A). Không dùng `color/red light/100` và `color/red light/500` như đề xuất của tokens-handler vì cả hai là gate E (naming) trong `tokens.json`; không có token chữ đỏ nhạt nào qua gate với đúng vai trò (`border/error-disable`, `component/icon/common/danger-disable` gate B nhưng sai vai trò).
- Viền Dark BETA `color/blue/600` → `color/blue/400` (B), New `color/green/600` → `color/green/500` (B): viền Dark mọi tag ≥ 3:1 trên nền hover/selected; test thêm kiểm này.
- Sửa câu trong `website-ui-rules.md` (mục Tag sidebar) và brief: lý do chữ Light, lý do Dark dùng Base, Alias duy nhất ở Dark, số tương phản tính bằng alpha thật.
- `content/pages/introduction/ai-agents.md`: thêm `sidebar-tags.generated.json` vào danh sách file sinh.
- Chạy lại: `npm run build` OK; 3 spec (sidebar-tags, avatar-reference, checkbox-reference) 29/29 pass; `npm run test:e2e` 75 pass / 1 fail có sẵn (`introduction.spec.js:300`); `node tests/run-tests.mjs` OK, gate A 36 / B 200 / E 424; lint 183 error / 314 warn (bằng baseline). Ảnh `out/` chụp lại 25/11/2026 (`SDS_CAPTURE=1`).
- Còn chờ kiểm chéo vòng 2. Chưa tích "Người kiểm PASS".
