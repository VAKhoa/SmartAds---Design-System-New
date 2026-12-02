// Independent local DATA-READY gate. Never invokes Figma or the maker decoder.
import { readFile, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const source = new URL('../source/', import.meta.url);
const jsonFile = async path => JSON.parse(await readFile(new URL(path, source), 'utf8'));
const inventory = await jsonFile('inventory.json');
const families = process.argv.slice(2);
if (!families.length) throw new Error('Usage: node audit-node-export.mjs <DATA-READY family ...>');
const expectedSets = { main: ['4772:61267', '11120:388564', '11074:26283'], state: ['5680:61221'] };
const reports = [];
for (const family of families) {
  const checks = [];
  const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
  const chunk = async index => {
    const response = await jsonFile(`node-values-deflate/${family}-${index}.json`);
    if (response.isError) throw new Error(`Error payload in ${family} chunk ${index}`);
    return JSON.parse(response.content.filter(row => row.type === 'text').map(row => row.text).join(''));
  };
  const first = await chunk(0), chunks = [];
  const header = row => JSON.stringify(Object.fromEntries(Object.keys(row).sort().filter(key => !['chunk', 'index'].includes(key)).map(key => [key, row[key]])));
  for (let i = 0; i < first.totalChunks; i++) {
    const row = i ? await chunk(i) : first;
    check(`chunk ${i} stable header/index`, row.index === i && header(row) === header(first));
    chunks.push(row.chunk);
  }
  const packed = chunks.join('');
  check('packed character count', packed.length === first.totalPackedChars, { actual: packed.length, source: first.totalPackedChars });
  const raw = inflateRawSync(Buffer.from(packed, 'base64'));
  const text = raw.toString('utf8');
  let fnv = 2166136261;
  for (const char of text.split('')) fnv = Math.imul(fnv ^ char.charCodeAt(0), 16777619) >>> 0;
  check('source FNV and decoded characters', fnv === first.checksum && text.length === first.jsonChars, { fnv, sourceFNV: first.checksum, characters: text.length, sourceCharacters: first.jsonChars });
  const data = JSON.parse(text);
  check('decoded schema and file key', data.schema === 'sds-node-values-v1' && data.fileKey === inventory.fileKey, { schema: data.schema, fileKey: data.fileKey });
  check('expected source set IDs', JSON.stringify([...first.setIds].sort()) === JSON.stringify([...expectedSets[family]].sort()), first.setIds);
  check('exact source property definitions', data.sets.length === expectedSets[family].length && data.sets.every(set => {
    const expected = inventory.sets.find(row => row.id === set.id);
    return expected && expectedSets[family].includes(set.id) && set.name === expected.name && JSON.stringify(set.properties) === JSON.stringify(expected.properties);
  }));
  for (const [list, count] of [['nodes', 'nodeCount'], ['variants', 'variantCount'], ['styles', 'styleCount'], ['values', 'valueCount'], ['assetCandidates', 'assetCandidateCount']]) {
    check(`${list} count`, data[list].length === first[count], { actual: data[list].length, source: first[count] });
  }
  const saved = await readFile(new URL(`decoded/${family}.json`, source));
  const sha256 = createHash('sha256').update(raw).digest('hex');
  check('saved decoded bytes exact', saved.equals(raw), { sha256 });
  const expected = inventory.variants.filter(row => expectedSets[family].includes(row.setId));
  const expectedByID = new Map(expected.map(row => [row.id, row]));
  const exportedByID = new Map(data.variants.map(row => [row[0], row]));
  check('all and only actual variants, unique IDs', exportedByID.size === expected.length && exportedByID.size === data.variants.length && expected.every(row => exportedByID.has(row.id)));
  const ids = new Set(data.nodes.map(row => row[0]));
  check('all node IDs unique', ids.size === data.nodes.length);
  check('asset candidate node references', new Set(data.assetCandidates).size === data.assetCandidates.length && data.assetCandidates.every(index => Number.isInteger(index) && data.nodes[index] && data.values[data.nodes[index][2]] === 'INSTANCE'));
  const owner = [], invalidNodes = [], roots = [];
  data.nodes.forEach((row, index) => {
    const [id, parent, typeIndex, nameIndex, styleIndex] = row;
    if (!Number.isInteger(parent) || parent < -1 || parent >= index || !data.styles[styleIndex] || data.values[typeIndex] === undefined || data.values[nameIndex] === undefined) invalidNodes.push(id);
    if (parent === -1) { roots.push(id); owner[index] = id; } else owner[index] = owner[parent];
  });
  check('valid forest and node dictionary references', invalidNodes.length === 0, invalidNodes);
  check('each forest root is an actual variant', roots.length === expected.length && roots.every(id => expectedByID.has(id)));
  const invalidStyles = [];
  data.styles.forEach((row, index) => {
    const seen = new Set();
    if (row.length % 2) invalidStyles.push(index);
    for (let i = 0; i < row.length; i += 2) {
      if (seen.has(row[i]) || data.fields[row[i]] === undefined || data.values[row[i + 1]] === undefined) invalidStyles.push(index);
      seen.add(row[i]);
    }
  });
  check('style pairs and dictionary references', invalidStyles.length === 0, [...new Set(invalidStyles)]);
  const style = index => Object.fromEntries(data.styles[data.nodes[index][4]].reduce((pairs, value, i, array) => { if (!(i % 2)) pairs.push([data.fields[value], data.values[array[i + 1]]]); return pairs; }, []));
  const mismatches = [];
  for (const [id, setID, index] of data.variants) {
    const expectedRow = expectedByID.get(id), actual = style(index);
    if (!expectedRow || data.nodes[index]?.[0] !== id || owner[index] !== id || setID !== expectedRow.setId || Math.abs(actual.width - expectedRow.width) > 0.000001 || Math.abs(actual.height - expectedRow.height) > 0.000001) mismatches.push(id);
  }
  check('variant root identity/set/dimensions exact', mismatches.length === 0, mismatches);
  const textNodes = data.nodes.map((row, index) => ({ row, index })).filter(({ row }) => data.values[row[2]] === 'TEXT');
  check('all text retains segment content', textNodes.every(({ index }) => {
    const actual = style(index);
    return Array.isArray(actual.styledTextSegments) && actual.styledTextSegments.map(segment => segment.characters).join('') === actual.characters;
  }));
  reports.push({ family, sha256, packedChars: packed.length, decodedBytes: raw.length, fields: data.fields, nodeCount: data.nodes.length, variants: data.variants.length, assetCandidates: data.assetCandidates.length, textNodes: textNodes.length, boundNodes: data.nodes.filter((row, index) => Object.keys(style(index).boundVariables || {}).length).length, limitations: data.limitations, verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', checks });
}
const result = { checkedAt: new Date().toISOString(), scope: 'Lossless source transport and structural membership only; native styling/asset slot fidelity still requires separate gates', verdict: reports.every(row => row.verdict === 'PASS') ? 'PASS' : 'FAIL', reports };
await writeFile(new URL('./node-export-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, reports: reports.map(({ family, verdict, nodeCount, variants, assetCandidates, checks }) => ({ family, verdict, nodeCount, variants, assetCandidates, failures: checks.filter(row => !row.pass) })) }, null, 2));
