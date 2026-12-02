# Button — Figma → component và website docs

Ngày bắt đầu 27/11/2026 · Hoàn tất triển khai và kiểm định 01/12/2026.

## Yêu cầu và quyền thực hiện

Người dùng: “Tiếp tục tôi cần bạn xử lý component của button sẽ rất khủng lồ nên là có thể break nhỏ ra từng phần để dễ dàng kiểm soát hơn. Và nhớ tuân thủ rule layout”. Người dùng dẫn rõ `AGENTS.md`, `SDS-docs/website/` và hai node dưới đây; đây là ủy quyền triển khai Button trên website docs theo cấu trúc đã duyệt 26/11/2026. Không cần đổi cấu trúc chung.

| File Figma được phép đọc | Node | Mục đích |
| --- | --- | --- |
| `cRZ5kIi4kD6j9lh1dbh5mh` | `11662:25211` | Kiểm kê và đối chiếu Button |
| `cRZ5kIi4kD6j9lh1dbh5mh` | `11662:25957` | Kiểm kê và đối chiếu Button |

Chỉ đọc Figma Local; xác minh `whoami` = `info@smartads.tech` trước đọc. Không mở desktop/Chrome, không đổi OAuth nếu chưa có bằng chứng lỗi xác thực, không ghi Figma. Node con trong hai subtree được phép đọc để hoàn thiện component. Không đọc file khác hoặc quét toàn file ngoài phạm vi.

## Các phần triển khai

1. Nguồn: kiểm kê từng component set, tổ hợp thực có, số lượng/ID, screenshot và design context đủ chi tiết; chia theo group nguồn, không giả định tích Descartes đủ mọi tổ hợp. Lưu checkpoint và hạn chế trả dữ liệu lớn vào chat.
2. Component: native HTML/CSS/JS, prefix `sa`, token/naming theo nguồn và `css-name.mjs`; không phụ thuộc docs CSS. Preview/copy cùng source, asset nguyên bản và download qua tool quy định; không bịa state/size/theme hoặc chuẩn hóa ngoại lệ Figma.
3. Website: route Button đang có trong sidebar, khung `DocsShell` và `SourceFileLinks` gốc. Header/source → Playground → Biến thể/Thuộc tính Figma/Ví dụ thực tế → Cấu tạo & token → Hướng dẫn dùng box Do/Don't → Trợ năng text. Chia matrix theo component set, điều khiển/tra cứu để bộ lớn vẫn dễ dùng. Không API/metadata strip mới; không TOC trong body — mục lục “On this page” cột phải (`PageToc`, tự sinh) theo mục “Mục lục trang (On this page)” trong `website-ui-rules.md`, duyệt 27/11/2026. Giữ toàn bộ trang khác.
4. Kiểm và bàn giao: build, tests đúng phạm vi, đối chiếu số lượng/ID/property/token/native source, nhiều instance, copy/tabs/bàn phím/asset, desktop/mobile Light/Dark docs (product chỉ Light theo D9). Không nhầm viewport docs với breakpoint sản phẩm. Đồng bộ tài liệu và kho tri thức theo kết quả thật.

## Phân công và quyền ghi

- **Components/Tokens Source Handler:** sở hữu nguồn trong thư mục task, native handoff trong `out/`, `SDS-docs/content/pages/components/button.md`, audit Button riêng và cập nhật nội dung/guides/rules phạm vi/số liệu liên quan cùng `_knowledge` sau kết quả cuối. Không sửa `website/`, snapshot/token/rename-map, các audit token toàn hệ thống hoặc Figma. Báo contract/source ổn định cho builder trước tích hợp.
- **Website Builder:** sở hữu `SDS-docs/website/` (source/data/assets/tests và README), dùng source của Handler; chưa có nguồn chỉ khảo sát/reuse kiến trúc, không dựng Button suy đoán. Không sửa Markdown/Knowledge hoặc native handoff của Handler.
- **Rules/UI Verifier:** chỉ đọc source/implementation; chỉ ghi evidence/script/report trong `qa/` của task. Kết hợp Rules/UI QA và đối chiếu token chỉ đọc; không viết code người làm. Kiểm source trước, sau đó UI cuối. Tối đa hai vòng sửa theo quy tắc Agent Core; phát hiện cần thay đổi thiết kế/phát hành token thì escalates.
- **Core:** điều phối, brief, checkpoint, tổng hợp vấn đề thật cần người dùng quyết định. Không commit/push/deploy hoặc tự chỉnh sản phẩm Figma.

### Chia tiếp native mapping (27/11/2026)

Sau khi có full node-value export và bằng chứng asset-slot, Website Builder sở hữu pure JavaScript renderer/CSS canonical tại `website/src/lib/button-component.js`; Components Handler dùng đúng module này để xuất handoff HTML/CSS/JS tại task `out/`. Source Handler vẫn sở hữu dữ liệu nguồn, binding/token/asset audit và bài component; không duy trì hai bộ CSS/JS sửa độc lập. Website build chỉ đọc input/module bền trong website, không phụ thuộc thư mục task lúc runtime hoặc normal build. Code Dev copy là HTML/CSS/JS độc lập framework; renderer/React của tài liệu không thay code bàn giao. Đây là chia nhỏ phần implementation đã được người dùng giao, không mở rộng phạm vi hoặc thay layout.

