# Button native handoff

Source Figma:27/11/2026; icon/AutoLayout supplement:30/11/2026.

- `native/button.html` và `native/button.css` được sinh trực tiếp bằng canonical `website/src/lib/button-component.js`, cùng module với Preview/Copy; không sửa hai bản code độc lập.
- `native/button.css` bao gồm cả IDs từ toàn bộ source examples/Do/Don’t, gồm Secondary Gray 4919:8352 (Hủy), và các native state peers thực có. Khi copy HTML recipe phải giữ CSS bundle này cùng `/figma/button/` và `/fonts/public-sans/`; CSS riêng của Playground không đủ cho mọi recipe.
- `native/index.html` là trang minh họa riêng; `native/demo.css` chỉ phục vụ khung minh họa, không phải CSS component.
- Phục vụ **out** làm HTTP root để giữ `/figma/button/` và `/fonts/public-sans/`; mở `/native/`. Font600normal và OFL đi kèm. Không mở qua file://.
- `button-source.json` chứa đủ3.045 variants và per-group asset proof; mã HTML/CSS ví dụ không cần runtime React hoặc framework. `native/button-component.js` là bản nguyênbyte của generator canonical để tái tạo, không phải package sản phẩm đã phát hành.
- Đổi nhãn truy cập icon-only thành hành động thật trước tích hợp; tên minh họa không phải Figma default. Hành vi nghiệp vụ do ứng dụng đích gắn bằng native DOM events.
- Source gate đãPASS; native/runtime/UI review được ghi riêng trong task. Không ship các PNG thử nghiệm opaque trong source/rejected-assets.
