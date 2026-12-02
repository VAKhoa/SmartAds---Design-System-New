// Provenance-only analysis. Instrument a local in-memory compiler copy to
// expose selector -> source node metadata; assert its output is unchanged.
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const task = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repo = resolve(task, '../../..');
const readJSON = async file => JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const moduleFile = resolve(repo, 'SDS-docs/website/src/lib/button-component.js');
const moduleBytes = await fs.readFile(moduleFile);
const sourceFile = resolve(task, '../2026-11-button-component/out/button-source.json');
const source = await readJSON(sourceFile);
const overlay = await readJSON(resolve(task, 'source/button-recipes.json'));
const scan = await readJSON(resolve(task, 'source/token-scan.json'));
const handoff = await readJSON(resolve(task, 'out/native-handoff-check.json'));
if (sha(moduleBytes) !== handoff.canonicalModuleSha256) throw new Error('Handoff/compiler mismatch');
if (sha(await fs.readFile(sourceFile)) !== handoff.sourceSha256) throw new Error('Full source mismatch');

const hooks = [
  ['const bindingTrace = [];', 'const bindingTrace = []; const auditTrace = [];'],
  ['rules.set(ruleSelector, boxCss(', 'auditTrace.push({ selector: ruleSelector, nodeId: node.id, kind: "box" }); rules.set(ruleSelector, boxCss('],
  ['const image = `url(${JSON.stringify(asset.publicPath)})`;', 'auditTrace.push({ selector: view ? `${ruleSelector}::before` : `.${maskClass}`, nodeId: node.id, kind: "mask", slotNodeId: slot.nodeId, binding: slot.binding || null }); const image = `url(${JSON.stringify(asset.publicPath)})`;'],
  ['bindings: bindingTrace };', 'bindings: bindingTrace, auditTrace };'],
];
let instrumented = moduleBytes.toString('utf8');
for (const [before, after] of hooks) {
  if (instrumented.split(before).length !== 2) throw new Error(`Instrumentation hook is not unique: ${before}`);
  instrumented = instrumented.replace(before, after);
}
const original = await import(pathToFileURL(moduleFile));
const audited = await import(`data:text/javascript;base64,${Buffer.from(instrumented).toString('base64')}`);
const originalRenderer = original.createButtonRenderer(source);
const auditedRenderer = audited.createButtonRenderer(source);
const recipeItems = [...overlay.examples.flatMap(example => example.items), ...overlay.guidelines.do, ...overlay.guidelines.dont];
const outputs = [], traces = [], parity = [], renderBindings = [];
for (const [index, item] of recipeItems.entries()) {
  const reference = originalRenderer.render(item.id, item);
  const result = auditedRenderer.render(item.id, item);
  if (reference.html !== result.html || reference.css !== result.css || reference.js !== result.js) throw new Error('Instrumentation changed native output');
  parity.push({ recipeIndex: index, variantId: item.id, htmlSha256: sha(result.html), cssSha256: sha(result.css), identical: true });
  outputs.push(result);
  traces.push(...result.auditTrace.map(trace => ({ ...trace, recipeIndex: index })));
  renderBindings.push({ recipeIndex: index, variantId: item.id, bindings: reference.bindings });
}
const unionCSS = [...new Set(outputs.flatMap(result => result.css.split('\n')))].join('\n');
const cssBytes = await fs.readFile(resolve(task, 'out/native/button.css'));
if (unionCSS !== cssBytes.toString('utf8')) throw new Error('Trace render CSS union differs from current handoff');
const cssLines = unionCSS.split(/\r?\n/);

