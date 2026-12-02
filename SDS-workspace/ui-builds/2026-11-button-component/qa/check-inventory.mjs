import { readFile, writeFile } from 'node:fs/promises';
const read = async name => JSON.parse(await readFile(new URL(`../source/${name}`, import.meta.url), 'utf8'));
const inventory = await read('inventory.json');
const identity = await read('identity.json');
const metadata = await Promise.all(['root-button-metadata.json', 'root-actions-metadata.json'].map(read));
const xml = metadata.map(row => row.content.filter(row => row.type === 'text').map(row => row.text).join('\n')).join('\n');
const attributes = text => Object.fromEntries([...text.matchAll(/([\w-]+)="([^"]*)"/g)].map(row => [row[1], row[2]]));
const symbols = [...xml.matchAll(/<symbol\s+([^>]+)\/>/g)].map(row => attributes(row[1]));
const metadataIds = new Set(symbols.map(row => row.id));
const rows = inventory.variants, ids = new Set(rows.map(row => row.id));
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass, detail });
check('identity', identity.structuredContent?.whoami?.email === 'info@smartads.tech', identity.structuredContent?.whoami?.email);
check('file key', inventory.fileKey === 'cRZ5kIi4kD6j9lh1dbh5mh', inventory.fileKey);
check('two exact roots', JSON.stringify(inventory.roots.map(row => row.id).sort()) === JSON.stringify(['11662:25211', '11662:25957'].sort()), inventory.roots);
check('unique actual IDs', ids.size === rows.length, { count: rows.length, unique: ids.size });
check('metadata IDs exact', metadataIds.size === ids.size && [...ids].every(id => metadataIds.has(id)), { metadata: metadataIds.size, inventory: ids.size, missing: [...metadataIds].filter(id => !ids.has(id)), invented: [...ids].filter(id => !metadataIds.has(id)) });
check('no loose variants', inventory.loose.length === 0, inventory.loose);
const symbolMap = new Map(symbols.map(row => [row.id, row]));
const geometryMismatches = rows.filter(row => Number(symbolMap.get(row.id)?.width) !== row.width || Number(symbolMap.get(row.id)?.height) !== row.height);
check('metadata dimensions exact', geometryMismatches.length === 0, geometryMismatches);
const sets = inventory.sets.map(set => {
  const variants = rows.filter(row => row.setId === set.id);
  check(`${set.name} count`, variants.length === set.count, { declared: set.count, actual: variants.length });
  const fields = [...new Set(variants.flatMap(row => Object.keys(row.props)))];
  const actualValues = Object.fromEntries(fields.map(field => [field, [...new Set(variants.map(row => row.props[field]))]]));
  const tuples = new Map();
  for (const row of variants) {
    const key = JSON.stringify(Object.keys(row.props).sort().map(name => [name, row.props[name]]));
    if (!tuples.has(key)) tuples.set(key, []);
    tuples.get(key).push(row.id);
  }
  const duplicates = [...tuples].filter(([, ids]) => ids.length > 1).map(([tuple, ids]) => ({ props: Object.fromEntries(JSON.parse(tuple)), ids }));
  const declaredVariantProperties = Object.fromEntries(Object.entries(set.properties).filter(([, p]) => p.type === 'VARIANT').map(([name, p]) => [name, p.variantOptions]));
  const valuesAbsentFromDeclared = Object.fromEntries(fields.map(field => [field, actualValues[field].filter(value => !declaredVariantProperties[field]?.includes(value))]).filter(([, values]) => values.length));
  return { name: set.name, id: set.id, rootId: set.rootId, actualCount: variants.length, uniqueTuples: tuples.size, duplicates, declaredVariantProperties, actualValues, valuesAbsentFromDeclared,
    dimensions: [...new Set(variants.map(row => `${row.width} × ${row.height}`))] };
});
const result = { phase: 'Gate 1A inventory only; high fidelity/bindings/assets pending source READY', checkedAt: new Date().toISOString(), verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', totalNodes: inventory.nodes, checks, sets };
await writeFile(new URL('./inventory-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, checks: checks.map(({ name, pass }) => ({ name, pass })), sets: sets.map(({ name, actualCount, uniqueTuples, duplicates, valuesAbsentFromDeclared }) => ({ name, actualCount, uniqueTuples, duplicateTuples: duplicates.length, valuesAbsentFromDeclared })) }, null, 2));
