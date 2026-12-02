---
title: Glossary
description: Tra thuật ngữ thiết kế, token và bàn giao trong SDS.
section: Introduction
updated: 27/11/2026
status: draft
sources:
  - label: Design Tokens Community Group — Format 2025.10
    url: https://www.designtokens.org/tr/2025.10/format/
  - label: Figma — Variables, collections and modes
    url: https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes
  - label: Nielsen Norman Group — UX Deliverables Glossary
    url: https://www.nngroup.com/articles/ux-deliverables-glossary/
  - label: W3C WAI — Introduction to Web Accessibility
    url: https://www.w3.org/WAI/fundamentals/accessibility-intro/
---

## Cách tra cứu

Dùng tìm kiếm tài liệu hoặc `Ctrl + F` để tìm nhanh một thuật ngữ. Ví dụ trong trang chỉ để minh họa, không xác nhận tính năng, token, component hay API nào của SmartAds đã được triển khai.

## Product Design và nghiên cứu

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| Product Design | Thiết kế cách sản phẩm giải quyết nhu cầu người dùng trong giới hạn kinh doanh và kỹ thuật thực tế. | Gồm làm rõ vấn đề, tạo và kiểm tra giải pháp. |
| UX — User Experience | Trải nghiệm tổng thể khi một người tiếp xúc và dùng sản phẩm. | Người dùng có hiểu cách tạo chiến dịch và tự xử lý lỗi không? |
| UI — User Interface | Phần giao diện và điều khiển người dùng nhìn thấy, thao tác được. | Nút, ô nhập, bảng dữ liệu và phản hồi khi thao tác. |
| Discovery | Tìm hiểu nhu cầu, vấn đề và giới hạn trước khi chọn giải pháp. | Quan sát cách người dùng chuẩn bị nội dung quảng cáo. |
| Define / Problem statement | Tổng hợp bằng chứng thành một vấn đề cụ thể cần giải quyết. | “Người mới không biết trường nào bắt buộc” rõ hơn “Form chưa tốt”. |
| Ideation | Tạo và so sánh nhiều hướng giải quyết cho một vấn đề. | Thử nhóm trường theo bước hoặc theo mục tiêu công việc. |
| User research | Thu thập bằng chứng về nhu cầu, hành vi và bối cảnh người dùng. | Chọn phỏng vấn, quan sát hoặc dữ liệu sử dụng theo câu hỏi cần trả lời. |
| User interview | Phỏng vấn để hiểu kinh nghiệm, động lực và khó khăn của người dùng. | Hỏi lần gần nhất họ tạo chiến dịch, thay vì hỏi họ thích màu nào. |
| Persona | Mô tả nhóm người dùng có nhu cầu và đặc điểm chung, dựa trên nghiên cứu. | Nhân vật tự nghĩ ra chưa phải kết quả nghiên cứu. |
| JTBD — Jobs to be Done | Điều người dùng muốn đạt được trong một hoàn cảnh cụ thể. | “Tôi cần biết chiến dịch nào nên điều chỉnh ngân sách”. |
| User journey | Diễn tiến trải nghiệm qua nhiều bước và điểm tiếp xúc. | Từ chuẩn bị nội dung đến theo dõi kết quả. |
| Pain point | Trở ngại cụ thể khiến người dùng khó đạt mục tiêu. | Không hiểu vì sao không thể tiếp tục sau khi nhập liệu. |
| Usability testing | Quan sát người tham gia làm nhiệm vụ để tìm chỗ khó dùng. | Cho họ tìm và sửa lỗi nhập liệu, ghi lại chỗ bị vướng. |

