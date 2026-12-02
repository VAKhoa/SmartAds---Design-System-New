# Checkbox · Preview / Code trên website tài liệu

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-checkbox-preview/`
- **Ngày / người giao:** 25/11/2026 · người dùng → Agent Core → website-builder
- **Trạng thái:** chờ kiểm
- **Người làm / người kiểm:** website-builder / ui-qa-auditor + rules-verifier (chưa kiểm)

## Lời duyệt của người dùng (nguyên văn, 25/11/2026; Agent Core xác nhận từ chat)
- "Tôi cần bạn tiếp tục xử lý component này vào @[SDS · website-builder]" (kèm Figma node 11728-182184, component Checkbox)
- Phạm vi: "Bài + viewer, như Avatar (Khuyến nghị)"
- Bộ Figma: "Cả 2 bộ (Khuyến nghị)"
- Giao việc website: "Sub agent website-builder của tôi (Khuyến nghị)"

Quyết định của Agent Core (25/11/2026): (a) Hover/Focus chỉ viết lại selector ở phía preview thành `:is(:hover,[data-sa-preview="hover"])` / `:is(:focus-visible,[data-sa-preview="focus"])`; (b) Indeterminate không nới CSP/sandbox, ưu tiên cách preview-only không script.

## Mục tiêu
Thêm viewer "Checkbox · Preview / Code" vào `/components/checkbox/`, hiển thị đủ 64 variant `primitive-checkbox` và 96 variant `_input-checkbox`, chạy đúng ba khối code của `content/pages/components/checkbox.md` (không sửa bài).

## Nguồn Figma

| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11728-182184&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 11728:182184 | frame Check Box `body` | 25/11/2026 | đã kiểm (handle SmartAds) |
| 2 | …?node-id=3768-315 | cRZ5kIi4kD6j9lh1dbh5mh | 3768:315 | `primitive-checkbox` (64) | 25/11/2026 (`get_screenshot`, chỉ đọc) | đã kiểm |
| 3 | …?node-id=449-4138 | cRZ5kIi4kD6j9lh1dbh5mh | 449:4138 | `_input-checkbox` (96) | 25/11/2026 (`get_screenshot`, chỉ đọc) | đã kiểm |

Quyền: chỉ đọc. Không ghi gì vào Figma.

## Nguồn token SDS
Không dùng token trực tiếp trong viewer: preview chạy CSS của bài (giá trị dự phòng chụp Figma 25/11/2026). CSS viewer chỉ dùng biến `--sa-docs-*`.

## Được sửa / KHÔNG được sửa
Được: `SDS-docs/website/src/**` (component/lib/style Checkbox + dispatch), `SDS-docs/website/tests/checkbox-reference.spec.js`, `SDS-docs/website/README.md`, `SDS-docs/content/guides/workspace-guide.md` (số đếm/mô tả viewer), thư mục task này.
Không: `checkbox.md` và mọi `content/pages/**`, Figma, `tokens/`, `variable-figma-export/`, `docs/_knowledge/`, `docs/_audit/`, file sinh, `next.config.mjs`/`package*.json`, `radio-button.md`, `avatar.md`, `docs-ui-consistency.spec.js`.


### Sửa tài liệu ngoài danh sách "Được sửa" gốc
Đây là đồng bộ tài liệu theo AGENTS.md §8, do Agent Core giao, trong phạm vi người dùng đã duyệt (không phải việc website-builder tự mở rộng):
- `SDS-docs/content/pages/components/checkbox.md` (components-handler): 2 dòng văn xuôi về viewer (dòng 129 và khoảng 645); dòng 623 chú thích token 7 thành 8 token Base; dòng khoảng 672 mục 10 Phản hồi cho Designer. Ba khối code trong bài không đổi.
- `SDS-docs/content/guides/content-guide.md` dòng 63 (components-handler).
- `SDS-docs/content/pages/introduction/ai-agents.md` dòng 242 (website-builder).

### Sửa sau QA vòng 1 (25/11/2026, website-builder, lỗi Minor #3)
Chỉ phía preview: `src/lib/checkbox-preview.js`, `src/components/CheckboxPreview.js` (câu tóm tắt panel "Ví dụ trong bài"), `tests/checkbox-reference.spec.js`, `SDS-docs/website/README.md` (mô tả viewer). Không đụng `checkbox.md`, CSP, sandbox, nhãn Figma 300px; md5 ba khối code vẫn khớp.

## Đầu ra (trong `out/`)
- `figma-3768-315-primitive-checkbox.png`, `figma-449-4138-input-checkbox.png`: ảnh Figma (get_screenshot, chỉ đọc) để so.
- `01-primitive-checkbox-64-{1440,390}.png`, `02-input-checkbox-96-{1440,390}.png`, `03-input-labeled-md-left-16-{1440,390}.png`, `04-example-article-html-{1440,390,320}.png`, `05-input-labeled-320.png`: ảnh viewer (04 và 05 chụp lại 25/11/2026 sau sửa lỗi Minor #3).

## Điều kiện hoàn tất
- [ ] `node SDS-workspace/_tools/check-tokens.mjs` — không áp dụng: task không tạo code component mới (code ở `checkbox.md`, do components-handler đã kiểm)
- [ ] Người kiểm (khác người làm) PASS — chờ ui-qa-auditor và rules-verifier

## Đề xuất chờ duyệt
Không có.

## Chưa xác minh / needs-value
- Hover khi trỏ vào nhãn: theo code của bài (`[UNVERIFIED]` trong bài).
- Chỉ kiểm trên Chrome (Playwright channel chrome); Firefox/Safari chưa kiểm.

## Nhật ký kiểm
- 25/11/2026 website-builder: `npm run build` PASS; `checkbox-reference.spec.js` 6/6 + `avatar-reference.spec.js` 11/11 PASS (tự chạy, không phải lượt kiểm độc lập).
- 25/11/2026 ui-qa-auditor (kiểm chéo độc lập, báo cáo `SDS-workspace/qa-reports/2026-11-checkbox-preview/`): PASS có điều kiện. Critical 0, Major 0, Minor 3: #1 dấu trừ Disable cỡ sm đang được đo lại độc lập vì components-handler cho là báo nhầm (chưa kết luận); #2 đã sửa; #3 (panel "Ví dụ trong bài" tràn 58px trong iframe ở 320px) website-builder đã sửa, xem dưới.
- 25/11/2026 rules-verifier vòng 1: FAIL nhẹ (tài liệu: bản build cũ hơn bài, văn xuôi chưa khớp); đã sửa (đồng bộ tài liệu ở trên, build lại). Vòng 2: đang chờ.
- 25/11/2026 website-builder sửa Minor #3 (tự chạy, không phải lượt kiểm độc lập):
  - Cách sửa: "Ví dụ trong bài" nay là vùng `div.pv-example` (`overflow-x:auto`, `tabindex="0"`, `role="region"`, `aria-label`), phần `inert` chuyển vào `div.pv-example-body` bên trong để vùng cuộn vẫn focus được (đặt `tabindex` trong phần tử `inert` thì không focus được). Lưới nhãn `.pv-labeled` của `_input-checkbox` cũng là vùng cuộn có tên (4 vùng, một điểm Tab mỗi nhóm) thay cho cuộn trong từng ô không có phím. Không co nhãn 300px, CSP và sandbox giữ nguyên.
  - Đo lại (iframe, 25/11/2026; trang ngoài 0px ở mọi cỡ): 1440 và 768 không có vùng cuộn; 390 chỉ lưới nhãn `_input-checkbox` cuộn +6px (khung lg 328px + đệm 6px trong vùng rộng 328px); 320: lưới nhãn +76px, "Ví dụ trong bài" +70px, đều là vùng `tabindex=0` có tên; `primitive-checkbox` không cuộn ở mọi cỡ. Document trong iframe tràn 0px ở mọi tổ hợp.
  - md5 ba khối trong `checkbox.md` (`sed -n` dòng 134–289, 295–516, 522–554): html `ed86ccac80690c3ff75e768e43d55b1c`, css `4ebfc830de8ec217b29340d40dd321e7`, js `f4c273d78e22868e42cad920f7353612`, khớp.
  - `npm run build` PASS (docs.generated.json, `public/source/docs/components/checkbox.md` và `out/` khớp bài hiện tại). `checkbox-reference.spec.js` 7/7 (thêm bài đo vùng cuộn trong iframe) + `avatar-reference.spec.js` 11/11; toàn bộ `npm run test:e2e`: 64 pass, 1 fail có sẵn `introduction.spec.js:300` (Components không còn trống, lỗi cũ chưa được duyệt sửa, không sửa).
