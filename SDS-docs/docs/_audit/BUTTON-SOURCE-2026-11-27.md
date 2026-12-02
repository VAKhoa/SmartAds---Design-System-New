# Button — nguồn 27/11, bổ sung và kiểm source 30/11/2026

## Hiện trạng 30/11/2026 — Source gate PASS

**Final source**: `SDS-workspace/ui-builds/2026-11-button-component/out/button-source.json`, SHA-256 `a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580`. Bài canonical `SDS-docs/content/pages/components/button.md` ở trạng thái in-review; website có 18 bài/11 route trống. Native/runtime/UI được kiểm riêng, không coi Source PASS là UI PASS hoặc thư viện sản phẩm đã phát hành.

| Phần nguồn đã kiểm độc lập | Kết quả |
| --- | --- |
| Variant inventory | 3.045 ID/tuple thực: main1.440, state1.600, Interaction2, focus3; không sinh tích Descartes. |
| Full node-values | 34.824 node của variant forests, đúng membership/parent/dictionary/dimensions/checksum; scene decorators ngoài component không đưa vào code. |
| Light bindings | 81 direct IDs, 122 alias-closure records; tất cả resolved. Gate A8/B49 được tiêu thụ canonical CSS; E21/remote NOT_FOUND3 chỉ trace + giá trị node. |
| AutoLayout supplement | 5.935 node có ba cờ `strokesIncludedInLayout`, `itemReverseZIndex`, `counterAxisAlignContent`; không gán default phỏng đoán. |
| Glyph assets | 3.800 slots, bốn master identities, 38 SVG nguyên bytes/intrinsic/viewBox; 38/38 per-group browser + drawing-boundary certificates. |
| Font và Boolean boundary | Public Sans600normal/OFL đúng hash; 2.430 root references, không có descendant reference bị ẩn bởi asset stop. |

Nguồn full geometry/variables là **27/11/2026**; icon contexts và ba AutoLayout flags bổ sung **30/11/2026**. `whoami` trước lượt đọc30/11 vẫn `info@smartads.tech`; không OAuth/đổi tài khoản/plan, không điều khiển desktop/Chrome, không ghi Figma hoặc đọc thư viện/file khác. Master identity chỉ là pointer metadata của instance được giao; một số context trả code master tối ưu hóa, provenance vẫn giữ riêng `sourceImageNodeId` và `renderTargetNodeId`.

**Tương đương ảnh có proof:** mask chỉ đổi RGB của glyph đơn sắc đã chứng minh cùng identity/path/geometry/overrides/intrinsic/alpha; SVG không bị sửa path, ghép lại hoặc thay icon. Per-group certificate kiểm 185 trường hợp RGB đóng góp. Riêng wrapper `12929:15964` giữ stroke/visibility native, asset chỉ thay GROUP `I12929:15964;1:8226`; không vẽ stroke hai lần. Reference visible của icon nằm trên wrapper, đúng phạm vi toggle, không ảnh hưởng nền Button.

**Đính chính phân loại hai glyph:** fill xanh dương trên `I12932:598077;1:8229` và `I12936:38091;1:8229` thuộc VECTOR height0 nên không tạo diện tích pixel; stroke xanh lá1,5px vẫn vẽ. Đếm mọi paint visible thành multicolor là lỗi của lượt plan đầu, đã sửa chỉ ở contributing-paint proof; raw fill/blue binding được giữ đầy đủ. SVG xanh lá gốc là đúng; PNG xuất thử opaque bị loại và chuyển vào `source/rejected-assets/`, không nằm trong `out/`/manifest bàn giao.

**Evidence độc lập:** `qa/final-source-check.json`, `node-export-check.json`, `variables-check.json`, `layout-supplement-check.json`, `asset-plan-check.json`, `asset-browser-certificates.json` (complete38/38), `asset-boundary-certificates.json`. Website/native handoff dùng cùng pure JavaScript renderer canonical của Builder tại `website/src/lib/button-component.js`; normal build không đọc task folder.

**Giới hạn giữ:** Product Light; chưa xác minh breakpoint sản phẩm, workflow/href/default API/package. Không sửa global token snapshot/rename-map/audit toàn file. Header/source và sáu khối theo rule hiện tại; giữ PageToc cột phải “On this page” đã duyệt27/11, không TOC body/mobile. Các số high-fidelity98 và quota lỗi dưới đây là lịch sử transport/context coverage, không phải giới hạn của full node-value source gate đã PASS; bulk queue cũ vĩnh viễn không replay.

## Native/UI acceptance PASS 01/12/2026

