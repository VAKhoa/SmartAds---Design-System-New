import { readFile, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const response = await read('../source/layout-supplement/0.json');
if (response.isError) throw new Error('Supplement error payload');
const raw = JSON.parse(response.content.filter(row => row.type === 'text').map(row => row.text).join(''));
const bytes = inflateRawSync(Buffer.from(raw.chunk, 'base64')), text = bytes.toString('utf8'), decoded = JSON.parse(text);
const saved = await readFile(new URL('../source/layout-supplement/decoded.json', import.meta.url));
const native = await read('../source/layout-supplement/native.json');
let fnv = 2166136261; for (let i = 0; i < text.length; i++) fnv = Math.imul(fnv ^ text.charCodeAt(i), 16777619) >>> 0;
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
check('source single chunk lossless', raw.totalChunks === 1 && raw.index === 0 && raw.chunk.length === raw.totalPackedChars && text.length === raw.jsonChars && fnv === raw.checksum && bytes.equals(saved), { checksum: fnv, sha256: createHash('sha256').update(bytes).digest('hex') });
check('exact supplement fields', JSON.stringify(decoded.fields) === JSON.stringify(['strokesIncludedInLayout', 'itemReverseZIndex', 'counterAxisAlignContent']));
check('source record counts', decoded.rows.length === raw.rowCount && decoded.values.length === raw.valueCount);
const expected = new Set(); let nodes = 0;
for (const family of ['main', 'state']) {
  const data = await read(`../source/decoded/${family}.json`); nodes += data.nodes.length;
  for (const node of data.nodes) {
    const pairs = data.styles[node[4]], pos = pairs.findIndex((value, index) => !(index % 2) && data.fields[value] === 'layoutMode');
    const mode = pos >= 0 && data.values[pairs[pos + 1]];
    if (mode && mode !== 'NONE') expected.add(node[0]);
  }
}
const rows = new Map(decoded.rows.map(row => [row[0], decoded.values[row[1]]])), nativeRows = new Map(native.map(row => [row.nodeId, row]));
check('visited node count matches full cached forests', nodes === decoded.visitedNodeCount, { cached: nodes, source: decoded.visitedNodeCount });
check('all and only cached Auto Layout IDs', rows.size === expected.size && decoded.rows.length === expected.size && [...expected].every(id => rows.has(id)), { expected: expected.size, actual: rows.size });
check('native has all exact source rows without defaults', native.length === rows.size && nativeRows.size === rows.size && [...rows].every(([id, values]) => values && decoded.fields.every((field, index) => Object.hasOwn(nativeRows.get(id) || {}, field) && nativeRows.get(id)[field] === values[index])));
check('Boolean flags and alignment enum retain actual values', [...rows.values()].every(values => typeof values[0] === 'boolean' && typeof values[1] === 'boolean' && values[2] === 'AUTO'));
const result = { checkedAt: new Date().toISOString(), sourceReadDate: decoded.sourceReadDate, cachedGeometryDate: '2026-11-27', verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', rowCount: rows.size, uniqueActualValues: decoded.values, checks, scope: 'Three newly read Auto Layout flags only; no claim that all 27/11 geometry was reread on 30/11' };
await writeFile(new URL('./layout-supplement-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, rows: rows.size, failures: checks.filter(row => !row.pass) }));