## Cấu trúc và đầu ra thiết kế

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| IA — Information Architecture | Cách phân nhóm, đặt tên và tổ chức thông tin để người dùng tìm được thứ cần. | Nhóm Colors, Typography và Spacing dưới Foundation. |
| User flow | Chuỗi màn hình, hành động và nhánh quyết định để hoàn thành một nhiệm vụ. | Nhập dữ liệu, kiểm tra lỗi, xem lại rồi xác nhận. |
| Wireframe | Bố cục sơ bộ, tập trung vào nội dung, thứ tự và chức năng. | Xếp khối tiêu đề, bộ lọc và bảng trước khi chốt chi tiết thị giác. |
| Mockup | Bản thể hiện hình thức giao diện: màu, chữ, bố cục. | Ảnh màn hình chưa nhất thiết có tương tác. |
| Prototype | Mô hình giải pháp để thử luồng hoặc hành vi. | Bấm nút để thử bước tiếp theo trước khi code hoàn chỉnh. |
| Fidelity | Mức chi tiết và độ gần sản phẩm thật của bản thiết kế hoặc prototype. | Hình ảnh chi tiết vẫn có thể chưa mô phỏng đủ hành vi. |
| Interaction design | Thiết kế cách giao diện phản hồi hành động và dẫn người dùng qua nhiệm vụ. | Mở rộng nội dung, báo nhập sai, quản lý focus. |
| Visual hierarchy | Mức nhấn thị giác giúp người đọc biết nên xem gì trước. | Tên token và giá trị nổi hơn ID kỹ thuật. |
| UX writing / Microcopy | Nội dung ngắn giúp người dùng hiểu và hành động đúng. | Nhãn nút, hướng dẫn nhập, thông báo lỗi. |
| Handoff / Spec | Bàn giao thiết kế kèm thông số, hành vi, trạng thái và nguồn. | Có quy tắc responsive và lỗi nhập, không chỉ ảnh UI. |
| Acceptance criteria | Điều kiện cụ thể để đánh giá kết quả đã đáp ứng yêu cầu chưa. | “Mở được phần chi tiết bằng bàn phím và nhìn thấy focus”. |
| Design QA / QC | Đối chiếu giao diện đã triển khai với thiết kế và quy tắc. | So màu, font, gap và trạng thái có nguồn; ghi rõ sai lệch. |

## Design System và component

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| SDS — SmartAds Design System | Design system của SmartAds: dữ liệu thiết kế và hướng dẫn dùng chung. | Xem [Design System?](/introduction/design-system/). |
| Foundation | Các nền tảng giúp giao diện có ngôn ngữ nhất quán. | [Colors](/foundation/colors/), [Typography](/foundation/typography/), [Spacing](/foundation/spacing/), [Layout](/foundation/layout/). |
| Component | Thành phần tái sử dụng có mục đích, cấu trúc và hành vi xác định. | Một nút dùng lại ở nhiều màn. |
| Component library | Tập component được tổ chức để dùng lại. | Có thư viện thiết kế trong Figma không đồng nghĩa đã có thư viện code. |
| Pattern | Cách kết hợp thành phần để giải quyết một tình huống lặp lại. | Cách tổ chức bộ lọc cùng bảng dữ liệu. |
| Anatomy | Các bộ phận tạo nên một component. | Nhãn, icon và vùng bấm của nút. |
| Variant | Biến thể theo một thuộc tính thiết kế. | Kích thước hoặc mức nhấn; khác với trạng thái tương tác. |
| State | Tình trạng hiện tại của thành phần hoặc màn hình. | Default, hover, focus, active, disabled, loading, empty, error. |
| Asset | Tệp đồ họa hoặc tài nguyên dùng trong giao diện. | SVG/PNG ở [Logo](/foundation/logo/), SVG ở [Icons](/foundation/icons/). |

## Token và dữ liệu Figma

