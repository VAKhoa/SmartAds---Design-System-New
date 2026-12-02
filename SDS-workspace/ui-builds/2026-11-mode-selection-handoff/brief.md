# Design handoff — Modal chọn chế độ tạo chiến dịch (Desktop)

- **Thư mục task:** `SDS-workspace/ui-builds/2026-11-mode-selection-handoff/`
- **Ngày / người giao:** 19/11/2026 · người dùng (khoava3) qua Agent Core
- **Trạng thái:** đã duyệt brief
- **Người làm / người kiểm:** design-handoff (BUILD) / ui-qa-auditor + rules-verifier (VERIFY, chỉ đọc)

## Mục tiêu
Viết tài liệu design handoff (spec cho dev + UI) cho modal `_selectionModal_primitiveCardCreatives` (800×640) dùng ở 2 màn Desktop "Choose Mode | Smart Campaign" và "Choose Mode | Manual Setting". Modal giữ nguyên kích thước, đặt giữa màn, cover mọi màn Desktop → không cần responsive. Dùng bộ ESDS Specs theo skill `sma-design-handoff`.

## Nguồn Figma
| # | Link Figma | File key | Node-id | Vai trò | Ngày đọc | whoami = info@smartads.tech |
|---|---|---|---|---|---|---|
| 1 | https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=16122-38124 | cRZ5kIi4kD6j9lh1dbh5mh | 16122:38124 (Section "Mode": màn Smart 16104:20304, màn Manual 16108:26961; modal instance 16120:37407 và 16120:37845) | thiết kế gốc cần handoff | 19/11/2026 (metadata) | design-handoff kiểm khi bắt đầu |
| 2 | (tham chiếu) frame modal gốc cũ 16104:20512 và board Dev Spec 16111:13340 (ghi redline 18/11) | cRZ5kIi4kD6j9lh1dbh5mh | 16104:20512, 16111:13340 | tham chiếu số đo đã kiểm chéo 18/11; modal mới 640 cao so với 648 cũ → đọc lại live | 18/11/2026 | — |

Quyền ghi Figma — lời duyệt nguyên văn: câu trả lời "Cùng page với Section Mode" + "Duyệt" (19/11/2026) cho đúng file `cRZ5kIi4kD6j9lh1dbh5mh`, page hiện chứa Section "Mode".

## Được sửa / KHÔNG được sửa
- Được: thêm mới các Section spec (cùng page với Section Mode, bên phải, không chồng) bằng ESDS Specs; chỉ `clone()` thiết kế gốc.
- KHÔNG: sửa thiết kế gốc (2 màn, modal, frame cũ 16104:20512, board 16111:13340); library ESDS/Design System; variable/style; `SDS-docs/` (kể cả CHANGELOG); `SDS-docs/website/`; không commit.

## Đầu ra
- Spec trong Figma: tối đa 3 trang (01 Anatomy & Layout · 02 Variants & States [Smart chọn / Manual chọn / trạng thái có thật] · 03 Interaction) + Section REVIEW riêng cho Designer. Bỏ phần responsive. Status Card = Pending.
- `out/`: ảnh chụp state dùng để viết note và ghi chú kiểm (nếu có).

## Điều kiện hoàn tất
- [x] `finish-check.js` `report.problems` rỗng, ảnh cuối đã xem (19/11/2026)
- [ ] UI QA Auditor (đối chiếu số đo/token live) và Rules Verifier (phạm vi) PASS

## Đề xuất chờ duyệt
Mọi lỗi/thiếu (ví dụ Close Button chồng title, giá trị chưa bind token, chênh 640 vs 648) → Section REVIEW, không đưa vào spec.

## Chưa xác minh / needs-value
(design-handoff điền, 19/11/2026)

