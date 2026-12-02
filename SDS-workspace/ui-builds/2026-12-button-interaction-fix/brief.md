# Button: interaction, khoảng trống và ví dụ

01/12/2026 · Người dùng yêu cầu sửa trực tiếp 4 browser comments trên `/components/button/`. Triển khai và kiểm định độc lập đã hoàn tất.

## Phạm vi được giao

- Hover/focus/press/click phải chuyển trạng thái trên cùng một button, không sinh thêm nút hoặc nội dung state đứng riêng. Áp dụng Playground, ví dụ, code copy và handoff native.
- Sửa nguyên nhân dư khoảng bên phải ở Lưu/Hủy và Do/Don't khi đổi label/ẩn icon; đối chiếu padding thực, chiều rộng text slot, gap và Auto Layout. Không đoán sửa padding gốc chỉ để che lỗi width.
- Do/Don't phải thể hiện rõ ngữ cảnh dùng đúng/sai với ví dụ ngắn dễ hiểu. Giữ layout hiện hành, SourceFileLinks và PageToc cột phải.
- Giữ nguyên dữ liệu Figma/asset/token/snapshot và matrix 3.045 mẫu nguồn. Dùng nguồn đã xác minh, không đọc lại Figma hoặc điều khiển máy khi chưa có thông tin thật sự thiếu.

## Phân công

- Website Builder sở hữu `website/` (native renderer, docs preview, examples/code, tests/README). Cần một native button và một nội dung tương tác thống nhất; không chỉ che bug bằng thêm bản button/state rời. Cấu trúc static source matrix có thể giữ chức năng kiểm chứng source.
- Components/Content Handler sở hữu Button Markdown, ví dụ/Do-Don't wording và handoff generator/outputs; phối hợp Builder về recipe contract, không viết trùng website. Đồng bộ Knowledge sau kết quả cuối.
- Rules/UI Verifier chỉ đọc implementation, ghi evidence vào `qa/` task này. Kiểm động thực với con trỏ hover, mouse down/up/leave, click, keyboard Enter/Space, focus/blur, disabled và icon-only; xác nhận số lượng button/nội dung không tăng khi chuyển state. Kiểm khoảng trái/phải/gap/bounds trước và sau label/icon override. Preview/copy/native handoff cùng hành vi; responsive Light/Dark docs.

## Điều kiện hoàn tất

Tái hiện được lỗi và ghi nguyên nhân; sửa nguồn renderer/recipe, build và tests đúng phạm vi đạt; verifier độc lập PASS với ảnh/traces ở viewport 748px của feedback và 320/390/1440px. Source matrix/dữ liệu vẫn đầy đủ; báo rõ kiểm thử cũ chưa phủ lỗi gì và regression mới đã thêm. Không commit/push/deploy hoặc sửa Figma. Dirty changes khác trong repo giữ nguyên.

## Kết quả cuối

- Nguyên nhân đã tái hiện: một DOM button chứa nhiều face cùng hiện khi pseudo-state chồng nhau; label override giữ bbox42px của chữ gốc. Không phải Figma sinh thêm button.
- Native interactive chuyển sang một cây nội dung, states thay style trên cùng button; focus decoration tách riêng. Source matrix tĩnh giữ dữ liệu gốc. Text override dùng Auto Width/HUG, giữ padding12+8 và đo hai mép chữ20/20.
- Do/Don't cùng ngữ cảnh chỉnh sửa biểu mẫu: “Lưu thay đổi” so với “OK”. Đính chính tên recipe Hủy là Ghost Border, không sửa ID/style nguồn.
- Build18docs/31routes PASS; maker9priorPASS+correctedcontrolPASS và equivalent-options regression PASS. Verifier bản66b2:8viewport/theme,2clipboard,7handoffgates/35state snapshots,40dependencies, geometry/preservation PASS. Checkpoint71snapshots bản2ab4 được giữ theo ngày/hash, không đánh tráo thành lượt chạy66b2.
- Sourcea489 giữ nguyên; module cuối66b20743b9fbe935e31f9470ead853d34120f3497f203999754aaa4acd98d229; overlay8e002. Preview chạy tại http://127.0.0.1:4321/components/button/.
- Token scan68 findings được kiểm và công khai:15A/B definitions,46observed literals (31E/10NOT_FOUND/5UNBOUND),6host,1parser false positive;0allowlist. Không gọi zero-warning. Báo cáo chính:qa/report.md; bản handoff mới ởout/native/.
