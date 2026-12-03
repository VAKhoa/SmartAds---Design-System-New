# Label — native handoff

Nguồn Figma `cRZ5kIi4kD6j9lh1dbh5mh`, frame `Body` 5991:56758, đọc 03/12/2026. Năm bộ: `primitive-label`, và bốn **bộ nội bộ** (tên bắt đầu `_`) `_content-label`, `_count-character`, `_hint-text`, `_password-strength`. Chỉ Light (D9). Spec: `../source/spec.md`.

| File | Vai trò |
| --- | --- |
| `native/label.css` | CSS component (prefix `sa-label`, `sa-content-label`, `sa-count-character`, `sa-hint-text`, `sa-password-strength`) + `@font-face` Public Sans 400–700 + khối **Badge TẠM** (`sa-label__badge--draft`). Không phụ thuộc CSS docs. |
| `native/avatar.css` | Component **Avatar có sẵn**, chép nguyên quy tắc CSS của bài Avatar (`SDS-docs/content/pages/components/avatar.md`) bằng `tools/build-avatar-slot.mjs`; chỉ thay comment đầu (bỏ ID Figma). Cần khi dùng `_content-label` có avatar. Không sửa tay. |
| `native/label.html` | Markup bàn giao: mẫu đại diện cả 5 bộ, comment cách dùng. Sinh bằng `tools/build-html.mjs`. |
| `native/label.js` | ES module tùy chọn: `initCountCharacter(root)` → hàm dọn (cập nhật số ký tự); `setPasswordStrength(el, state)` (vẽ lại trạng thái, chỉ minh họa, không chấm mật khẩu). |
| `native/index.html` + `native/demo.css` | Trang minh họa: phần “Chạy thử” (ô nhập + hint + đếm ký tự thật; chọn 8 trạng thái mật khẩu) và ma trận đủ **72 variant** (khung bộ có độ rộng cố định đặt đúng metadata). `demo.css` chỉ là khung demo, **không phải handoff**. |
| `assets/` | 29 SVG nguyên bản từ Figma (không sửa byte; bảng nguồn `../source/asset-map.json`) + `avatar.png` (ảnh mẫu của Avatar, chép từ website, cùng hash Figma). |
| `fonts/public-sans/` | Public Sans 400, 500, 600, 700 (+ OFL), chép từ `SDS-docs/website/public/fonts/public-sans/`. |

## Chạy

Phục vụ thư mục `out/` qua HTTP rồi mở `/native/`, ví dụ `python -m http.server 4392` trong `out/`. Không mở qua `file://` (`@font-face` và ES module bị chặn).

## Cách dùng

```html
<link rel="stylesheet" href="avatar.css"><!-- chỉ khi có avatar -->
<link rel="stylesheet" href="label.css">

<div class="sa-label sa-label--sm sa-label--semi">
  <span class="sa-label__main">
    <label class="sa-label__content" for="name"><span class="sa-label__text">Tên chiến dịch</span><span class="sa-label__required" aria-hidden="true">*</span></label>
  </span>
</div>
<input id="name" required maxlength="65" aria-describedby="name-hint name-count">
<p id="name-hint" class="sa-hint-text sa-hint-text--md">…</p>
<p id="name-count" class="sa-count-character sa-count-character--sm sa-count-character--green" data-sa-count-for="name" aria-live="polite">…</p>
<script type="module">
  import { initCountCharacter } from './label.js';
  initCountCharacter(document);
</script>
```

