# Popup giới thiệu Smart Campaign ở Dashboard và Campaigns

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-smart-campaign-intro-popup/`
- **Ngày / người giao:** 2026-11-20 / người dùng
- **Trạng thái:** brief đã duyệt (câu trả lời 20/11/2026) — đang dựng flow Figma
- **Người làm / người kiểm:** board-designer (flow UI) → design-handoff (spec logic) / rules-verifier + tokens-handler, components-handler (chỉ đọc)

## Mục tiêu
1. Lắp các UI có sẵn vào đúng flow: người dùng mới vào Dashboard hoặc Campaigns thấy popup giới thiệu Smart Campaign (4 slide) → bấm "Thử ngay" → vào màn Smart Campaign.
2. Viết spec **logic xử lý** (không spec UI element): flow, rule, scenario của người dùng, để dev nhìn vào hiểu.

## Nguồn Figma (BẮT BUỘC — chỉ đọc nguồn, ghi chỉ ở Section mới)
| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=16169-232307&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 16169:232307 | Dashboard (1920×1080), nền popup | 2026-11-20 | đạt |
| 2 | …?node-id=16169-290027&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 16169:290027 | Create campaign (1920×1080; sidebar "Campaigns" đang chọn) — người dùng chỉ định làm nền cho phía Campaigns | 2026-11-20 | đạt |
| 3 | …?node-id=16169-235985&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 16169:235985 (4 frame: 16169:143477 / 143515 / 143553 / 143589, 1920×1024) | Onboarding cũ: modal 4 slide trên màn Create campaign | 2026-11-20 | đạt |
| 4 | (người dùng sẽ gửi link màn Smart Campaign) | cRZ5kIi4kD6j9lh1dbh5mh | chờ link | Màn đích của "Thử ngay" | — | — |

Quyền ghi: người dùng đã duyệt (20/11/2026): "lắp các UI đang hiện có sẵn vào đúng flow" và chọn **Section mới cạnh 3 màn gốc** trong file `cRZ5kIi4kD6j9lh1dbh5mh`. Không sửa node gốc (chỉ clone). Không publish/sửa thư viện.

## Yêu cầu từ Notion (đọc 2026-11-20, https://app.notion.com/p/f0b2276ddaac4c6e91087f25f0f868d4 → "Popup giới thiệu Smart Campaign ở Dashboard và Campaigns")
1. Mục tiêu: đưa popup giới thiệu ra Dashboard và Campaigns để dẫn người dùng chưa từng vào Smart Campaign sang màn Smart Campaign.
2. Điều kiện hiển thị: tài khoản **Advertiser**, đang ở **Dashboard hoặc Campaigns**; **chưa từng vào** màn Smart Campaign (mở 1 lần là tính "đã vào"); không hiển thị khi đã vào màn Smart Campaign 1 lần.
3. Nội dung popup:
   | Thành phần | Yêu cầu |
   |---|---|
   | Tiêu đề | "Giới thiệu Smart Campaign Beta" / "Introducing Smart Campaign Beta" |
   | Mô tả | Giữ nguyên nội dung hiện có |
   | Nút Bỏ qua, icon X | **Bỏ** |
   | Esc, click ra ngoài | **Không đóng** popup |
   | Slide | Giữ 4 slide hiện có |
   | Nút chính "Thử ngay / Try it now" | Hiển thị ở slide cuối. Bấm → vào Smart Campaign, popup đóng |

Quyết định của người dùng (20/11/2026): tiêu đề "Giới thiệu Smart Campaign Beta" **cố định trên cả 4 slide** (kèm badge Beta); mỗi slide giữ ý chính + mô tả hiện có như dòng phụ.

## Nội dung 4 slide hiện có (đọc từ Figma)
1. "Chào mừng đến với Auto Pilot" + badge Beta — "Tạo quảng cáo nhanh và phù hợp với thương hiệu một cách dễ dàng."
2. "Xây dựng thương hiệu doanh nghiệp của bạn" — "Nhập website của bạn để chúng tôi phân tích thương hiệu và hoạt động doanh nghiệp."
3. "Nhận ý tưởng chiến dịch" — "Tạo các ý tưởng nhằm mục tiêu phù hợp dựa trên DNA doanh nghiệp của bạn."
4. "Tạo nội dung quảng cáo" — "Tạo các mẫu quảng cáo chất lượng cao được cá nhân hóa theo nhận diện thương hiệu của bạn."
Hiện có: nút "Bỏ qua", chấm tiến trình, nút "Tiếp theo", icon X.

## Nguồn token SDS
Snapshot ngày 02/11/2026 (`SDS-docs/variable-figma-export/`); đọc lại Figma khi cần số đo/token. Không bịa giá trị.

## Được sửa / KHÔNG được sửa
- Được: tạo Section mới + clone frame trong file Figma nêu trên; file trong thư mục task này.
- KHÔNG: node gốc, thư viện/component gốc, `SDS-docs/` (kể cả website), token repo.

## Đầu ra
**A. Figma (board-designer):** Section "Smart Campaign Intro Popup" cạnh 3 màn gốc, các frame theo thứ tự flow, có nhãn tên + mũi tên nối:
- Dashboard + overlay + popup: slide 1, 2, 3, 4 (slide 4 có nút "Thử ngay").
- Create campaign (nền Campaigns) + overlay + popup: slide 1 và slide 4.
- Dashboard sạch: trạng thái "đã vào Smart Campaign → không hiện popup".
- Màn đích Smart Campaign: dùng link người dùng gửi; chưa có link → frame placeholder có nhãn.
- Popup theo yêu cầu: không Bỏ qua, không X, tiêu đề cố định + badge Beta; VI và EN.
**B. Spec logic (design-handoff):** 3 trang trong Figma (Flow & Điều kiện · Rule & Trạng thái · Kịch bản người dùng), không spec UI element; lỗi/thiếu/điều chưa chốt ở Section REVIEW.

## Điều kiện hoàn tất
- [ ] Flow dựng xong, ảnh chụp từng frame đã xem (lưu `out/`)
- [ ] `node SDS-workspace/_tools/check-tokens.mjs <thư mục task>` sạch (không có code — N/A nếu không có `out/*.html|css`)
- [ ] Người kiểm (khác người làm) PASS
- [ ] Status Card spec `Pending` tới khi người dùng duyệt REVIEW

## Đề xuất chờ duyệt (element/token/component mới — chưa vào SDS-docs)
(chưa có)

## Chưa xác minh / needs-value
- Link và node màn Smart Campaign (chờ người dùng).
- "Campaigns" = màn nào? Người dùng chỉ định frame "Create campaign" (sidebar Campaigns) làm nền; cần xác nhận khi review.
- Cờ "đã vào Smart Campaign" lưu theo tài khoản hay theo người dùng/thiết bị; popup không có cách đóng → người dùng chỉ thoát được bằng "Thử ngay": xác nhận ý đồ.
- Onboarding cũ trong màn Smart Campaign còn hiện nữa không.

## Nhật ký kiểm (PASS/FAIL, ai kiểm, bằng chứng, kết quả check-tokens)
- **2026-11-20 · components-handler (VERIFY, chỉ đọc) — flow board-designer: PASS 5/6, mục 6 chỉ ghi nhận.** Không Critical/Major lỗi dựng. (1) 8 popup là instance thật `_card-onboarding`/`modal-backdrop`, X và Bỏ qua chỉ ẩn bằng override `visible`. (2) tiêu đề cố định + Beta trên cả 4 slide, không còn "Auto Pilot". (3) nút Tiếp theo / Thử ngay và chấm tiến trình đúng. (4) không chồng node, node gốc còn nguyên cấu trúc (không có baseline lịch sử). (5) nhãn/mũi tên/placeholder bind token, chỉ stroke 4 của mũi tên cố định; chưa tra tên token của VariableID. (6) chữ EN slide 1 và 4 do agent dịch: **chưa duyệt**.
  - Cần người dùng quyết: slide 3 Figma gốc ghi "nhắm mục tiêu", Notion/brief ghi "nhằm".
  - Minor: override ẩn thứ hai ở card EN trỏ layer khác bản VI; card EN slide 1 cao 387 so với 404; mô tả slide 1 VI xuống dòng mồ côi; stroke 4 cố định.
- **2026-11-20 · rules-verifier — chưa có kết quả** (agent bị dừng giữa chừng); cần chạy lại.
- **2026-11-20 · design-handoff (BUILD) — spec logic dựng xong, chưa kiểm chéo.** Page "Page Popup Introduce Smart Campaign": SPEC 01 Flow & Điều kiện `16186:57226`, SPEC 02 Rule & Trạng thái `16192:62710`, SPEC 03 Kịch bản `16194:70448`, REVIEW `16194:71203` (20 mục / 5 nhóm). 3 Card spec `Pending`. `verify-esds.js` ok; `finish-check.js` problems [] (bản chạy giới hạn trong các Section mới). Ảnh: `out/spec-01.png`, `spec-02.png`, `spec-03.png`, `spec-review.png`.
