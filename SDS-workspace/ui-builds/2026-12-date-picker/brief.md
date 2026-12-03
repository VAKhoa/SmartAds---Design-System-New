# Date Picker — 03/12/2026

Người dùng yêu cầu tiếp tục build component Date Picker và thêm mục sidebar theo AGENTS.md, nguồn Figma `cRZ5kIi4kD6j9lh1dbh5mh`, node `14155:203356`, Dev Mode. Task triển khai đã được giao trực tiếp; không hỏi duyệt lại routine implementation.

- Nguồn Figma duy nhất: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=14155-203356&m=dev . Chỉ đọc bằng Figma Local/MCP sau whoami=`info@smartads.tech`; không điều khiển app/browser hoặc sửa Figma. Không dựng thông số giả nếu chưa xác minh.
- Source Handler sở hữu `source/`, cached Figma evidence/inventory, component Markdown và Knowledge/guides/rules số lượng cần đồng bộ; không sửa website source. Kết hợp kiểm component và token trong một lượt đọc có kiểm soát; không mass-call hoặc quét file Figma khác.
- Website Builder sở hữu website source/README/tests, reuse docs shell/component playground/catalog hiện có, native HTML/CSS/JS thật để preview/copy. Bổ sung sidebar Date Picker/route phù hợp, chỉ các state/size/variant có nguồn. Tài liệu nguồn giữ UI chuẩn; không hiện raw Figma IDs; px/rem song song; Light sản phẩm/Dark docs độc lập.
- QA độc lập sở hữu `qa/`: kiểm source coverage, route/sidebar, layout, responsive, keyboard/state/selection/calendar behavior trong phạm vi đã xác minh, code copy, không lộ Figma ID, build. Kiểm đúng component mới và shared behavior bị thay đổi; không lặp full website sweep.
- Core mirror phân công/kết quả vào Components Handler, Tokens Handler, FE Website Builder và UI QA chats hiện có; chat nhận chỉ lưu báo cáo, không chạy worker trùng. Tra cứu brief và đường dẫn từ repo, không hardcode thread IDs vào tài liệu.
- Không Git checkout/switch/reset/commit/push/deploy trong task này. Giữ nguyên junction/skill files và mọi công việc có sẵn. Git status đầu task sạch, branch main.
- Hoàn tất: Date Picker có trang/preview/source đúng Figma, build và targeted QA đạt, các .md liên quan đồng bộ và báo cáo đúng vai. Nếu identity/công cụ Figma thiếu, tiếp tục phần tra cứu/cấu trúc độc lập; nêu giới hạn cụ thể và không bịa design.

## Kết quả thực hiện

- Source xác minh `info@smartads.tech`; 35 variant có 22 context fidelity cao cùng screenshot, 29 SVG references/5 hash duy nhất, live used-variable definitions và token contract. Giữ nguyên Figma, không đọc lại trùng giữa các worker.
- FE thêm Date Picker sau Input, route `/components/date-picker/`, native HTML/CSS/JS và standalone `/date-picker/`; build đạt 21 bài/7 Components/33 trang static. Build không phụ thuộc thư mục task.
- Maker: 6/6 targeted tests đạt; sau sửa trạng thái tháng được chọn cho trợ năng, build và 2/2 kiểm tra liên quan đạt. Không gộp thành một lượt chạy mới toàn bộ.
- QA độc lập PASS: 60 checks qua 320/390/768/1440 Light/Dark; 2 Year-selection checks sau reload; source guard 8 checks/32 CSS token callsites không còn unresolved. Kiểm scroll nội bộ chạm được Apply, keyboard, source order, code/source parity và không lộ IDs. Chi tiết/giới hạn tại `qa/report.md`.
- Catalog tĩnh bảo toàn các mẫu ngày chưa khớp trong Figma; runtime là ví dụ triển khai được ghi rõ, không suy ra prototype/breakpoint/min-max/locale nghiệp vụ hoặc Dark sản phẩm chưa xác minh. Không tuyên bố chứng nhận WCAG.
- Review chính: `http://127.0.0.1:4321/components/date-picker/` trả HTTP 200 và khớp byte với output build cuối. QA preview độc lập 4397 được giữ chạy. Không kill tiến trình đang dùng cổng khác.
- Không checkout/switch/commit/push/deploy hoặc sửa Figma. Core ghi kết quả vào chat Components Handler, Tokens Handler, FE Website Builder và UI QA tương ứng.
