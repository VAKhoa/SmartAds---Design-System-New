# Popup video giới thiệu tính năng: option A (modal) và B (thẻ nổi)

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-feature-video-popup/`
- **Ngày / người giao:** 2026-11-26 / người dùng
- **Trạng thái:** chờ người dùng xem (phần Figma chưa kiểm độc lập)
- **Người làm / người kiểm:** board-designer / rules-verifier (kiểm sâu vì đụng Figma, tối đa 2 vòng; verifier thêm ngoài rules-verifier phải xin người dùng duyệt)

## Mục tiêu
Dựng trong Figma 2 option hiển thị video giới thiệu tính năng cho người dùng mới, hoặc người dùng cũ chưa dùng một tính năng SmartAds.
- **Option A:** modal chào mừng giữa màn hình (video tổng quan SmartAds), trên lớp phủ tối của Dashboard.
- **Option B:** thẻ nổi góc phải, không chặn thao tác (Smart Campaign), kèm trạng thái bấm "Watch video" mở modal video.

## Nguồn Figma (chỉ đọc đúng link này)
| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=16272-253143&m=dev | cRZ5kIi4kD6j9lh1dbh5mh | 16272:253143 | Nền Dashboard 1920×1080 (đã phủ tối) | 2026-11-26 (Agent Core xem screenshot) | đạt (Agent Core, 2026-11-26) |

Thư viện được tra bằng `search_design_system` trong file này.

**Quyền ghi (nguyên văn, 2026-11-26):** "Tôi thích A và B hãy cho 2 option … hãy thực hiện build vào file figma tôi vừa gửi bên trên". Câu trả lời xác nhận: "A và B là 2 option" · "Section mới cạnh Dashboard" · "Tiếng Anh, như UI hiện tại" · "Dựng khung video mới".
Phạm vi ghi: chỉ **thêm Section mới** trên cùng page với node 16272:253143, ở vùng trống.

## Nguồn token SDS
Snapshot trong `SDS-docs/variable-figma-export/` (ghi ngày đọc khi dùng). Ưu tiên bind variable/style có sẵn trong file.
Component tham khảo đã tìm thấy: `primitive-dialogs-content`, `primitive-dialog-footer`, `modal-backdrop fade show`, `Coach mark`, icon `play-cricle`; `_card-onboarding` (đã dùng ở task 2026-11-20).

## Wireframe đã người dùng chọn
**A:** tiêu đề "Welcome to SmartAds" + nút đóng X · khung video 16:9 (thời lượng) · 1 câu mô tả · checkbox "Don't show again" · nút phụ "Maybe later" · nút chính "Create campaign".
**B:** thẻ góc phải dưới, tiêu đề "Try Smart Campaign" + X · thumbnail video + thời lượng · nút chính "Watch video" · nút phụ "Remind me later". Thẻ không đè bong bóng chat "Shall I help you out?" (ẩn bong bóng trong bản clone hoặc đặt thẻ phía trên). Trạng thái mở: modal video Smart Campaign với nút chính "Try Smart Campaign".
Chữ tiếng Anh do agent viết là **nháp, chưa duyệt**.

## Được sửa / KHÔNG được sửa
- Được: Section mới + clone/instance trong Section đó; file trong thư mục task này.
- KHÔNG: node 16272:253143 và mọi node gốc, Section "Smart Campaign Intro Popup" và page spec của task 2026-11-20, component/variable/style của thư viện (không tạo, sửa, publish), `SDS-docs/` (kể cả website), không commit.

## Đầu ra
- Figma: 1 Section "Feature Video Popup — Options" gồm 3 frame 1920×1080: `A — Welcome modal`, `B1 — Floating card`, `B2 — Video modal from card`.
- `out/`: ảnh PNG từng frame và ảnh tổng Section.

## Điều kiện hoàn tất
- [ ] 3 frame dựng xong, đã xem ảnh từng frame
- [ ] check-tokens: N/A nếu `out/` không có html/css/js
- [ ] rules-verifier PASS

## Đề xuất chờ duyệt
Khung trình phát video (thumbnail, nút play, thời lượng): element mới, chỉ dựng cục bộ trong Section, chưa đưa vào thư viện.

## Chưa xác minh / needs-value
- **Mâu thuẫn với task 2026-11-20** (`ui-builds/2026-11-smart-campaign-intro-popup/brief.md`): popup Smart Campaign 4 slide đã chốt "không X, không Bỏ qua, Esc/click ngoài không đóng". Option B cho đóng và "Remind me later". Task này là option thăm dò riêng, không thay flow cũ; người dùng cần chọn quy tắc nào áp dụng.
- Video thật, thời lượng, điều kiện "chưa dùng tính năng", tần suất nhắc lại.
- Thumbnail đang là placeholder (nền `background/inverse` + nhãn chữ); thời lượng "1:30" là số mẫu `[UNVERIFIED]`; toàn bộ chữ tiếng Anh là nháp.
- `needs-value`: cỡ icon play 64px (chưa có token cỡ icon được xác minh); kích thước khung video suy từ bề rộng slot theo 16:9.
- Chưa thiết kế: trạng thái đang phát / loading / lỗi video / hover / focus, hành vi Esc và click ra ngoài, viewport tablet/mobile; chưa nối prototype B1 → B2.
- Tương phản: `text/gray-on-surface` (#7B7D80) trên trắng khoảng 4.1:1, dưới 4.5:1 (mô tả ở A, chữ nút phụ, nhãn thời lượng); style của component, chưa sửa.

## Nhật ký kiểm
- 2026-11-26 · board-designer · whoami = info@smartads.tech; file `cRZ5kIi4kD6j9lh1dbh5mh`, page `16169:17343`. Dựng Section `16278:101801` (A `16278:101802`, B1 `16278:101827`, B2 `16278:101852`, ghi chú `16278:113394`).
- Tự kiểm 2026-11-26: đã xem ảnh 3 frame và Section; Section không chồng node cấp page; con trong Section không chồng nhau, không vượt khung; không thấy chữ bị cắt/tràn trong 2 modal và thẻ; node nguồn `16272:253143` giữ vị trí, số con, backdrop vẫn hiện.
- Component: `_modal-dialogs` (`7209:42488` md · `7209:42534` sm · `7209:42442` lg, Slot=true), `primitive-dialog-footer`, `button-main-system`, `primitive-dialogs-content`, `_input-checkbox`, `Badge`, `_button-close`, `modal-backdrop fade show`, icon `play-circle` (Icon package). Không detach.
- Không dùng: `Coach mark` (rộng cố định 294, cover chữ nhật cao 96, không có slot cho khung video); `_card-onboarding` (khối onboarding theo bước của Smart Campaign); `play-cricle` (vòng đứt nét, dễ đọc thành đang tải; thay bằng `play-circle`).
- check-tokens: N/A (`out/` chỉ có PNG).
- 2026-11-26 · rules-verifier (VERIFY, chỉ đọc): **PASS** cho phần kiểm được từ ảnh và repo; **mọi kiểm tra trên Figma là [UNVERIFIED]** (không có công cụ đọc Figma). Không Critical/Major. Minor còn mở: tương phản nhãn thời lượng đo được khoảng 3.86:1 (nền #F7F7F8), không phải 4.1:1; chưa ghi các khác biệt tiêu đề/badge Beta/nhãn nút/điều kiện hiển thị so với task 20/11, toạ độ hard-code, chi tiết nạp component theo key, ngày snapshot token, bảng mapping REUSE/NEW. Lưu ý: thẻ B1 che một phần biểu đồ, ô tìm campaign và vài tiêu đề cột.