const variants = new Map(source.variants.map(variant => [variant.id, variant]));
const variables = new Map(source.variables.map(variable => [variable.id, variable]));
const slots = new Map(source.assetSlots.map(slot => [slot.renderTargetNodeId || slot.nodeId, slot]));
const nodes = new Map();
for (const family of source.families) {
  const data = family.data || family;
  const roots = new Map(data.variants.map(variant => [variant[2], variant[0]]));
  const styles = data.styles.map(row => Object.fromEntries(Array.from({ length: row.length / 2 }, (_, index) => [data.fields[row[index * 2]], data.values[row[index * 2 + 1]]])));
  const owners = [];
  data.nodes.forEach((row, index) => {
    const variantId = roots.get(index) || owners[row[1]];
    owners[index] = variantId;
    nodes.set(row[0], { nodeId: row[0], parentId: row[1] < 0 ? null : data.nodes[row[1]][0], familyId: family.id, styleIndex: row[4], variantId, state: variants.get(variantId)?.props.State, type: data.values[row[2]], name: data.values[row[3]], style: styles[row[4]] });
  });
}
const aliases = value => {
  const found = [];
  const visit = object => {
    if (!object || typeof object !== 'object') return;
    if (object.type === 'VARIABLE_ALIAS' && object.id) found.push(object.id);
    else Object.values(object).forEach(visit);
  };
  visit(value);
  return [...new Set(found)];
};
const variableInfo = id => {
  const variable = variables.get(id);
  return variable ? { id, name: variable.name, gate: variable.gate, cssName: variable.cssName, resolvedLight: variable.resolvedLight } : { id, gate: 'NOT_FOUND' };
};
const nodeInfo = node => ({ nodeId: node.nodeId, parentId: node.parentId, variantId: node.variantId, state: node.state, familyId: node.familyId, styleIndex: node.styleIndex, type: node.type, name: node.name });
const hex = color => {
  if (!color) return null;
  const component = value => Math.round(Math.max(0, Math.min(1, value)) * 255).toString(16).padStart(2, '0');
  const alpha = color.a ?? 1;
  return `#${component(color.r)}${component(color.g)}${component(color.b)}${alpha === 1 ? '' : component(alpha)}`;
};
const paintCandidate = (paint, fallback, role) => ({ role, observed: { ...paint.color, a: paint.opacity ?? paint.color?.a ?? 1 }, bindingIds: aliases(paint.boundVariables?.color || fallback) });
const candidates = (trace, finding) => {
  const node = nodes.get(trace.nodeId);
  if (!node) throw new Error(`Trace node absent from immutable raw forest: ${trace.nodeId}`);
  const style = node.style;
  const property = finding.detail.split(':')[0];
  let result = [];
  if (trace.kind === 'mask') {
    const slot = slots.get(node.nodeId);
    result = [{ role: 'asset-mask-color', observed: slot.color, bindingIds: aliases(slot.binding), assetId: slot.assetId, proofId: slot.proofId, slotNodeId: slot.nodeId }];
  } else if (property === 'font-size') result = [{ role: 'fontSize', observed: style.fontSize, bindingIds: aliases(style.boundVariables?.fontSize) }];
  else if (property === 'color' || property === 'background-color') result = (style.fills || []).filter(paint => paint.visible !== false).map(paint => paintCandidate(paint, style.boundVariables?.fills?.[0], 'fill'));
  else if (property === 'box-shadow' || property.startsWith('border')) {
    result = (style.strokes || []).filter(paint => paint.visible !== false).map(paint => paintCandidate(paint, style.boundVariables?.strokes?.[0], 'stroke'));
    result.push(...(style.effects || []).filter(effect => effect.visible !== false).map(effect => ({ role: 'effect', observed: effect.color, bindingIds: aliases(effect.boundVariables?.color), effectType: effect.type })));
  }
  const matching = result.filter(candidate => typeof finding.value === 'number' ? candidate.observed === finding.value : hex(candidate.observed) === finding.value.toLowerCase());
  return matching.map(candidate => ({ ...nodeInfo(node), selector: trace.selector, property, ...candidate, variables: candidate.bindingIds.map(variableInfo), gates: candidate.bindingIds.length ? candidate.bindingIds.map(id => variableInfo(id).gate) : ['UNBOUND'] }));
};
const unique = rows => [...new Map(rows.map(row => [JSON.stringify(row), row])).values()];
const decisions = scan.findings.map((finding, index) => {
  const row = { findingIndex: index, ...finding };
  if (finding.file.endsWith('button.css')) {
    const line = cssLines[finding.line - 1];
    row.cssLineSha256 = sha(line);
    const declaration = finding.detail.match(/^(--sa-[\w-]+):/);
    if (declaration) {
      row.category = 'A_B_DECLARATION';
      row.variables = source.variables.filter(variable => variable.cssName === declaration[1]).map(variable => variableInfo(variable.id));
      row.nodeConsumers = unique(traces.map(trace => nodes.get(trace.nodeId)).filter(node => aliases([node.style, slots.get(node.nodeId)?.binding]).some(id => row.variables.some(variable => variable.id === id))).map(nodeInfo));
      row.mappingComplete = row.variables.length > 0 && row.variables.every(variable => ['A', 'B'].includes(variable.gate)) && row.nodeConsumers.length > 0;
    } else {
      row.category = 'OBSERVED_NODE_VALUE';
      row.selector = line.slice(0, line.indexOf('{'));
      const matchingTraces = traces.filter(trace => trace.selector === row.selector);
      row.sources = unique(matchingTraces.flatMap(trace => candidates(trace, finding)));
      row.mappingComplete = row.sources.length > 0;
    }
  } else if (finding.file.endsWith('demo.css')) { row.category = 'DEMO_HOST'; row.mappingComplete = true; }
  else if (finding.file.endsWith('button-component.js') && finding.value === '#NaNNaNff') { row.category = 'PARSER_FALSE_POSITIVE'; row.mappingComplete = true; }
  else { row.category = 'UNMAPPED'; row.mappingComplete = false; }
  return row;
});
const counts = decisions.reduce((counts, row) => ({ ...counts, [row.category]: (counts[row.category] || 0) + 1 }), {});
const fallbackGates = decisions.filter(row => row.category === 'OBSERVED_NODE_VALUE').reduce((counts, row) => {
  for (const gate of new Set(row.sources.flatMap(source => source.gates))) counts[gate] = (counts[gate] || 0) + 1;
  return counts;
}, {});
const report = {
  status: 'SOURCE-MAPPING-READY-REQUIRES-INDEPENDENT-REVIEW', checkedAt: new Date().toISOString(),
  sourceSha256: handoff.sourceSha256, canonicalModuleSha256: sha(moduleBytes), cssSha256: sha(cssBytes), scanSha256: sha(await fs.readFile(resolve(task, 'source/token-scan.json'))),
  scannerSummary: scan.summary, counts, fallbackGates, allMapped: decisions.every(row => row.mappingComplete),
  instrumentation: { scope: 'In-memory metadata-only compiler clone; no canonical file or native output mutation', hooks, htmlCssJsParity: parity, unionCssByteIdentical: true },
  limitations: ['Mapping is not independent signoff or zero-findings acceptance.', 'Snapshot02/11 scanner suggestions do not replace dated Figma bindings/gates.', 'A/B declarations bootstrap scoped Light dependencies; E/NOT_FOUND/UNBOUND literals remain observed source evidence.'],
  decisions, renderBindings,
};
await fs.writeFile(resolve(task, 'source/token-findings-mapping.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ status: report.status, counts, fallbackGates, allMapped: report.allMapped, unmapped: decisions.filter(row => !row.mappingComplete).map(row => ({ index: row.findingIndex, line: row.line, detail: row.detail, selector: row.selector })) }));