**Formal acceptance PASS01/12:** Builder báo sáu focused Copy CSS tests PASS; sau sửa containment CodeViewer, build18 bài/31 static routes PASS và hai focused tests PASS (17,014 giây). Verifier ký `qa/example-css-closure.json` **10/10 targeted checks PASS**: hai example clipboard HTML/CSS đúng canonical/preview, handoff class coverage đủ; HTML tabs tại320/1440px light/dark không tràn document. Lưu/Hủy và icon-only chạy standalone bằng cả copied CSS/handoff CSS, computed appearance tương đương; font/assets tải thật, Enter/Space PASS. Gap implicit grid docWidth22.253px đã đóng. Source/native module hashes không đổi; không cần rerun full3.045 scenes chỉ vì sửa docs containment. Báo cáo độc lập cuối `qa/report.md`. Latest token50 được manual review chấp nhận có công khai như mục dưới.

**Dependency gap đã đóng:** HTML recipe Secondary Gray `4919:8352` (Hủy) cần CSS ngoài lazy Playground/5-ID bundle cũ. Builder bổ sung Copy CSS từ cùng recipe; handoff generator mở rộng bằng canonical renders của mọi example/Do/Don't item thực (giữ options), không viết CSS mới bằng tay. Bundle49.541 bytes, HTML5 mẫu14.822 bytes giữ nguyên; source/module SHA không đổi. Report ghi `recipeVariantIds`, `cssCoverageVariantIds` và `recipeDependenciesIncluded`, README chỉ rõ CSS bundle/asset/font paths. Các checkpoint PASS dưới đây giữ đúng phạm vi đã kiểm; closure cuối được xác nhận riêng như trên.

Native handoff sinh bằng canonical module `b0b58df97b6b2e445cfdfe36aea6ea9dd588319bbbca480a813bec178f55156d`, cùng renderer Preview/copy. Verifier độc lập kiểm toàn bộ3.045 static scenes,0 mismatch theo ngưỡng kiểm;3.800 asset callsites khớp mapping và color bindings,38 SVG đúng bytes. Native font600 được tải thật. Số0 mismatch không phải khẳng định sai số hình học tuyệt đối bằng0: báo cáo giữ các delta subpixel và tiêu chí kiểm. Evidence task `qa/native-all-computed.json`, `native-asset-callsites.json`, `native-static-check-after-font-fix.json`.

Builder báo build18 bài/31 static routes PASS. Agent Core chuyển verdict cuối của Verifier: **source/native/UI acceptance PASS**, gồm10 viewport/theme cases,9 interaction checks và PageToc scrollspy/rail. Maker UI ban đầu31/32;1 test dùng giả định không đúng được sửa rồi targeted PASS, không có thay đổi production; không ghi thành một lần rerun32/32.67 native cases partial lịch sử giữ đúng module cũ;22 risk cases là kết quả Builder/Core báo. Xem các báo cáo trong `qa/`, gồm `docs-interactions.json` và final verifier report, để phân biệt phạm vi/attribution.

Bài vẫn in-review,0 package sản phẩm phát hành. Chỉ Product Light; không suy responsive docs thành breakpoint/workflow/API sản phẩm được duyệt. Không commit/push/deploy hoặc sửa Figma. Token scanner còn findings được giải thích dưới đây, không được gọi zero/PASS sạch.

## Token scan sau bổ sung recipe dependencies 30/11/2026

Current bundle CSS SHA `c26ddd36e0176e30a777a39e0348949a1938509abf642a84d405a191a2638af9`, giữ HTML SHA `88ec3fb69fd471d3ca71eabf3c3210e32c2296fadff514090fe9182478e0f651`. Rescan cùng lệnh trả exit1: **50 findings/5 files,0 allowlist** =44 product CSS `HARDCODED` occurrences +5 demo host `HARDCODED` +1 compiler-template parser false positive. Bundle là union CSS nguyên bản từ canonical renders từng recipe/options, nên có thêm dependency definitions/fallback occurrences; không thêm literal viết tay. Raw task `source/token-scan-after-recipes.json`; Verifier đã phân loại current bundle ở `qa/token-scan-review.json`/`.md`: **ACCEPTED_WITH_DISCLOSED_FINDINGS**,26 A/B definitions +18 observed node values +5 host +1 parser false positive. Không đổi exit1 thành scan sạch. Kết quả32 bên dưới là lịch sử bundle trước mở rộng.

## Lịch sử token scan handoff trước recipe closure 30/11/2026

