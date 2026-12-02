# Button Group — native handoff

Nguồn Figma `cRZ5kIi4kD6j9lh1dbh5mh` (Button Group Primitive và các thành phần, node-id trong `../brief.md`), đọc 01/12/2026. Chỉ Light (D9). CSS/JS Button Group độc lập với Button (`sa-button`) và với `SDS-docs/website/src/lib/button-component.js`; riêng recipe 6 (split Type=Group) chèn nút Button có sẵn nên cần CSS Button qua `native/button-slot.css`.

| File | Vai trò |
| --- | --- |
| `native/button-group.css` | CSS component (prefix `sa-button-group`, BEM). Không phụ thuộc CSS docs. |
| `native/button-group.html` | Markup mẫu: segmented, orientation H/V, split Default/Filter/Group, split primary (Add Product, Published, Disable), sync-fetch (Default, Fetch Loading), nút xóa (Strong/Weak/không nền/Disable), Action Single. |
| `native/button-group.js` | ES module, chỉ cần khi có nút mở rộng: `initButtonGroups(root)` → trả hàm dọn. |
| `native/index.html` + `native/demo.css` | Trang minh họa. `demo.css` chỉ là khung demo (lề, tiêu đề), **không phải handoff**, không copy vào sản phẩm. |
| `native/button-slot.html` + `native/button-slot.css` + `figma/button/asset-{10,14,23}.svg` | Nút Button có sẵn cho recipe 6 split Type=Group: **một** `<button class="sa-button sa-button--ghost-border sa-button--xs sa-button--icon-only">` chỉ chứa `sa-button__icon` (SVG Figma làm mask, đổi asset/màu theo state); trạng thái bằng `:hover` / `:focus-visible` / `:active` / `:disabled` / `[aria-disabled="true"]` trên chính nút. Sinh bằng `tools/build-button-slot.mjs` + `tools/button-native.mjs` từ dữ liệu Button đã đọc (chỉ đọc file Button). Đây là CSS của **component Button**, không phải Button Group; `button-group.css` không import nó. |
| `assets/*.svg` | 27 SVG nguyên bản tải từ Figma MCP (không sửa path/màu). |
| `fonts/public-sans/` | Public Sans 500 và 600 (+ OFL), chép từ `SDS-docs/website/public/fonts/public-sans/`. |

## Chạy

Phục vụ thư mục `out/` qua HTTP rồi mở `/native/`, ví dụ `python -m http.server 4388` trong `out/`. Không mở qua `file://` vì `mask-image` và `@font-face` bị chặn.

## Cách dùng

```html
<link rel="stylesheet" href="button-group.css">
<div class="sa-button-group sa-button-group--segmented sa-button-group--md" role="group" aria-label="Kiểu hiển thị">
  <button type="button" class="sa-button-group__item sa-button-group__item--icon-start">
    <span class="sa-button-group__icon sa-button-group__icon--grid" aria-hidden="true"></span>
    <span class="sa-button-group__label">Grid</span>
  </button>
  …
</div>
```

- Khung: `--segmented` · `--orientation` (+ `--vertical`) · `--split` · `--split-primary`; nhiều cụm cạnh nhau: bọc `sa-button-group-toolbar`.
- Size trên khung: mặc định lg, thêm `--md` / `--sm` / `--xs`. Ô đứng riêng (`__item--single`, `__item--delete`) đặt size trên ô: `__item--lg|md|sm|xs|2xs`.
- Icon trong ô: `__item--icon-start` / `--icon-end` / `--icon-both` / `--icon-only`. Icon đơn sắc dùng `<span class="sa-button-group__icon sa-button-group__icon--…">` (SVG gốc làm mask, màu đổi theo state đúng như các variant Figma); icon nhiều màu/màu cố định dùng `<img class="sa-button-group__img">`.
- State: `:hover`, `:active`, `:focus-visible`, `:disabled`, `[aria-expanded="true"]` (ô mở menu), `[aria-busy="true"]` (ô đang tải). Split primary disabled: đặt `disabled` cho cả hai ô (khối mờ 0.3). Nút xóa: `__item--delete` + `--delete-weak` / `--delete-plain`. Không có state chọn (toggle) trong Figma [NOT FOUND].
- Thay mọi nhãn trong ngoặc vuông (`[Thêm]`, `[Tên nhóm…]`) bằng hành động thật. Menu Dropdown và Tooltip là component khác; JS chỉ đồng bộ `aria-expanded` và phát sự kiện `sa-button-group-toggle`.
- HTML/CSS bàn giao không chứa ID Figma (02/12/2026); truy vết ở `../source/native-id-trace.json` (dòng có ID trước khi bỏ, sinh bằng `tools/strip-figma-ids.mjs`) và `../source/button-slot.json`.

## Token

Token qua gate A/B dùng `var(--sa-…, giá trị Light)` theo `SDS-docs/scripts/css-name.mjs`. Token gate E giữ giá trị Figma kèm tên gốc trong comment (bảng: `../source/token-map.json`). `check-tokens`: 32 phát hiện (7 ở demo.css; 20 token gate E giữ literal; 5 giá trị không có token), không allowlist theo quyết định Agent Core 01/12/2026. Danh sách chờ tokens-handler: `../source/spec.md` §7.
