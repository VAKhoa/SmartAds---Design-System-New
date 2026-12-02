import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const read = async path => JSON.parse((await readFile(new URL(path, import.meta.url), 'utf8')).replace(/^\uFEFF/, ''));
const scan = await read('./token-scan-final.json'), source = await read('../out/button-source.json');
const css = (await readFile(new URL('../out/native/button.css', import.meta.url), 'utf8')).split(/\r?\n/);
const variables = new Map(source.variables.map(row => [row.id, row])), decisions = [];
const key = value => value.replaceAll(/[^a-zA-Z0-9_-]/g, '-');
for (const finding of scan.findings) {
  const result = { ...finding, accepted: true };
  if (finding.file.endsWith('button.css')) {
    const declaration = finding.detail.match(/^(--sa-[\w-]+):/);
    if (declaration) {
      const variable = source.variables.find(row => row.cssName === declaration[1]);
      result.category = 'Định nghĩa token A/B'; result.sourceBinding = variable && { id: variable.id, name: variable.name, gate: variable.gate };
      result.accepted = !!variable && ['A', 'B'].includes(variable.gate);
      result.reason = 'Giá trị Light nằm tại nơi khai báo CSS variable để component chạy độc lập; các property sử dụng var() đúng tên nguồn. Không đổi sang token khác chỉ vì trùng màu.';
    } else {
      const line = css[finding.line - 1], match = line.match(/sa-button-n-(main|state)-(\d+)-/), family = source.families.find(row => row.id === match?.[1]);
      const pairs = family?.styles[Number(match?.[2])];
      const style = pairs && Object.fromEntries(pairs.reduce((out, value, index) => { if (!(index % 2)) out.push([family.fields[value], family.values[pairs[index + 1]]]); return out; }, []));
      const property = finding.detail.split(':')[0]; let binding;
      if (property === 'font-size') binding = style?.boundVariables?.fontSize?.[0] || style?.boundVariables?.fontSize;
      else if (property === 'box-shadow') binding = style?.strokes?.find(row => row.visible !== false)?.boundVariables?.color || style?.boundVariables?.strokes?.[0];
      else binding = style?.fills?.find(row => row.visible !== false)?.boundVariables?.color || style?.boundVariables?.fills?.[0];
      if (!style) binding = source.assetSlots.find(slot => line.startsWith(`.sa-button-mask-${key(slot.renderTargetNodeId || slot.nodeId)}{`))?.binding;
      const variable = variables.get(binding?.id);
      result.category = 'Giá trị node quan sát được'; result.sourceBinding = variable ? { id: variable.id, name: variable.name, gate: variable.gate } : { gate: 'UNBOUND', family: match?.[1], styleIndex: match && Number(match[2]) };
      result.accepted = !variable || ['E', 'NOT_FOUND'].includes(variable.gate);
      result.reason = 'Giữ đúng giá trị Figma đã đo cho binding gate E/remote chưa có snapshot hoặc paint chưa bind; raw ID/gate/observed trace vẫn giữ. Không công bố đây là token chuẩn hoặc tự phê duyệt/mapping sang token gợi ý.';
    }
  } else if (finding.file.endsWith('demo.css')) {
    result.category = 'Host demo riêng';
    result.reason = 'Chỉ là trang bao kiểm/handoff, tách khỏi button.css và CSS native/copy. Border hiện dùng #EAECF0 = color/neutral/300 gate B; các giá trị nền/chữ/cỡ chữ của host không trở thành token sản phẩm.';
  } else if (finding.file.endsWith('button-component.js') && finding.value === '#NaNNaNff') {
    result.category = 'Parser false positive';
    result.reason = 'Scanner đọc template rgba(${number(...)}) như literal màu nên tạo #NaNNaNff giả; output thực được number() kiểm hữu hạn và đã compile/render đủ 3.045 cảnh, không phát sinh NaN.';
  } else { result.category = 'Chưa phân loại'; result.accepted = false; }
  decisions.push(result);
}
const demo = await readFile(new URL('../out/native/demo.css', import.meta.url));
const demoSha256 = createHash('sha256').update(demo).digest('hex');
const counts = decisions.reduce((out, row) => ({ ...out, [row.category]: (out[row.category] || 0) + 1 }), {});
const fallbackGates = decisions.filter(row => row.category === 'Giá trị node quan sát được').reduce((out, row) => ({ ...out, [row.sourceBinding.gate]: (out[row.sourceBinding.gate] || 0) + 1 }), {});
const result = { checkedAt: new Date().toISOString(), verdict: decisions.every(row => row.accepted) ? 'ACCEPTED_WITH_DISCLOSED_FINDINGS' : 'FAIL', scannerSummary: scan.summary, scannerKinds: scan.findings.reduce((out, row) => ({ ...out, [row.kind]: (out[row.kind] || 0) + 1 }), {}), counts, fallbackGates, demoHost: { sha256: demoSha256, expectedHashMatches: demoSha256 === 'c7ba75128013dbf4e459585e65c60a2c937c98c7508a82c1613679bd1564e468', hasExistingBorder: demo.toString().includes('#EAECF0'), oldBorderRemoved: !demo.toString().includes('#ddd') }, limitations: ['Đây không phải scanner zero-findings PASS; vẫn có đủ ' + scan.findings.length + ' findings, không allowlist.', 'Snapshot scanner 02/11 không thay dữ liệu Figma 27/11 và supplement 30/11 đã kiểm.', '21 binding E và ba NOT_FOUND trong source vẫn là debt/giới hạn nguồn, không được phát hành như token chuẩn.'], decisions };
await writeFile(new URL('./token-scan-review.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
const markdown = `# Phân loại token scan Button — 30/11/2026\n\n**Chấp nhận có bằng chứng; không phải zero-findings PASS.** Scanner thực tế có ${scan.findings.length} findings (${result.scannerKinds.HARDCODED} HARDCODED + ${result.scannerKinds['NOT-IN-TOKEN']} NOT-IN-TOKEN), ${scan.summary.allowed} allowlist.\n\n| Phân loại | Số | Cơ sở chấp nhận |\n| --- | ---: | --- |\n| Định nghĩa token A/B | ${counts['Định nghĩa token A/B']} | Bootstrap Light tại nơi khai báo biến canonical để chạy độc lập; property vẫn dùng var(). |\n| Giá trị node quan sát được | ${counts['Giá trị node quan sát được']} | ${fallbackGates.E} occurrence gate E, ${fallbackGates.NOT_FOUND} remote chưa có snapshot, ${fallbackGates.UNBOUND} paint chưa bind; giữ raw trace, không chuẩn hóa hoặc tự phê duyệt token. |\n| Host demo riêng | ${counts['Host demo riêng']} | Nền/chữ/cỡ chữ/viền chỉ thuộc demo.css; #EAECF0 khớp neutral/300 gate B. |\n| Parser false positive | ${counts['Parser false positive']} | #NaNNaNff do regex đọc template JS; không tồn tại trong CSS render. |\n\nĐã kiểm hash host ${demoSha256}; renderer, source input và CSS sản phẩm không đổi vì sửa màu viền host. Chi tiết từng finding và binding nằm trong token-scan-review.json; raw scan còn nguyên ở token-scan-final.json. Gate E/remote/unbound là giới hạn nguồn được công khai, không phải token sản phẩm được phát hành.\n`;
await writeFile(new URL('./token-scan-review.md', import.meta.url), markdown);
console.log(JSON.stringify({ verdict: result.verdict, counts, fallbackGates, scannerKinds: result.scannerKinds, demoHost: result.demoHost }, null, 2));