## Bảo toàn

Working tree đang có nhiều thay đổi cũ trước task. Không hoàn nguyên/clean/format rộng hoặc quy toàn bộ diff cho Button. Không sửa generated output bằng tay; sửa đầu vào/script khi cần. Không dọn demo hoặc task cũ. Mọi quyết định cần thiếu nguồn ghi `[UNVERIFIED]`/`[NOT FOUND]`/`needs-value`, không lấp bằng component tương tự.

## Điều kiện hoàn tất

Hai subtree được kiểm kê đầy đủ và có checkpoint số lượng; mọi bộ có thật được preview/copy đúng nguồn, layout chung tuân thủ rule, build/tests liên quan PASS, Rules/UI Verifier độc lập PASS; tài liệu/guides/README/Knowledge nhất quán, báo rõ phần chưa thể xác minh. Preview local chạy để review.

## Checkpoint nguồn và hạn mức — 27/11/2026

Các mục dưới là lịch sử checkpoint, không phải kết luận UI cuối.

Kết quả cuối: trang Button đã triển khai, build 18 bài/31 static routes PASS; nguồn gồm 3.045 variants, 38 SVG và 3.800 vị trí asset. Verifier độc lập xác nhận toàn bộ 3.045 mẫu native, 10 trường hợp viewport/theme, 9 nhóm tương tác, PageToc và 10 kiểm tra đóng gap Copy CSS/standalone/responsive PASS. Các ví dụ có Copy CSS và handoff đủ recipe dependencies; lỗi grid nở ngang ở HTML tab 320px đã sửa. Nguồn `a489…1580`, module native `b0b58…5156d` giữ nguyên. Báo cáo cuối: `qa/report.md`; chứng cứ đóng gap: `qa/example-css-closure.json`.

Token scan cuối vẫn có 50 findings, được kiểm và phân loại thủ công (26 khai báo token A/B, 18 observed fallback, 5 demo host, 1 parser false positive), không allowlist và không coi là zero-warning. Giữ trạng thái bài `in-review`, Product Light, không phát hành package/commit/push/deploy hoặc sửa Figma. Preview: `http://127.0.0.1:4321/components/button/`.

- Identity Figma Local đã xác minh `info@smartads.tech`. Inventory độc lập PASS: 34.846 nodes, 3.045 variant IDs/tổ hợp thuộc tính duy nhất, bbox khớp metadata. Bốn set: `button-main-system` (1.440), `button-state` (1.600), `Interaction` (2), `_focus-ring` (3). Các set chỉ nằm trong hai subtree được giao.
- Lượt đọc chi tiết đầu có lỗi điều phối hàng đợi: Source Handler xác nhận đã dispatch 1.490 MCP requests thực tế, 97 thành công và 1.393 báo quota; hàng đợi concurrency 8 thiếu pacing/error halt nên vẫn gửi sau lỗi đầu tiên. Đây không phải 1.393 biến thể đã được xác minh. Core đã báo người dùng và dừng hàng đợi cũ.
- Tài liệu hạn mức Figma đọc 27/11/2026: [Rate limits & access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) nêu Professional Full/Dev tối đa 200 read calls/ngày và 10/phút; server error không cho biết thời gian reset. Không suy lỗi quota là lỗi tài khoản, không đổi OAuth/tài khoản hoặc tự nâng gói.
- Một probe duy nhất trên node trước đó bị quota (`6243:105129`) sau giãn cách đã thành công: tổng coverage high-fidelity thành công được lưu riêng thành 98 node, không nhầm với đủ 3.045. Hai planning reads tiếp theo thành công, có summary 81 referenced variables, font và binding groups; chưa đủ chứng minh mọi anatomy/layout/code path.
- Helper đọc mới: mỗi batch được duyệt tối đa 8 read calls, chạy tuần tự, cách các lần dispatch tối thiểu 7.500ms, dừng ngay khi có error/quota, có quota latch; global exclusive lock và timestamp persisted ngăn overlap giữa các batch. Verifier đã static-review cơ chế này. Không dùng lại bulk per-variant queue.
- Đang tiếp tục compact export từng set để giữ đầy đủ giá trị/ngoại lệ và xác định đại diện high-fidelity còn thiếu. Không coi inventory hoặc summary là native source hoàn chỉnh.
- Checkpoint hạ tầng chưa bật route: build giữ 17 bài/12 route trống, 11 targeted regression liên quan PASS; Button vẫn empty, chưa có Button Markdown/manifest/assets/native source thiếu. Verifier đã smoke kiểm tình trạng này. Đây là checkpoint bảo toàn website, không phải Button UI PASS hoặc hoàn tất task.
