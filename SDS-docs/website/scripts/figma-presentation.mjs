import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createFigmaPresentation, propertyLabel } from '../src/lib/figma-presentation.js';
import { assertRequiredPresentationLabels } from '../src/lib/presentation-labels.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const candidates = new Set();
const known = new Map();
const required = new Set();
const identifier = /^(?:(?:VariableID|VariableCollectionId):[^\s]+|S:[^\s]+|I?\d+:\d+(?:;\d+:\d+)*|[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})$/i;
const add = (id, name, force = false) => {
  if (typeof id !== 'string' || !identifier.test(id)) return;
  if (!known.has(id) || name) known.set(id, propertyLabel(name || (/^Variable/.test(id) ? 'biến Figma' : /^S:/.test(id) ? 'style Figma' : 'mẫu nguồn')));
  if (force || /^(Variable|S:)/.test(id)) required.add(id);
};
function collect(value) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) { value.forEach(collect); return; }
  if (value.id) add(value.id, value.name, Boolean(value.fontName || value.resolvedValues || value.valuesByMode));
  for (const [key, item] of Object.entries(value)) {
    if (/#\d+:\d+$/.test(key)) { known.set(key, propertyLabel(key)); required.add(key); }
    if (/(?:^id$|nodeId$|frameId$|styleId$|variableId$|collectionId$)/i.test(key)) add(item, value.name);
    if (/^(?:sourceNodes|nodeIds|sourceNodeIds)$/.test(key) && Array.isArray(item)) item.forEach(id => add(id));
    collect(item);
  }
  if (value.fields && value.values && value.nodes) {
    for (const row of value.nodes) add(row[0], value.values[row[3]]);
  }
}
function files(directory, extension) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(join(directory, entry.name), extension) : entry.name.endsWith(extension) ? [join(directory, entry.name)] : []);
}
const sourceFiles = [...files(join(root, '../content/pages'), '.md'), ...files(join(root, 'src/components'), '.js'), ...files(join(root, 'src/lib'), '.js')];
for (const file of sourceFiles) {
  const content = readFileSync(file, 'utf8');
  for (const match of content.matchAll(/(?:VariableID:|VariableCollectionId:|S:)?I?\d+:\d+(?:;\d+:\d+)*|S:[\da-f]+,?/g)) candidates.add(match[0]);
  for (const match of content.matchAll(/node-id=(\d+)-(\d+)/g)) add(`${match[1]}:${match[2]}`);
  // Authored source tables explicitly identify their provenance columns.
  for (const block of content.matchAll(/(?:^\|[^\n]+\n){2,}/gm)) {
    const lines = block[0].trim().split('\n');
    const headers = lines[0].split('|');
    const columns = headers.flatMap((header, index) => /\b(?:ID|Node|Set)\b/i.test(header) ? [index] : []);
    for (const line of lines.slice(2)) for (const index of columns) {
      const cell = line.split('|')[index] || '';
      for (const match of cell.matchAll(/`([^`]+)`/g)) add(match[1]);
    }
  }
  for (const match of content.matchAll(/\b(?:node|frame|set|Figma|variant)\s+(?:<code>|`)?(I?\d+:\d+(?:;\d+:\d+)*)/gi)) add(match[1]);
}
for (const file of [...files(join(root, '../variable-figma-export'), '.json'), ...files(join(root, 'src/data'), '.json').filter(file => !file.endsWith('.generated.json')), ...files(join(root, 'public/brand'), '.json')]) collect(JSON.parse(readFileSync(file, 'utf8')));
// Legacy audited node references are not all part of the variable snapshots.
// This explicit, reviewed map comes from their adjacent authored descriptions;
// it never treats an arbitrary colon-delimited number as a Figma identifier.
const supplemental = JSON.parse(readFileSync(join(root, 'src/data/figma-presentation-labels.json'), 'utf8'));
const baseline = JSON.parse(readFileSync(join(root, 'src/data/figma-presentation-required.json'), 'utf8'));
assertRequiredPresentationLabels(supplemental, baseline.keys);
for (const [id, label] of Object.entries(supplemental)) {
  // A reviewed Figma imageHash is an exact provenance key, not a rule for
  // removing arbitrary checksums or HEX values. Only explicit map entries
  // can add these keys; asset bytes and raw source remain untouched.
  if (/^[a-f\d]{40}$/i.test(id)) { known.set(id, label); required.add(id); }
  else add(id, label, true);
}
// Any of the 80 Radio variants can become the selected native snippet. Their
// source hooks and input values need names even when not cited in prose.
const radio = JSON.parse(readFileSync(join(root, 'src/data/radio-figma.json'), 'utf8'));
for (const variant of radio.variants) add(variant.id, variant.name, true);
const { figmaFileKey, fileKey, figma } = JSON.parse(readFileSync(join(root, '../ds.config.json'), 'utf8'));
const registry = Object.fromEntries([...known].filter(([id]) => required.has(id) || candidates.has(id)).sort(([a], [b]) => a.localeCompare(b)));
for (const key of [figmaFileKey, fileKey, figma?.fileKey]) if (key) registry[key] = 'SmartAds Design System';
writeFileSync(join(root, 'src/data/figma-identifiers.generated.json'), JSON.stringify(registry) + '\n');
// Group's native CSS includes terse audit comments without a prose marker.
// Build an exact display-comment map from that component's typed inventories;
// the two related helper references are explicitly labelled in those comments.
const groupIds = new Set();
function groupReferences(value) {
  if (!value || typeof value !== 'object') return;
  for (const [key, item] of Object.entries(value)) {
    if (/^(?:id|nodeId|setId|root|sourceId|frameId|componentId|parentId)$/.test(key) && typeof item === 'string' && /^\d+:\d+$/.test(item)) groupIds.add(item);
    if (/^\d+:\d+$/.test(key)) groupIds.add(key);
    groupReferences(item);
  }
}
for (const file of ['inventory.json', 'verification-status.json']) groupReferences(JSON.parse(readFileSync(join(root, 'src/lib/button-group', file), 'utf8')));
const commentMap = {};
for (const file of ['button-group.css', 'button-slot.css']) {
  const css = readFileSync(join(root, 'src/lib/button-group/native', file), 'utf8').replace(/\r\n/g, '\n');
  for (const [comment] of css.matchAll(/\/\*[\s\S]*?\*\//g)) {
    const helpers = [...comment.matchAll(/(?:_tooltips\s+|literal theo\s+|asset\s+)(\d+:\d+)/g)].map(match => match[1]);
    const measuredNode = comment.match(/^\/\*\s*(\d+:\d+):\s*\d+(?:\.\d+)?[×x]\d+(?:\.\d+)?/);
    if (measuredNode) helpers.push(measuredNode[1]);
    const projected = comment.replace(/\b\d+:\d+\b/g, id => (groupIds.has(id) || helpers.includes(id)) && registry[id] ? registry[id] : id);
    if (projected !== comment) commentMap[comment] = projected;
  }
}
writeFileSync(join(root, 'src/data/figma-code-comments.generated.json'), JSON.stringify({ 'button-group': commentMap }) + '\n');
export const presentation = createFigmaPresentation(registry);