- **DỪNG TRƯỚC KHI DỰNG:** `verify-esds.js` (chạy trong file `cRZ5kIi4kD6j9lh1dbh5mh`, `whoami` = info@smartads.tech) trả `ok:false`. Không import được 3 component set: **Note spec** (`0aa030d12537df425fd7745f36e6c3346aecff94`), **Label spec** (`b10c30098c271ab7258cb47866aaad9fd57f9d94`), **Dimension px** (`83132110916ccbd2eee8d3b70be36fe160f471ca`) — chưa publish thư viện ESDS Specs hoặc chưa bật thư viện trong file này. 6 set còn lại (Card spec, Spec marker, Spec layer name, Spec attribute, number-spect-badge, overlay-gaps-line) import được và đủ variant/property. Chưa ghi gì vào Figma.
- **Chạy lại verify-esds.js sau khi người dùng báo đã publish (19/11/2026):** Label spec và Dimension px nay import được (đủ variant/property). **Còn lỗi duy nhất: Note spec** (`0aa030d12537df425fd7745f36e6c3346aecff94`) — `importComponentSetByKeyAsync` báo "not found"; `search_design_system` "Note spec" cũng không trả component nào tên Note spec trong các thư viện của file. Vẫn dừng, chưa dựng, chưa ghi Figma.
- **Lần 3 (19/11/2026, sau khi người dùng báo "trong Asset đã thấy đầy đủ"):** `importComponentSetByKeyAsync` key Note spec vẫn "not found". `search_design_system` giới hạn thư viện SmartAds - ESDS Specs (libraryKey `lk-4dc3f7714ea2d460046edb1841aeb8cb300440066a7c6feb21d241d9e6ab19aa8b14447e37e4220fda86c7c2ac4b15bdf236f442a35034732660e675b3017a66`) chỉ trả: Label spec, Card spec, Dimension px, Devices (cập nhật 19/11 02:23Z) cùng Spec attribute, Spec marker, Spec layer name, Spec color token, badge_specDocs, number-spect-badge, Tags, Chips, overlay-gaps-line, Dimension line, dashed-line (cập nhật 07/2026) — **không có Note spec** dưới bất kỳ tên nào ("Note", "Note spec", "Assigned By Posted on"). Không có instance Note spec nào trong trang `📂 Specs — Sidebar Navigation` (11760:13) và board `16111:13340` để lấy key. Vẫn dừng, chưa ghi Figma.
- **Lần 4 (19/11/2026, người dùng duyệt đọc file ESDS Specs `4EOIROZR50dcaKc3xxZT1Q`, chỉ đọc):** Note spec CÓ trong file đó — trang `❖ Component` (1:413), component set `116:1071`, key `0aa030d12537df425fd7745f36e6c3346aecff94` (KHÔNG đổi so với key cũ), 10 variant (Arrow = No Arrow/Up/Right/Down/Left × State = Default/Error, đủ 10), property `Title`, `Date`, `Show Username`, `Show Badge`, `Arrow`, `State`. Nhưng import theo key vào file đích vẫn "not found" và thư viện đã publish không liệt kê nó → **Note spec chưa được publish** (người dùng cần publish lại thư viện ESDS Specs, tick Note spec). Dừng, chưa ghi Figma, không publish.
- Page đích (cùng page với Section Mode): `Page Flow Change Mode Setup Campaign` (`16070:251148`). Baseline đọc live 19/11/2026: Section Mode `16122:38124` x3766 y168 2186×2389, 2 con (`16104:20304` 1920×1024 tại 100,100; `16108:26961` 1920×1024 tại 100,1265); modal instance `16120:37407` / `16120:37845` đều 800×640 tại 560,192 trong mỗi màn; 4 con mỗi màn (Sidebar, Container_layout, modal-backdrop, modal). Frame cũ `16104:20512` vẫn 800×648.
- Node khác trên page (cần tránh chồng): `16070:256981` Section x12963 y168 4188×3848; `16111:13340` Dev Spec x11130 y248 1736×5615; `16070:251151` x7655 y-1392 1920×1024; 3 frame modal cũ y-1780 (x11335, 12184, 13009). Khoảng trống bên phải Section Mode: từ x≈5952 tới x≈11130 ở y ≥ 168 (đủ cho cột spec 2600 + REVIEW 1400 nếu originX ≈ 6352; cần CONFIG lại `originX/originY`, `finish-check.js` mặc định X0=1400 không dùng được).
- Modal 640 cao so với 648 của frame cũ: chưa đọc lại chi tiết số đo (chờ gỡ chặn).

### Kết quả build (design-handoff, 19/11/2026 ~10:00)
- `verify-esds.js` lần chạy cuối: `ok:true` (Note spec đã publish; key không đổi `0aa030d12537df425fd7745f36e6c3346aecff94`). Dựng trên page `Page Flow Change Mode Setup Campaign` (`16070:251148`), bên phải Section Mode, không chồng node nào.
- Section: `16143:14808` SPEC 01 Anatomy & Layout (6352,168 · 2600×3368) · `16144:14782` SPEC 02 Variants & States (6352,3776 · 2600×2741) · `16146:15197` UI 03 Interaction (6352,6757 · 2600×4160) · `16150:17519` REVIEW (9352,168 · 1400×1540). Status Card = Pending; Assigned By = khoava3; Posted on dùng giờ địa phương UTC+7 (`HH:mm - MMM D, YYYY`).
- `finish-check.js` (bản chỉnh CONFIG cho page này): `problems: []`; khoảng cách Section 240/240; 11 marker khớp 11 phần tử; 17 note; 1 bảng; Section Mode 2186×2389 tại (3766,168) 2 con, hai màn 1920×1024 (4 con), hai modal 800×640 tại (560,192) (4 con) không đổi.
- `check-tokens.mjs` trên thư mục task: 0 phát hiện (chỉ có ảnh PNG trong `out/`).
- Ảnh trong `out/`: state-smart/manual (modal gốc), screen-smart/manual, spec-page01-dimension, spec-page02-variants-states, spec-page03-interaction (+ artwork-final), review-section.
- Notion “Popup chọn chế độ tạo chiến dịch” (đọc 19/11/2026 qua API công khai, chỉ đọc): chỉ có câu chữ (VI/EN, 7 dòng Smart, 5 dòng Manual), không có hành vi → trang 03 chỉ ghi điều có trong thiết kế; hành vi đưa vào REVIEW.
- Ghi nhận: trong lúc làm việc, ai đó (không phải design-handoff) đã chuyển 3 frame modal cũ 648, frame `16070:251151` và board `16111:13340` vào Section `16070:256981` (nay 6463×6089, 18 con); vị trí tuyệt đối của chúng đã đổi so với lần đọc đầu, kích thước và số con giữ nguyên. Section đó cũng chứa bản nháp [NEW] Mode popup (VI/EN/Hover/Pressed/Mobile) và “Flow & behavior notes” mâu thuẫn với modal 640 (đã đưa vào REVIEW).

## Nhật ký kiểm
(Agent Core điền sau VERIFY)