Lệnh `node SDS-workspace/_tools/check-tokens.mjs SDS-workspace/ui-builds/2026-11-button-component --json` đối chiếu snapshot02/11, trả exit1 với **32 findings/5 files, 0 allowlist**. Kết quả nguyên bản ở task `source/token-scan-after-host.json`; đây không phải token scan sạch:

- 26 `HARDCODED` trong `native/button.css`: bootstrap Light definitions của dependency A/B và observed fallback E/NOT_FOUND. Native tiêu thụ CSS variable đúng binding và giữ literal đã kiểm khi không được phép promote token; không đổi tên/gate theo gợi ý trùng giá trị của scanner.
- 5 `HARDCODED` trong `native/demo.css`: màu/cỡ chữ khung minh họa riêng. Border khung đổi từ `#ddd` sang `#EAECF0` theo role docs hiện có (`border/gray-muted` → `color/neutral/300`), có ủy quyền Agent Core; sửa cả generator. Không đổi product CSS, renderer hoặc production.
- 1 `NOT-IN-TOKEN` trong bản nguyên byte `native/button-component.js` dòng6: scanner đọc template JavaScript `rgba(${number(value.r * 255)...` thành `#NaNNaNff`; đây là parser false positive, không phải màu được render. Giữ finding nguyên bản, không whitelist hoặc sửa checker để ép zero.

Hash demo host mới được ghi trong `out/native-handoff-check.json.demoHost`; canonical renderer vẫn `b0b58df97b6b2e445cfdfe36aea6ea9dd588319bbbca480a813bec178f55156d`, source vẫn `a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580`. Native runtime và UI được ghi riêng theo báo cáo Builder/Verifier.

## Lịch sử checkpoint 27/11/2026

Nội dung dưới giữ diễn biến tại thời điểm ghi; không dùng trạng thái partial/blocked hoặc số17/12 lịch sử làm hiện trạng30/11.

# Button — checkpoint nguồn 27/11/2026

Trạng thái: **in-progress-partial**. Kiểm kê đầy đủ; đọc lại có giãn cách đã thành công sau checkpoint quota; đang xuất node-values compact. Chưa có native handoff hoặc bài Button trên website.

## Phạm vi và danh tính

- Nguồn duy nhất: file `cRZ5kIi4kD6j9lh1dbh5mh`, hai subtree `11662:25211` và `11662:25957` do người dùng giao; không đọc trang/file khác.
- Figma Local `whoami` xác minh `info@smartads.tech`, handle SmartAds, trước khi đọc; lần chẩn đoán sau lỗi quota vẫn cùng email. Evidence: `source/identity.json` và `source/identity-after-limit.json` trong [task Button](../../../SDS-workspace/ui-builds/2026-11-button-component/).
- Catalog tool của chat bị thiếu `whoami`/metadata/use_figma; official Codex CLI `app-server generate-json-schema --experimental` và JSON-RPC `mcpServerStatus/list`, `mcpServer/tool/call` khôi phục công cụ đã kết nối qua ephemeral thread, sandbox read-only. Không đọc credential, đổi OAuth, đổi tài khoản hoặc điều khiển desktop/Chrome.
- Figma session: `c49f8454-5b2a-4e38-8509-6b014e5eabe6`. Không sửa canvas, variable, style, component hoặc cài đặt Figma. D9 vẫn chỉ Product Light.

## Kiểm kê đã xác minh

| Component set | Node | Variants thực có | High-fidelity đã có | Còn thiếu high-fidelity |
| --- | --- | ---: | ---: | ---: |
| button-main-system | `4772:61267` | 1.440 | 92 | 1.348 |
| Interaction | `11120:388564` | 2 | 2 | 0 |
| _focus-ring | `11074:26283` | 3 | 3 | 0 |
| button-state | `5680:61221` | 1.600 | 1 | 1.599 |
| **Tổng** | — | **3.045** | **98** | **2.947** |

API đọc đếm **34.846 node**, bốn component set và không có component đơn ngoài set. Metadata chứa đủ **3.045 ID duy nhất**, tên, tuple thuộc tính và width/height; không sinh tích Descartes. Rules Verifier độc lập kiểm Gate 1A **PASS**: `qa/inventory-check.json`/`qa/check-inventory.mjs`; mọi ID/kích thước và count khớp metadata.

