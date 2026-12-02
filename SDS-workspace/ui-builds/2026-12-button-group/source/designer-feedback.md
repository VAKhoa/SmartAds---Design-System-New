# Button Group — phản hồi cho Designer (không sửa Figma)

Nguồn: Figma `cRZ5kIi4kD6j9lh1dbh5mh`, subtree 11666:23704 và 6831:117605, đọc 01/12/2026 (info@smartads.tech). Mục 1–4 từ components-handler; 5–11 từ ui-qa-auditor vòng 1; 12 theo yêu cầu Agent Core (01/12/2026). Các mục dưới chỉ là ghi nhận để Designer xem xét; code bàn giao giữ đúng Figma hiện tại.

| # | Vấn đề | Node | Bằng chứng | Đề xuất cho Designer |
| --- | --- | --- | --- | --- |
| 1 | Hai variant trùng tên `Size=sm, Open=true, Type=Filter` | 6879:6113 (32px), 6879:6279 (28px) | `source/figma/metadata-6831-117605.xml`; cao 28px khớp xs | Đổi tên 6879:6279 thành `Size=xs, Open=true, Type=Filter` nếu đúng ý đồ. |
| 2 | `Icon Position=Default` ở lg (có chữ) mang nghĩa icon phải; md/sm/xs dùng `Icon right`; ô chỉ icon cũng dùng `Default` | 6532:145270 (lg) so với 6538:37654, 6827:100157, 6827:100519 | design context 01/12/2026 | Thống nhất một tên (`Icon right`) cho icon phải ở mọi size. |
| 3 | Action Single lg mang `Border=false` nhưng vẫn có viền 1px 4 cạnh | 12959:237167 (và Hover/Press/Focus/Disable cùng hàng) | design context: `border border-[border/gray-stronger]` | Sửa giá trị property thành `true`, hoặc bỏ viền nếu `false` là ý đồ. |
| 4 | Split primary đổi asset icon giữa các state: Enable dùng `icon-plus` (fill), Hover / Hover Icon right / Disable dùng `vuesax/linear/add` (stroke) | 6214:149266 so với 6214:149280, 6214:149287, 6214:149273 | `out/assets/plus-white-20.svg` khác `out/assets/add-white-20.svg` | Dùng một icon cho mọi state để tránh nhảy hình khi rê chuột. |
| 5 | `Size=lg, Open=true, Type=Filter` đặt khung cố định 120px, nhỏ hơn cụm nút bên trong (≈123px, `items-end`): metadata báo 120 gây hiểu nhầm, cụm nút tràn khung | 6879:5361 | `qa/ui-qa-round1.md` §4 | Để khung hug nội dung (hoặc ≥ 123px). |
| 6 | Filter đổi asset chevron giữa state: Open=false `icon-chevron` 20px hai màu (#9EA1A5/#828282), Open=true icon 10×6 một màu lật dọc | 6879:4948 so với 6879:5361 | `qa/ui-qa-round1.md` §4 | Dùng một asset, chỉ lật khi mở (giống mục 4). |
| 7 | Mô tả `_split-button-group` ghi "Tại sao không dùng cho Filter?" nhưng set vẫn có `Type=Filter` (8 variant) | 6864:20051 | mô tả component trong design context | Bỏ Type=Filter hoặc sửa mô tả. |
| 8 | Hình học vòng focus không đồng nhất: ô Group `inset -2/-3/-2/-2`, Action Single `inset -3` đều | 11122:1232 so với 12959:237175, 14926:567962 | `qa/ui-qa-round1.md` §4 | Chọn một quy tắc focus ring cho cả set. |
| 9 | Press: chỉ Action Single đổi viền sang `border/primary`; ô Group Press giữ divider xám | 13707:212234, 14926:567957 so với 13707:215100 | `qa/ui-qa-round1.md` §4 | Xác nhận ý đồ; nếu đúng, ghi vào mô tả component. |
| 10 | Split primary Hover Icon right bind token Primitives `color/opacity/black/10` trực tiếp cho stateLayer (sai tầng) | 6214:149287 | design context lượt 2 | Đưa về token Alias/component. |
| 11 | Nút xóa Hover hiện sẵn tooltip "Xóa toàn bộ dữ liệu sản phẩm" dù `Tooltip=false` | 9001:26818 | design context lượt 1 | Ẩn tooltip ở variant Tooltip=false. |
| 12 | Button Group mượn token của component Button, trái quy tắc 1 của `ds-conventions` ("Component: riêng một component, không mượn của component khác"): `component/button/border/focus/focus` (vòng focus), `component/button/surface/primary-accent/default` (nền split primary), `component/button/split button/opacity-line` và `component/button/split button/surface-hover` (split primary) | 6507:177815, 6214:149266, 6214:149280, 6214:149294 | `source/token-map.json` | Tạo token `component/button group/*` riêng (alias về semantic) hoặc dùng semantic token trực tiếp; đổi tên qua tokens-handler, không sửa trong task này. |

Ghi chú thêm (không thuộc 4 mục được giao, chỉ để tham khảo):
- Tên set `_primitives-single-button-delete ` có dấu cách cuối; property `backgroud` sai chính tả; `State=press` viết thường.
- Nút xóa dùng màu literal không bind token: Hover nền `rgba(255,0,0,0.06)`; Press nền `rgba(255,0,0,0.08)`, viền `rgba(255,0,0,0.32)`; split primary Disable dùng `opacity 0.3` literal.