Ví dụ trong bảng lấy từ repo và snapshot có ngày, không phải lần đọc Figma live mới.

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| Design token | Giá trị thiết kế có tên để tham chiếu và dùng lại. | Nhiều nơi cùng trỏ đến một tên màu thay vì lặp mã màu. |
| Primitive / Base token | Giá trị nền tảng, chưa nói rõ mục đích sử dụng. | `color/primary/500` là tên gốc trong Figma. |
| Semantic token | Token diễn đạt vai trò sử dụng thay vì mô tả giá trị. | `surface/primary` là vai trò bề mặt; xem [Colors](/foundation/colors/). |
| Component token | Token cho thuộc tính của một component cụ thể. | `component/table/cell/gap/content` là gap nội dung của Table Cell. |
| Alias / Reference | Token hoặc variable trỏ đến một đối tượng khác. | Đổi đối tượng được trỏ tới có thể làm giá trị cuối thay đổi. |
| Resolved value | Giá trị cuối sau khi lần theo alias trong mode đang xét. | Muốn biết màu thật, xem cả chuỗi alias và mode. |
| Variable | Đối tượng lưu giá trị trong Figma, áp được vào thuộc tính thiết kế. | Có variable chưa đồng nghĩa có token sản phẩm đã phát hành. |
| Collection | Nhóm variables dùng chung một tập mode. | `Text` và `Spacing` có trong snapshot SDS. |
| Mode | Một bộ giá trị của collection cho một ngữ cảnh. | Có thể là theme hoặc kích thước, không chỉ Light/Dark. |
| Theme | Cách phối các vai trò thiết kế cho một ngữ cảnh hiển thị. | Website docs có light/dark; token sản phẩm SDS hiện chỉ có Light (D9). |
| Binding | Liên kết thuộc tính thiết kế với variable. | Padding gắn variable thay vì nhập số rời. |
| Style / Text style | Tập thuộc tính được đặt tên để áp dụng lại. | Text style gom font family, size, weight và line-height. |
| Variable ID / Style ID | Mã định danh để đối chiếu đúng đối tượng nguồn. | Dùng khi audit hoặc debug, mở ở “Chi tiết nguồn”. Không dùng ID làm giá trị CSS. |

## Naming và ánh xạ sang code

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| Naming convention | Quy tắc đặt tên để dễ đọc, dễ phân nhóm và dùng nhất quán. | Giữ tên Figma gốc khi tra cứu; đổi tên cần mapping và phê duyệt. |
| Namespace | Phạm vi tên giúp phân biệt nhóm và giảm trùng lặp. | `typography/` cho biết nhóm chữ. |
| Token path / Slash naming | Tên phân cấp bằng dấu `/`, từ nhóm rộng đến phần cụ thể. | `color/primary/500`: loại dữ liệu, nhóm màu, bậc. |
| Prefix / Suffix | Phần đứng đầu / cuối tên để bổ sung ý nghĩa. | `sa` là prefix CSS đã duyệt; `500` là phần cuối của `color/primary/500`. |
| kebab-case | Nối từ bằng dấu gạch ngang, thường viết chữ thường. | `color-primary-500`; tên SDS chuyển đổi theo script chuẩn. |
| CSS custom property / CSS variable | Biến CSS có tên bắt đầu bằng `--`, đọc bằng `var(...)`. | `--sa-color-primary-500`; dùng `var(--sa-color-primary-500)`. |
| CSS class | Tên selector để áp CSS cho phần tử; khác với biến `--sa-*`. | `.example-card` là ví dụ minh họa. |
| Mapping | Quy tắc nối tên giữa hai hệ thống. | `color/primary/500` → `--sa-color-primary-500` theo `scripts/css-name.mjs`. |
| T-shirt scale | Thang tên theo cỡ: xs, sm, md, lg… | D11 giữ cách đặt tên này cho spacing Figma; tên không tự chứng minh giá trị. |
| Value-based naming | Tên chứa giá trị để tra thang đo trực tiếp. | D4 chọn tên cỡ chữ theo số px nhưng chưa áp dụng vào Figma; chưa đổi `fs-*`. |