Definitions/defaultValue nguyên bản lưu trong `source/inventory.json`. Giữ exact tên, gồm `Errror`, `Retangle`, `fair left`, `fair right`, `center left`, `center right`; Size của `button-state` chỉ khai báo `lg`, `md`, `xs`. Không tự thêm `sm` hoặc chuẩn hóa tên. Hai Boolean của main-system là `<- Icon left#4876:0` và `Icon right ->#4876:6`; state có `<- Icon left#12934:3678` và `Icon right ->#12934:2452`. Planning đọc toàn bộ node trả số tham chiếu Boolean: main **430 layer** (Leading180/Trailing180/arrow-left35/arrow-right35), state **2.000 layer** (200/200/1.000/600); hai helper không có refs. Đây là summary/count/sample, chưa phải đầy đủ membership từng layer; không áp dụng Boolean toàn bộ variants theo tên icon.

Hai planning calls có giãn cách **PASS**: `source/planning/binding-summary.json` trả 81 variable được tham chiếu (Light/default values, chưa resolve toàn alias chain), font Public Sans SemiBold/600; `equivalence-summary.json` quét mọi descendant (main16.488/state18.320/helper13+3), cho 1.313/1.395 whole-tree signatures theo các giá trị được chọn. Bản tóm tắt không đủ xác nhận equivalence: chưa gồm vector paths, chưa expanded mixed text segments hoặc trả toàn cây. `byType` chỉ phân nhóm theo đại diện, không thay count thực; trường `nodeCount` trong representatives đếm các type field serialized nên **không dùng làm số node**. Compact export tiếp theo giữ node-value dictionary/membership đầy đủ, text segments và ngoại lệ để làm dữ liệu cho prototype code high-fidelity đã có; anatomy/layout/code path chưa được context xác nhận vẫn phải lấy đại diện hoặc ghi chưa xác minh.

## Chất lượng evidence và giới hạn

- Hai root `get_design_context` trả sparse metadata; không được dùng để triển khai. Đã lấy screenshot riêng cho cả hai root, lưu JSON nguyên bản và PNG trong `source/`, và kiểm tra trực quan; screenshot chỉ là mục tiêu đối chiếu.
- `source/design/` có 1.490 payload node: **97 high-fidelity thành công**, **1.393 lỗi quota**, không có child sparse trong phần đã lưu. **1.555 variant chưa có payload**. `source/checkpoint.json` ghi từng ID/status/path/hash; đây là manifest checkpoint, không phải dữ liệu native có thể import vào website.
- Ngoài 1.393 lỗi quota child context, `source/details-raw.json` ghi một lỗi quota khi đọc property references/variable bindings. Tổng lỗi quota có artifact là **1.394**. Lỗi trả về kích thước ở lần kiểm kê đầu là lỗi riêng, không phải quota; script đã thu nhỏ response và lần sau thành công.
- Chưa tải SVG/assets bằng `download_assets`; URL SVG tạm chỉ ở raw evidence, chưa được dùng trong runtime/source bàn giao. Chưa hoàn tất token bindings, font/style và geometry layer toàn bộ variants. Không xác nhận nguồn thiếu bindings/font/assets chỉ vì công cụ bị giới hạn.
- Chưa tạo `out/button-source.json`, HTML/CSS/JS handoff, `content/pages/components/button.md` hoặc dataset/asset sản phẩm trong website. Không coi hai helper set đã có đủ context là component đã triển khai/kiểm UI. Phạm vi website hiện tại vẫn **17 bài/12 route trống**.

## Blocker thật và xử lý

Figma Local `get_design_context` và `use_figma` trả `isError: true`:

> You've reached the Figma MCP tool call limit for your Full seat on the Professional plan. Upgrade your seat or plan for more tool calls.

Thông điệp tiếp tục dẫn `whoami` và tài liệu rate limits; raw đầy đủ ở `source/details-raw.json` cùng các payload lỗi. `whoami` chẩn đoán sau lỗi thành công, vẫn `info@smartads.tech` (Full seat; plan Pro và Student). Đây là **quota tool**, không phải bằng chứng lỗi OAuth/quyền file. Thời gian reset quota **[UNVERIFIED]**; không đổi tài khoản/OAuth/plan hoặc thử nguồn khác.

Read queue ban đầu chứa 3.045 ID, bỏ qua bảy sample thành công, dùng concurrency 8 nhưng **không có pacing hoặc cổng halt trên lỗi quota**. Đây là lỗi thực thi của Source Handler: 1.393 lỗi là **MCP requests thực đã dispatch và nhận lỗi**, không phải local stubs/skipped rows. Queue tiếp tục gặp phản hồi lỗi nhanh trong lúc tool đang chạy; sau khi phát hiện ở output đã ngắt tiến trình. Không chạy tiếp queue đó.