- **primitive-label:** `.sa-label` + `--xs|--sm|--md|--lg|--xl` (Size) + `--semi|--medium|--regular` (Weigh; Bold mặc định). Boolean: có/không `__required`, `__sublabel`, badge, `__info`.
- **_content-label:** `.sa-content-label--lg|--md`; `--avatar` (Avatar Default/Avatar image, avatar = MỘT phần tử `.sa-avatar`), `--title-badge`, `--sub-badge`; Dot = `__dot`; Switch Account = `__switch` (avatar xs + `__switch-ring`).
- **_count-character:** `--lg|--md|--sm` + `--green|--yellow|--red|--black`. Màu do sản phẩm đặt (ngưỡng `needs-value`).
- **_hint-text:** `--lg|--md` + `--error|--warning|--brand|--sucess|--disable` (Figma `Sucess`) + `--suggest`.
- **_password-strength:** trạng thái ghi ở phần tử con (`__bar--danger|warning|success`, `__item--met|unmet`, icon từng mục) đúng 8 variant Figma, kể cả chỗ Figma lệch màu icon/chữ (designer-feedback #11).
- **Badge TẠM:** `<span class="sa-label__badge sa-label__badge--draft sa-label__badge--draft-sm|lg|tag [--draft-danger|--draft-warning]">`. **TẠM – thay bằng component Badge khi có**; vị trí cần thay: `../source/spec.md` §9.
- HTML/CSS bàn giao không chứa ID Figma; truy vết ở `../source/`.

## Yêu cầu cho website-builder (giai đoạn 2)

- **Một trang Label, sidebar đặt ngay sau Input** (quyết định người dùng 03/12/2026: “Sau Input”). Bài nguồn `SDS-docs/content/pages/components/label.md` (`status: draft`), năm bộ là năm H3 trong “Biến thể”; giữ mỗi marker `sds-playground` / `sds-variants` / `sds-examples` một lần.
- **Một Playground duy nhất có bộ chọn 5 bộ** (`primitive-label`, `_content-label`, `_count-character`, `_hint-text`, `_password-strength`), theo mục “Playground” của `website-ui-rules.md` (duyệt 03/12/2026): dùng `ComponentPlayground` → `PlaygroundBox`, một box rộng 100%, preview trái + cột thuộc tính 280px phải (dưới 768px chuyển xuống dưới), vùng mã HTML/CSS/JavaScript cao 240px với một nút “Copy code”; thêm trang vào `tests/playground.spec.js`. Controls đổi theo property của bộ đang chọn (kể cả boolean); chỉ cho chọn tổ hợp thực có (72 variant, `../source/inventory.json`). Preview/HTML/CSS/JS dùng chung source trong `native/` (CSS gồm `avatar.css` + `label.css`). Icon “Phát lại” không cần (không có hành vi chạy lại).
- Mẫu căn giữa preview theo mục “Căn giữa component trong preview”; bộ fluid (`_content-label`, `_hint-text`, `_password-strength`) đặt trong khung rộng đúng metadata (300/276, 323/320/318, 480).
- Ghi rõ bốn bộ `_` là **bộ nội bộ**. Trạng thái xác minh: cả 72 variant `read` (`../source/verification-status.json`) — không cần nhãn suy luận.
- **Avatar:** dùng nguyên `native/avatar.css` (bản chép CSS của bài Avatar), mỗi avatar một phần tử `.sa-avatar`; không dựng lại Avatar bằng `website/src/lib/avatar-preview.js`, không chép khung trạng thái.
- **Badge TẠM:** hiển thị đúng class `sa-label__badge--draft`, kèm ghi chú “Badge tạm – sẽ thay bằng component Badge”; không tự dựng component Badge.
- Không hiện raw ID Figma (website-ui-rules, “Định danh Figma và bản hiển thị”); `out/native` đã không còn ID.
- Chạy thật trong preview: `_count-character` gắn ô nhập minh họa (nếu Playground có ô nhập) và `setPasswordStrength` khi đổi trạng thái `_password-strength`.

## Token

Token qua gate A/B dùng `var(--sa-…, giá trị Light)` theo `SDS-docs/scripts/css-name.mjs`. Token gate E giữ giá trị Figma kèm tên gốc trong comment (bảng: `../source/token-map.json`). `check-tokens`: 104 phát hiện, không allowlist (tiền lệ Alert/Button Group): `label.css` 51 HARDCODED (30 màu + 21 cỡ chữ, đều gate E) · `avatar.css` 40 (38 UNKNOWN-VAR là biến nội bộ `--sa-avatar-*` của Avatar, 2 NOT-IN-TOKEN là gradient Avatar đã ghi `needs-value` ở bài Avatar) · `demo.css` 13 (khung demo). Không xin token mới.