## Layout, chữ và accessibility

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| Layout / Grid | Bố cục và hệ hàng/cột để căn chỉnh nội dung. | Một grid style trong Figma không chứng minh mọi màn đều dùng chung cấu trúc. |
| Auto Layout | Cơ chế Figma sắp phần tử theo hướng, kích thước và khoảng cách. | Không đồng nghĩa code đã dùng đúng flex hoặc grid. |
| Spacing | Khoảng cách giữa hoặc bên trong các thành phần. | Cần nói rõ là padding, margin hay gap. |
| Padding | Khoảng trống bên trong biên phần tử. | Từ viền card đến nội dung. |
| Margin | Khoảng trống bên ngoài biên phần tử. | Khoảng cách với khối bên cạnh. |
| Gap / Gutter | Gap là khoảng giữa các phần tử trong bố cục; gutter thường là khoảng giữa cột/hàng. | Tránh cộng thêm margin làm khoảng cách bị nhân đôi. |
| Viewport / Breakpoint | Viewport là vùng trình duyệt hiển thị; breakpoint là ngưỡng bố cục đổi quy tắc. | Một frame có độ rộng cụ thể chưa đủ để xác nhận breakpoint sản phẩm. |
| Responsive | Cách giao diện thích ứng với không gian hiển thị. | Cột xuống hàng thay vì thu nhỏ nguyên trang. |
| Typography | Cách tổ chức chữ: font, size, weight, chiều cao dòng và khoảng cách ký tự. | Xem specimen ở [Typography](/foundation/typography/). |
| Line-height / Letter-spacing | Chiều cao dòng / khoảng cách thêm giữa các ký tự. | Quy tắc chữ của docs và text style sản phẩm có phạm vi riêng. |
| Accessibility / a11y | Khả năng để mọi người, kể cả người khuyết tật, nhận biết, hiểu và sử dụng sản phẩm. | Hỗ trợ bàn phím và công nghệ trợ giúp. Không tuyên bố đạt WCAG khi chưa audit. |
| Contrast / Focus | Contrast là độ tương phản; focus là vị trí đang nhận thao tác bàn phím. | Chữ và dấu focus phải nhìn thấy trên nền thật; hover không thay thế focus. |

## Bàn giao và quản trị SDS

| Thuật ngữ | Hiểu đơn giản | Ví dụ / lưu ý |
| --- | --- | --- |
| Source of truth | Nguồn ưu tiên khi thông tin mâu thuẫn. | Figma là nguồn gốc; repo giữ snapshot có ngày và quy tắc đã chốt. |
| Snapshot | Bản chụp dữ liệu tại một thời điểm. | Không tự cập nhật khi Figma đổi; luôn xem ngày và phạm vi. |
| Draft / Beta | Draft là bản nháp; beta là trạng thái còn cần đánh giá khi sử dụng. | Beta không phải chứng nhận chất lượng chung. Ý nghĩa bản nháp: xem [FAQ](/introduction/faq/). |
| Deprecated | Nội dung cũ đang được loại dần hoặc chờ thay thế. | Không dùng cho triển khai mới; xem hướng dẫn chuyển đổi. |
| Review / Approval | Review là kiểm tra; approval là quyết định chấp thuận. | Kết quả PASS không tự biến đề xuất token thành tên đã duyệt. |
| AI agent / Skill | Agent thực hiện công việc; skill là hướng dẫn dùng lại cho một loại việc. | Xem vai trò ở [AI Agents](/introduction/ai-agents/). |
| Quy tắc dự án / Quy tắc UI website | Quy tắc chung của SDS / quy tắc trình bày riêng của website docs. | `SDS-rules.md` và `website-ui-rules.md`; kích thước của docs không áp cho sản phẩm. |

## Tham khảo thêm

- Nielsen Norman Group: [UX Disciplines](https://www.nngroup.com/articles/ux-disciplines-glossary/), [UX Deliverables](https://www.nngroup.com/articles/ux-deliverables-glossary/) và [mức chi tiết của prototype](https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/).
- Token và reference: [DTCG Format](https://www.designtokens.org/tr/2025.10/format/).
- Figma: [variable, collection và mode](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes), [khác nhau giữa style và variable](https://help.figma.com/hc/en-us/articles/15871097384471-The-difference-between-variables-and-styles).
- Accessibility: [W3C WAI](https://www.w3.org/WAI/fundamentals/accessibility-intro/).