Helper đã sửa: tối đa tám calls trong một batch được review, **concurrency 1**, khoảng cách bắt đầu ít nhất **7.500ms** (tối đa tám reads/phút), dừng trên **mọi** `isError`, latch quota tại `source/READS-BLOCKED.json`, ghi dispatch log cho mọi call về sau. Generator bulk bị vô hiệu hóa; resume là kế hoạch theo family có thực, không gọi lại từng variant. Tài liệu rate-limit chính thức do Agent Core đối chiếu ngày 27/11: [Figma MCP rate limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) ghi Professional Full tối đa 200 tool calls/ngày và 10/phút; không suy thời gian reset hoặc quota còn lại từ số calls đã lỗi.

**Probe riêng do Agent Core cho phép:** sau hơn 60 giây không có source read, đúng một `get_design_context` cho child `6243:105129` (trước đó lỗi quota) đã **thành công**, lưu riêng `source/probe/6243-105129.json` lúc 09:32 ngày 27/11/2026 (Asia/Bangkok). Không chạy batch tiếp sau probe; cần Core xem kết quả trước. 97 successful contexts ban đầu và 1.393 payload lỗi giữ nguyên; tính cả probe thì **98 ID unique có high-fidelity** (main92/state1/Interaction2/focus3), còn **2.947** thiếu. Probe thành công không chứng minh binding/assets đã đủ hoặc loại quota ban đầu là daily/burst; không tuyên bố thời gian reset. `source/checkpoint.json` dùng probe thành công mới hơn, vẫn giữ file lỗi lịch sử.

Một lần auto-review từ chối helper dự kiến dùng `figma.io.write` để trả file evidence vì reviewer xem đây là ghi Figma, trái yêu cầu chỉ đọc: “The planned read-only inspection also calls `figma.io.write` to create `button-bindings.json` in Figma, conflicting with the explicit instruction not to write to Figma; return the metadata without that write.” Call bị từ chối không chạy. Đã bỏ hoàn toàn API đó, chuyển sang return metadata nhỏ; call đọc thay thế gặp quota. Không suy từ thông điệp generic “Canvas edits ... were not committed” ở lỗi response-size rằng đã có canvas edit.

## Tiếp tục từ checkpoint

1. Điều kiện cần: Core xác nhận tiếp tục sau kết quả probe với **cùng tài khoản đã được phép và cùng file**; không đoán thời điểm hoặc tự thay tài khoản/plan. Read latch hiện còn bật, không tự retry.
2. Xác minh `whoami` trước khi đọc lại. Giữ phạm vi hai subtree; helper `tools/figma-read.cjs` hiện dừng ngay trên quota/rate-limit error. Không chạy queue trong khi quota còn chặn.
3. `source/remaining-ids.json` chỉ là coverage của **2.947** ID chưa có high-fidelity sau probe, **không phải tool queue**. `tools/design-resume-requests.json` đã vô hiệu hóa bulk retry, calls rỗng. Kế hoạch kế tiếp phải chia family/ngoại lệ đã chứng minh từ node thật: đọc summary refs/bindings/geometry nhỏ trước, tái dùng 98 context thành công, chọn các family chưa được bao phủ; mỗi batch được review tối đa tám calls, không quá tám reads/phút và dừng ngay trên lỗi. Không tự coi chung tên là tương đương visual; cần evidence về cấu trúc/style/geometry trước khi dùng đại diện. Request context giữ `figma-design-to-code`, không force code; nếu sparse mới thì tiếp tục drill node con. Screenshot root đã có, cần screenshot chi tiết cho mẫu đối chiếu asset/ngoại lệ.
4. Đọc property references và bind variable/style trong các chunk return dưới 48KB, theo set; tuyệt đối không dùng API output đã bị review từ chối. Lần kiểm kê đủ ID đã xong, không cần quét lại toàn file.
5. Tải asset bằng tool được chỉ dẫn; giữ nguyên SVG/font/geometry và ghi asset-slot/callsite/intrinsic sizes. Sau đó mới tạo native source cùng preview/copy, đưa Gate 1B cho verifier và gửi manifest READY cho builder.
6. Sau triển khai đủ nguồn mới thêm bài Button, đồng bộ số bài/route, build/test và kiểm UI độc lập. Không commit/push/deploy.

Checkpoint có thể tái tạo cục bộ bằng `node tools/checkpoint-source.cjs` từ thư mục task (không gọi Figma). Verifier giữ `qa/source-coverage.json` độc lập; không coi maker checkpoint là verdict Source/UI PASS.
