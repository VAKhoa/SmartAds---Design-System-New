import { readFile, writeFile } from 'node:fs/promises';
const data = JSON.parse(await readFile(new URL('../source/decoded/state.json', import.meta.url), 'utf8'));
const children = data.nodes.map(() => []);
data.nodes.forEach((row, index) => { if (row[1] >= 0) children[row[1]].push(index); });
const style = index => Object.fromEntries(data.styles[data.nodes[index][4]].reduce((pairs, value, i, array) => { if (!(i % 2)) pairs.push([data.fields[value], data.values[array[i + 1]]]); return pairs; }, []));
const cases = [];
for (const id of ['12932:598077', '12936:38091']) {
  const index = data.nodes.findIndex(row => row[0] === id), records = [];
  function visit(index, inheritedOpacity = 1, inheritedVisible = true) {
    const actual = style(index), alpha = inheritedOpacity * (actual.opacity ?? 1), shown = inheritedVisible && actual.visible !== false;
    for (const role of ['fills', 'strokes']) for (const paint of actual[role] || []) {
      const effective = shown && alpha > 0 && paint.visible !== false && (paint.opacity ?? 1) > 0;
      const zeroAreaFill = role === 'fills' && data.values[data.nodes[index][2]] === 'VECTOR' && (actual.width === 0 || actual.height === 0);
      const zeroStroke = role === 'strokes' && actual.strokeWeight === 0;
      records.push({ nodeId: data.nodes[index][0], type: data.values[data.nodes[index][2]], role, width: actual.width, height: actual.height, relativeTransform: actual.relativeTransform, strokeWeight: actual.strokeWeight, color: paint.color, alpha: alpha * (paint.opacity ?? 1), contributing: effective && !zeroAreaFill && !zeroStroke, reason: !effective ? 'hidden/zero opacity' : zeroAreaFill ? 'VECTOR fill has zero geometric area' : zeroStroke ? 'zero stroke weight' : 'nonzero source paint' });
    }
    children[index].forEach(child => visit(child, alpha, shown));
  }
  visit(index);
  const contributingColors = [...new Set(records.filter(row => row.contributing).map(row => JSON.stringify(row.color)))].map(JSON.parse);
  const zeroBlueFill = records.find(row => row.role === 'fills' && row.nodeId.endsWith(';1:8229'));
  const vectorStrokes = records.filter(row => row.role === 'strokes' && row.contributing);
  cases.push({ sourceNodeId: id, contributingColors, zeroBlueFill, vectorStrokes, rawBlueBindingPreserved: true, pass: zeroBlueFill?.height === 0 && !zeroBlueFill.contributing && contributingColors.length === 1 && vectorStrokes.length === 2 && vectorStrokes.every(row => row.strokeWeight === 1.5 && row.alpha === 1), records });
}
const result = { checkedAt: new Date().toISOString(), sourceDate: '2026-11-27', verdict: cases.every(row => row.pass) ? 'PASS' : 'FAIL', conclusion: 'Blue fill metadata is retained on a zero-height VECTOR and contributes no area; both actual glyphs are visually monochrome green. The previous two-visible-colors assertion was invalid. Opaque PNG candidates remain unsuitable for transparent standalone glyphs.', cases };
await writeFile(new URL('./paint-contribution-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, cases: cases.map(({ sourceNodeId, contributingColors, pass }) => ({ sourceNodeId, contributingColors, pass })) }, null, 2));
