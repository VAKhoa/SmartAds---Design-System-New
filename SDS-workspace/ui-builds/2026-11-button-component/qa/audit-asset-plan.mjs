import { readFile, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const base = new URL('../source/', import.meta.url);
const read = async path => JSON.parse(await readFile(new URL(path, base), 'utf8'));
const plan = await read('asset-plan.json'), proof = await read('asset-slots-proof.json');
const checks = [], independent = new Map(), summaries = [];
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
const hash = text => createHash('sha256').update(text).digest('hex');
const rootPlacement = new Set(['x', 'y', 'relativeTransform', 'constraints', 'layoutAlign', 'layoutGrow', 'layoutSizingHorizontal', 'layoutSizingVertical', 'layoutPositioning']);
function normalize(value, mask, root = false) {
  if (Array.isArray(value)) return value.map(item => normalize(item, mask));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.keys(value).sort().filter(key => !['boundVariables', 'componentPropertyReferences'].includes(key) && !(root && rootPlacement.has(key))).map(key => [key, mask && key === 'color' && typeof value[key]?.r === 'number' ? { ...value[key], r: 'RGB', g: 'RGB', b: 'RGB' } : normalize(value[key], mask)]));
}
for (const family of ['main', 'state']) {
  const data = await read(`decoded/${family}.json`);
  const rawChunk = async index => { const raw = await read(`asset-identity/${family}-${index}.json`); if (raw.isError) throw new Error('Identity error payload'); return JSON.parse(raw.content.filter(row => row.type === 'text').map(row => row.text).join('')); };
  const first = await rawChunk(0), parts = [];
  for (let index = 0; index < first.totalChunks; index++) {
    const row = index ? await rawChunk(index) : first;
    check(`${family} identity chunk ${index}`, row.index === index && ['checksum', 'jsonChars', 'totalPackedChars', 'slotCount', 'identityCount', 'overrideCount', 'totalChunks'].every(key => row[key] === first[key]));
    parts.push(row.chunk);
  }
  const packed = parts.join(''), raw = inflateRawSync(Buffer.from(packed, 'base64')), text = raw.toString('utf8');
  let fnv = 2166136261; for (let index = 0; index < text.length; index++) fnv = Math.imul(fnv ^ text.charCodeAt(index), 16777619) >>> 0;
  check(`${family} identity transport exact`, packed.length === first.totalPackedChars && text.length === first.jsonChars && fnv === first.checksum && raw.equals(await readFile(new URL(`decoded/${family}-asset-identities.json`, base))));
  const identity = JSON.parse(text), identities = new Map(identity.rows.map(row => [row[0], row]));
  check(`${family} identity records/counts`, identity.rows.length === first.slotCount && identity.identities.length === first.identityCount && identity.overrides.length === first.overrideCount && identities.size === identity.rows.length);
  const children = data.nodes.map(() => []), owner = [];
  const type = index => data.values[data.nodes[index][2]];
  const style = index => Object.fromEntries(data.styles[data.nodes[index][4]].reduce((pairs, value, i, array) => { if (!(i % 2)) pairs.push([data.fields[value], data.values[array[i + 1]]]); return pairs; }, []));
  data.nodes.forEach((row, index) => { if (row[1] >= 0) children[row[1]].push(index); owner[index] = row[1] < 0 ? row[0] : owner[row[1]]; });
  const containsVector = [];
  for (let index = data.nodes.length - 1; index >= 0; index--) containsVector[index] = type(index) === 'VECTOR' || children[index].some(child => containsVector[child]);
  const slots = data.nodes.map((row, index) => index).filter(index => {
    if (type(index) !== 'INSTANCE' || !containsVector[index]) return false;
    for (let parent = data.nodes[index][1]; parent >= 0; parent = data.nodes[parent][1]) if (type(parent) === 'INSTANCE' && containsVector[parent]) return false;
    return true;
  });
  check(`${family} complete independently classified slots`, slots.length === identities.size && slots.every(index => identities.has(data.nodes[index][0])));
  const problems = [], nonShapePaints = [];
  for (const index of slots) {
    const id = data.nodes[index][0], root = style(index), record = identities.get(id);
    const master = identity.identities[record[1]], overrides = identity.overrides[record[2]];
    const paints = [], effects = [], masks = [], linear = root.relativeTransform;
    const unsafe = overrides.flatMap(row => row.overriddenFields).filter(field => /vectorPaths|vectorNetwork|fillGeometry|strokeGeometry|children|mainComponent/i.test(field));
    function tree(nodeIndex, isRoot, alpha = 1, visible = true) {
      const actual = style(nodeIndex), shown = visible && actual.visible !== false, opacity = alpha * (actual.opacity ?? 1);
      if (shown && opacity > 0) {
        if (actual.isMask) masks.push(data.nodes[nodeIndex][0]);
        for (const effect of actual.effects || []) if (effect.visible !== false) effects.push(effect);
        for (const role of ['fills', 'strokes']) for (const paint of actual[role] || []) if (paint.visible !== false && (paint.opacity ?? 1) > 0 && !(role === 'fills' && type(nodeIndex) === 'VECTOR' && (actual.width === 0 || actual.height === 0)) && !(role === 'strokes' && actual.strokeWeight === 0)) {
          paints.push({ type: paint.type, color: paint.color, alpha: opacity * (paint.opacity ?? 1) * (paint.color?.a ?? 1) });
          if (!['VECTOR', 'BOOLEAN_OPERATION', 'RECTANGLE', 'ELLIPSE', 'LINE', 'STAR', 'POLYGON'].includes(type(nodeIndex))) nonShapePaints.push({ slot: id, node: data.nodes[nodeIndex][0], role, color: paint.color });
        }
      }
      return { type: type(nodeIndex), style: actual, children: children[nodeIndex].map(child => tree(child, false, opacity, shown)) };
    }
    const actualTree = tree(index, true);
    const colors = [...new Set(paints.map(paint => JSON.stringify(paint.color)))];
    const monochrome = !!paints.length && paints.every(paint => paint.type === 'SOLID' && paint.color) && colors.length === 1 && effects.length === 0;
    const normalizedTree = (node, isRoot) => ({ type: node.type, style: normalize(node.style, monochrome, isRoot), children: node.children.map(child => normalizedTree(child, false)) });
    const signature = hash(JSON.stringify({ master, scaleFactor: record[3], overrides: overrides.map(row => ({ id: row.id.replaceAll(id, '$SLOT'), fields: [...row.overriddenFields].sort() })), tree: normalizedTree(actualTree, true) }));
    const source = proof.find(row => row.nodeId === id);
    if (!source || source.family !== family || source.nodeIndex !== index || source.variantId !== owner[index] || source.width !== root.width || source.height !== root.height || source.monochrome !== monochrome || unsafe.length || effects.length || masks.length || JSON.stringify(linear?.map(row => row.slice(0, 2))) !== '[[1,0],[0,1]]') problems.push(id);
    independent.set(id, { signature, monochrome, width: root.width, height: root.height, alphas: [...new Set(paints.map(paint => paint.alpha))] });
  }
  check(`${family} source identity/slot/geometry/paint safety`, !problems.length, problems);
  summaries.push({ family, slots: slots.length, identitySHA256: hash(raw), nonShapePaints });
}
const assigned = plan.groups.flatMap(group => group.slotIds), badGroups = [];
check('all and only slots assigned once', assigned.length === independent.size && new Set(assigned).size === independent.size && assigned.every(id => independent.has(id)) && proof.length === independent.size);
for (const group of plan.groups) {
  const rows = group.slotIds.map(id => independent.get(id));
  if (!group.slotIds.includes(group.representativeId) || new Set(rows.map(row => row.signature)).size !== 1 || rows.some(row => row.width !== group.width || row.height !== group.height || row.monochrome !== (group.mode === 'mask-candidate'))) badGroups.push(group.id);
}
check('every group preserves full visual equivalence except uniform RGB', !badGroups.length, badGroups);
check('mask paint alpha remains one', [...independent.values()].every(row => !row.monochrome || row.alphas.every(alpha => alpha === 1)));
const result = { checkedAt: new Date().toISOString(), verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', scope: 'Conditional source equivalence only; original SVG bytes/intrinsics, every group browser alpha/render and native slot callsites still pending', slots: independent.size, groups: plan.groups.length, maskGroups: plan.groups.filter(group => group.mode === 'mask-candidate').length, exactImageGroups: plan.groups.filter(group => group.mode === 'exact-image').length, summaries, checks };
await writeFile(new URL('./asset-plan-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, slots: result.slots, groups: result.groups, maskGroups: result.maskGroups, exactImageGroups: result.exactImageGroups, failures: checks.filter(row => !row.pass) }, null, 2));
