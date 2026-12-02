import { readFile, writeFile } from 'node:fs/promises';
import { cssVarName } from '../../../../SDS-docs/scripts/css-name.mjs';
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const evidence = await read('../source/variables/light-alias-resolution.json');
const data = await read('../source/variables/light-alias-resolution-data.json');
const native = await read('../source/variables/variables-native.json');
const direct = await read('./bound-variable-ids.json');
const snapshot = await read('../../../../SDS-docs/tokens/generated/tokens.json');
const tokens = new Map(Object.values(snapshot.collections).flatMap(collection => Object.values(collection.tokens)).map(token => [token.id, token]));
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
check('raw successful payload equals parsed data', !evidence.isError && JSON.stringify(JSON.parse(evidence.content.filter(row => row.type === 'text').map(row => row.text).join(''))) === JSON.stringify(data));
check('all and only complete direct binding IDs', new Set(data.roots).size === direct.referencedVariables && data.roots.length === direct.referencedVariables && direct.referencedVariableIDs.every(id => data.roots.includes(id)));
const records = new Map(data.records.map(row => [row[0], Object.fromEntries(data.fields.map((field, index) => [field, row[index]]))]));
check('unique alias records', records.size === data.records.length);
const resolved = new Map(data.resolved), reached = new Set();
function resolve(id, chain = []) {
  if (chain.includes(id)) throw new Error(`Alias cycle: ${[...chain, id].join(' -> ')}`);
  const record = records.get(id);
  if (!record) throw new Error(`Missing alias record: ${id}`);
  reached.add(id);
  return record.value?.type === 'VARIABLE_ALIAS' ? resolve(record.value.id, [...chain, id]) : { value: record.value, chain: [...chain, id] };
}
const nativeIDs = new Set(native.map(row => row.id));
check('native mapping has all and only direct IDs', native.length === direct.referencedVariables && nativeIDs.size === direct.referencedVariables && data.roots.every(id => nativeIDs.has(id)));
const failures = [], blocked = [];
for (const row of native) {
  const actual = resolve(row.id), declared = resolved.get(row.id), record = records.get(row.id);
  if (declared?.status !== 'resolved' || JSON.stringify(declared.value) !== JSON.stringify(actual.value) || JSON.stringify(declared.chain) !== JSON.stringify(actual.chain) || JSON.stringify(row.resolvedLight.value) !== JSON.stringify(actual.value) || JSON.stringify(row.resolvedLight.chain) !== JSON.stringify(actual.chain)) failures.push({ id: row.id, issue: 'alias terminal value/chain' });
  const gate = tokens.get(row.id)?.gate || 'NOT_FOUND';
  const allowed = ['A', 'B'].includes(gate);
  if (row.cssName !== cssVarName('sa', record.name) || row.gate !== gate || row.cssConsumptionAllowed !== allowed || (!allowed && row.cssValue !== null)) failures.push({ id: row.id, issue: 'CSS name/gate/consumption' });
  if (!allowed) blocked.push({ id: row.id, name: row.name, gate, reasons: row.snapshotGateReasons, resolvedLight: row.resolvedLight.value });
}
check('independent Light alias resolution and CSS gates', !failures.length, failures);
check('closure has no unrelated records', reached.size === records.size, { reached: reached.size, records: records.size });
check('no Dark mode record selected', [...records.values()].every(row => !/dark/i.test(row.modeName)), [...new Set([...records.values()].map(row => row.modeName))]);
const nameGroups = new Map();
for (const row of native) { if (!nameGroups.has(row.cssName)) nameGroups.set(row.cssName, []); nameGroups.get(row.cssName).push(row); }
const collisions = [...nameGroups].filter(([, rows]) => rows.length > 1).map(([cssName, rows]) => ({ cssName, ids: rows.map(row => row.id), values: rows.map(row => row.resolvedLight.value), equalValues: rows.every(row => JSON.stringify(row.resolvedLight.value) === JSON.stringify(rows[0].resolvedLight.value)) }));
check('all CSS name collisions have equal actual values', collisions.every(row => row.equalValues), collisions);
const result = { checkedAt: new Date().toISOString(), verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', scope: 'Source Light alias provenance and gate metadata only; native CSS consumption is checked after implementation READY', directBindings: native.length, aliasRecords: records.size, gates: native.reduce((counts, row) => ({ ...counts, [row.gate]: (counts[row.gate] || 0) + 1 }), {}), checks, blockedBindingsForDesignerReview: blocked, collisions };
await writeFile(new URL('./variables-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, directBindings: result.directBindings, aliasRecords: result.aliasRecords, gates: result.gates, failures: checks.filter(row => !row.pass) }, null, 2));
