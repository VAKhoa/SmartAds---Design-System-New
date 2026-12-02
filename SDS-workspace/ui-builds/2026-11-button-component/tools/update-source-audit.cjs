const fs=require('fs'),path=require('path');const task=path.resolve(__dirname,'..'),repo=path.resolve(task,'../../..'),file=path.join(repo,'SDS-docs/docs/_audit/BUTTON-SOURCE-2026-11-27.md');const old=fs.readFileSync(file,'utf8');const title='# Button — nguồn 27/11, bổ sung và kiểm source 30/11/2026\n';
const current=`
## Hiện trạng 30/11/2026 — Source gate PASS

**Final source**: \`SDS-workspace/ui-builds/2026-11-button-component/out/button-source.json\`, SHA-256 \`a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580\`. Bài canonical \`SDS-docs/content/pages/components/button.md\` ở trạng thái in-review; website có 18 bài/11 route trống. Native/runtime/UI được kiểm riêng, không coi Source PASS là UI PASS hoặc thư viện sản phẩm đã phát hành.

| Phần nguồn đã kiểm độc lập | Kết quả |
| --- | --- |
| Variant inventory | 3.045 ID/tuple thực: main1.440, state1.600, Interaction2, focus3; không sinh tích Descartes. |
| Full node-values | 34.824 node của variant forests, đúng membership/parent/dictionary/dimensions/checksum; scene decorators ngoài component không đưa vào code. |
| Light bindings | 81 direct IDs, 122 alias-closure records; tất cả resolved. Gate A8/B49 được tiêu thụ canonical CSS; E21/remote NOT_FOUND3 chỉ trace + giá trị node. |
| AutoLayout supplement | 5.935 node có ba cờ \`strokesIncludedInLayout\`, \`itemReverseZIndex\`, \`counterAxisAlignContent\`; không gán default phỏng đoán. |
| Glyph assets | 3.800 slots, bốn master identities, 38 SVG nguyên bytes/intrinsic/viewBox; 38/38 per-group browser + drawing-boundary certificates. |
| Font và Boolean boundary | Public Sans600normal/OFL đúng hash; 2.430 root references, không có descendant reference bị ẩn bởi asset stop. |

Nguồn full geometry/variables là **27/11/2026**; icon contexts và ba AutoLayout flags bổ sung **30/11/2026**. \`whoami\` trước lượt đọc30/11 vẫn \`info@smartads.tech\`; không OAuth/đổi tài khoản/plan, không điều khiển desktop/Chrome, không ghi Figma hoặc đọc thư viện/file khác. Master identity chỉ là pointer metadata của instance được giao; một số context trả code master tối ưu hóa, provenance vẫn giữ riêng \`sourceImageNodeId\` và \`renderTargetNodeId\`.

**Tương đương ảnh có proof:** mask chỉ đổi RGB của glyph đơn sắc đã chứng minh cùng identity/path/geometry/overrides/intrinsic/alpha; SVG không bị sửa path, ghép lại hoặc thay icon. Per-group certificate kiểm 185 trường hợp RGB đóng góp. Riêng wrapper \`12929:15964\` giữ stroke/visibility native, asset chỉ thay GROUP \`I12929:15964;1:8226\`; không vẽ stroke hai lần. Reference visible của icon nằm trên wrapper, đúng phạm vi toggle, không ảnh hưởng nền Button.

**Đính chính phân loại hai glyph:** fill xanh dương trên \`I12932:598077;1:8229\` và \`I12936:38091;1:8229\` thuộc VECTOR height0 nên không tạo diện tích pixel; stroke xanh lá1,5px vẫn vẽ. Đếm mọi paint visible thành multicolor là lỗi của lượt plan đầu, đã sửa chỉ ở contributing-paint proof; raw fill/blue binding được giữ đầy đủ. SVG xanh lá gốc là đúng; PNG xuất thử opaque bị loại và chuyển vào \`source/rejected-assets/\`, không nằm trong \`out/\`/manifest bàn giao.

**Evidence độc lập:** \`qa/final-source-check.json\`, \`node-export-check.json\`, \`variables-check.json\`, \`layout-supplement-check.json\`, \`asset-plan-check.json\`, \`asset-browser-certificates.json\` (complete38/38), \`asset-boundary-certificates.json\`. Website/native handoff dùng cùng pure JavaScript renderer canonical của Builder tại \`website/src/lib/button-component.js\`; normal build không đọc task folder.

**Giới hạn giữ:** Product Light; chưa xác minh breakpoint sản phẩm, workflow/href/default API/package. Không sửa global token snapshot/rename-map/audit toàn file. Header/source và sáu khối theo rule hiện tại; giữ PageToc cột phải “On this page” đã duyệt27/11, không TOC body/mobile. Các số high-fidelity98 và quota lỗi dưới đây là lịch sử transport/context coverage, không phải giới hạn của full node-value source gate đã PASS; bulk queue cũ vĩnh viễn không replay.

## Lịch sử checkpoint 27/11/2026

Nội dung dưới giữ diễn biến tại thời điểm ghi; không dùng trạng thái partial/blocked hoặc số17/12 lịch sử làm hiện trạng30/11.

`;
if(!old.startsWith(title)){fs.writeFileSync(file,title+current+old);}else{const marker='## Lịch sử checkpoint 27/11/2026';const history=old.slice(old.indexOf('# Button — checkpoint nguồn 27/11/2026'));fs.writeFileSync(file,title+current+history);}
console.log(JSON.stringify({file,status:'SOURCE-PASS-native-UI-separate'}));
