const fs=require('fs'),path=require('path');const task=path.resolve(__dirname,'..'),repo=path.resolve(task,'../../..');const inv=require('../source/inventory.json'),variables=require('../source/variables/variables-native.json');
const propertyRows=[];for(const set of inv.sets)for(const[name,p]of Object.entries(set.properties)){const values=p.type==='VARIANT'?p.variantOptions.join(' / '):'true / false';const description=p.type==='BOOLEAN'?'Chỉ tác động layer có reference đúng property; không tạo variant mới.':name==='State'?'State được lưu trong nguồn; không phải validation.':name==='Size'?'Tên size giữ riêng từng bộ; xem số đo và ngoại lệ.':name==='Icon Position'?'Bố cục icon có thật của bộ này.':name==='Property 1'?'Hai mẫu helper, không tự ánh xạ thành hover.':'Tên biến thể nguồn, giữ cả chính tả gốc.';propertyRows.push('| `'+name+'` | `'+set.name+'` | '+values.replace(/\|/g,'\\|')+' | '+description+' |');}
const cssColor=v=>typeof v==='object'&&v!==null&&'r'in v?'#'+[v.r,v.g,v.b].map(c=>Math.round(c*255).toString(16).padStart(2,'0')).join('').toUpperCase()+(v.a!==undefined&&v.a<1?' · α '+v.a:''):String(v);
const bindingRows=variables.map(v=>'| `'+v.id+'` | `'+v.name+'` | `'+v.cssName+'` | '+v.gate+' | '+cssColor(v.resolvedLight.value)+' |');
const exceptions=inv.variants.filter(v=>v.set==='button-main-system'&&v.props.Size==='xs'&&v.height!==32);const grouped=new Map();for(const v of exceptions){const key=v.height+'px';if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(v);}const exceptionRows=[...grouped].map(([height,rows])=>'| '+height+' | '+rows.length+' | `'+rows[0].id+'` — '+rows[0].name+' |');
const text=`---
title: Button
description: Hành động có nhãn hoặc icon, với các biến thể và trạng thái từ Figma.
section: Components
updated: 30/11/2026
status: in-review
sources:
  - label: SmartAds Design System — Button, node 11662:25211
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11662-25211&m=dev
  - label: SmartAds Design System — Button state, node 11662:25957
    url: https://www.figma.com/design/cRZ5kIi4kD6j9lh1dbh5mh/SmartAds---Design-System?node-id=11662-25957&m=dev
---

## Playground

<!-- sds-playground -->

Chọn một tổ hợp có nguồn để xem mẫu và mã HTML/CSS/JavaScript tương ứng; mẫu sản phẩm giữ Light.

## Biến thể

<!-- sds-variants -->

### Ma trận mẫu

| Bộ mẫu | Số variant | Phạm vi |
| --- | ---: | --- |
| \`button-main-system\` | 1.440 | Các kiểu Primary, Secondary, Ghost, Tertiary và Link; bốn tên size. |
| \`button-state\` | 1.600 | Info, Warning, Success và nhóm tên Error; ba tên size. |
| \`Interaction\` | 2 | Helper trang trí, giữ \`Property 1=Default/Variant2\`. |
| \`_focus-ring\` | 3 | Helper trang trí, giữ \`Rounded/Circle/Retangle\`. |

Catalog dùng đúng **3.045 ID và tổ hợp thuộc tính thực có**, không nhân các property thành tổ hợp mới; hai helper không phải nút hành động.

### Thuộc tính

| Thuộc tính | Bộ áp dụng | Giá trị | Mô tả |
| --- | --- | --- | --- |
${propertyRows.join('\n')}

Các tên \`Errror\`, \`Retangle\`, \`fair left\` và \`fair right\` giữ nguyên; Boolean chỉ khả dụng nơi có binding được xác minh.

### Ví dụ thực tế

<!-- sds-examples -->

**Ví dụ minh họa.** Nhãn Lưu/Hủy và tên truy cập của nút chỉ có icon là text slots minh họa; chúng không xác nhận một workflow SmartAds đã triển khai.

## Cấu tạo & token

1. **Container** — vùng nút và các giá trị nền, viền, bo góc, padding theo variant.
2. **Leading icon** — SVG gốc ở đầu nút khi tổ hợp nguồn có icon.
3. **Label** — nội dung chữ Public Sans SemiBold/600; mẫu nguồn dùng “Label”.
4. **Trailing icon** — SVG gốc ở cuối nút khi tổ hợp nguồn có icon.
5. **State layer** — lớp màu/opacity thể hiện state từ nguồn.
6. **Focus ring** — lớp trang trí có nguồn; không biến helper thành một control tương tác.

| Thành phần | Số đo px / rem (cơ sở 16px) |
| --- | --- |
| Main lg / md / sm | Cao 48 / 40 / 36px · 3 / 2,5 / 2,25rem. |
| Main xs | Thường cao 32px (2rem); giữ các ngoại lệ 28px và 33px từ nguồn. |
| State lg / md / xs | Cao 48 / 40 / 32px · 3 / 2,5 / 2rem; không tự thêm sm. |
| Icon | 24 / 20 / 16px · 1,5 / 1,25 / 1rem theo slot; giữ intrinsic SVG tương ứng. |
| Label | 16 / 14 / 12px · 1 / 0,875 / 0,75rem; line-height 1,2 và weight 600. |
| Interaction | Frame 255 × 48px · 15,9375 × 3rem. |
| _focus-ring | Frame 135 × 52px · 8,4375 × 3,25rem; viền 3px, không sửa frame theo tên Type. |

| Vai trò | Component Token | Semantic Token | Giá trị Light |
| --- | --- | --- | --- |
| Nền Primary Default | \`component/button/surface/primary-accent/default\` | — | #048845 |
| Nền Info Default | \`component/button/surface/info/default\` | — | #3D63F0 |
| Viền focus | \`component/button/border/focus/focus\` | — | #8CC8A9 |
| Padding mẫu lg | — | \`spacing/md\` | 12px / 0,75rem |
| Padding ngang vùng label mẫu lg | — | \`spacing/sm\` | 8px / 0,5rem |
| Bo góc Rounded thông thường | — | \`radius/md\` | 8px / 0,5rem |

Tên size không phải một quy tắc suy chiều rộng; dữ liệu từng ID giữ cả width, height, glyph, font và các ngoại lệ nguồn.

## Hướng dẫn dùng

**Khi dùng:** Một hành động có nhãn rõ hoặc một icon có tên truy cập mô tả hành động.

**Khi không dùng:** Không dùng một nút chỉ trang trí hoặc nhãn mơ hồ để thay cho nội dung cần đọc; helper Interaction/focus-ring không thay nút native.

### Do

Viết nhãn hành động rõ, ví dụ “Lưu”; chỉ ẩn icon qua Boolean khi layer thực sự có reference của property đó.

### Don't

Dùng nhãn “OK” thiếu ngữ cảnh hoặc bỏ tên truy cập của nút chỉ có icon.

## Trợ năng

Dùng phần tử button native, nhãn rõ và focus bàn phím; Enter/Space kích hoạt nút và disabled dùng trạng thái native. Nút chỉ có icon phải có tên hành động thật; “[Cần nhãn hành động]” trong code là chỗ cần thay, không phải nhãn mặc định Figma. Giải thích lý do chưa khả dụng và giữ nhãn hiển thị khớp tên truy cập; trang này không tuyên bố đạt WCAG hoặc bổ sung validation state chưa có nguồn.

## Chi tiết nguồn

<!-- sds-component-source -->

### Phạm vi, ngày và chất lượng nguồn

File Figma \`cRZ5kIi4kD6j9lh1dbh5mh\`, chỉ hai subtree \`11662:25211\` và \`11662:25957\`; tài khoản đọc được xác minh là \`info@smartads.tech\`. Full node-values, property/ID inventory và 81 binding/122 Light alias-closure records được đọc **27/11/2026**; các icon context và ba AutoLayout flags bổ sung được đọc **30/11/2026**. Ngày updated của bài không thay ngày dữ liệu; không ghi Figma trong task này.

Inventory 34.846 node gồm cả nhãn/container trình bày trong Figma; export component có 34.824 node thuộc đúng 3.045 variant forests. High-fidelity context dùng làm mẫu code path; metadata đầy đủ từng node bổ sung geometry/paint/font/visibility/bindings, không suy các row chưa đọc từ một ảnh mẫu. Các ID, source checksums, alias closure, asset-slot/callsite và kiểm độc lập nằm trong task \`SDS-workspace/ui-builds/2026-11-button-component/\` và audit \`SDS-docs/docs/_audit/BUTTON-SOURCE-2026-11-27.md\`.

Product chỉ **Light** theo D9; dark của website không tạo thêm token/theme sản phẩm. Breakpoint/viewport của viewer thuộc tài liệu; chưa có breakpoint responsive sản phẩm hoặc workflow/URI được xác minh cho Button.

### Ngoại lệ kích thước và helper

| Main xs khác 32px | Số variant | ID mẫu và tên gốc |
| --- | ---: | --- |
${exceptionRows.join('\n')}

Không đổi \`Interaction/Property 1=Variant2\` thành Hover/Press hoặc biến \`_focus-ring/Type=Circle\` thành một frame vuông: frame helper vẫn theo số đo gốc. Mẫu link là kiểu hiển thị trong Figma; mã minh họa không tự thêm href hoặc điều hướng.

### Boolean, asset boundary và SVG

Trong source có **2.430 layer references** của Boolean: main 430, state 2.000; không có reference bị ẩn trong phần SVG được thay. Reference chỉ gắn trên các wrapper glyph thực có; một property được khai báo trong set không có nghĩa mọi variant đều bind property đó. Tên property và reference đầy đủ giữ trong manifest.

3.800 glyph slots dùng **38 nhóm SVG nguyên bản** được đối chiếu identity, intrinsic/viewBox, geometry, overrides và alpha. SVG không được sửa path hoặc thay bằng icon cùng tên. Với nhóm đơn sắc đã có proof, CSS mask dùng file SVG giữ nguyên và màu từ từng node; scope, màu và alpha không được suy từ tên Type. Nút \`12929:15964\` giữ stroke/visibility native trên wrapper, chỉ thay GROUP \`I12929:15964;1:8226\` bằng asset để tránh vẽ viền hai lần.

Hai horizontal VECTOR \`I12932:598077;1:8229\` và \`I12936:38091;1:8229\` có fill xanh dương nhưng **height=0** nên fill không đóng góp pixel; stroke xanh lá 1,5px vẫn đóng góp và được giữ. Raw fill/binding xanh dương không bị xóa. PNG xuất thử có nền opaque được giữ làm evidence bị loại, không nằm trong asset bàn giao.

### Token và font bàn giao

57 binding trực tiếp có gate A/B được tiêu thụ bằng tên CSS canonical; 21 gate E và ba remote chưa có trong snapshot chỉ giữ trace, dùng giá trị node đã đo để giữ thiết kế, không phê duyệt token hoặc sửa snapshot. Một CSS-name collision local/remote \`component/icon/common/primary-green\` có cùng giá trị Light nhưng vẫn giữ hai ID riêng. \`typography/weight/Semi\` là binding STRING của style; numeric font-weight thực là 600.

| Variable ID | Tên Figma gốc | Tên CSS suy theo css-name.mjs | Gate snapshot | Light đã resolve |
| --- | --- | --- | --- | --- |
${bindingRows.join('\n')}

Public Sans 600 normal và OFL đi kèm artifact; font-face, SVG và CSS component không phụ thuộc stylesheet nội bộ của docs shell. Không dùng CSS docs dark, Tabler React hoặc runtime framework trong code Dev copy.

### Source dùng chung và cách chạy

\`website/src/lib/button-component.js\` là renderer JavaScript thuần canonical: website viewer/copy và artifact task/out đều sinh từ cùng module và dữ liệu nguồn. Mã người dùng copy là HTML/CSS/JavaScript thuần; hàm renderer và React shell của website không phải API component đã phát hành. Handoff giữ public paths \`/figma/button/\` và \`/fonts/public-sans/\`; phục vụ thư mục out bằng static server, không mở HTML qua file://. Giữ font/license cùng asset khi đưa mã vào dự án khác và gắn hành vi nghiệp vụ bằng DOM events của dự án đích.

Mẫu Default của viewer là một lựa chọn hiển thị ban đầu, không phải default API/package/version được phê duyệt. State tĩnh để kiểm matrix/Playground không được thêm vào HTML copy; tương tác native chỉ dùng peer states thực có. Các nhãn Lưu/Hủy và tên truy cập của ví dụ có caption minh họa; không đổi label của catalog nguồn. Chưa phát hành thư viện component, commit, push hoặc deploy trong task.
`;
const target=path.join(repo,'SDS-docs/content/pages/components/button.md');fs.writeFileSync(target,text);console.log(JSON.stringify({file:target,propertyRows:propertyRows.length,bindingRows:bindingRows.length,exceptionRows:exceptionRows.length}));
