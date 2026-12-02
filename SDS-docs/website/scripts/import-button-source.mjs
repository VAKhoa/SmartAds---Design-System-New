// Explicit one-time import of reviewed native handoff. Normal builds only read
// the permanent website input; they never depend on a workspace task directory.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createButtonRenderer } from '../src/lib/button-component.js';

const website = fileURLToPath(new URL('../', import.meta.url));
const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/import-button-source.mjs <reviewed button-source.json>');
const sourcePath = resolve(input);
const raw = readFileSync(sourcePath);
const source = JSON.parse(raw.toString('utf8'));
if (source.fileKey !== 'cRZ5kIi4kD6j9lh1dbh5mh') throw new Error('Unexpected Figma file key');
if (!Array.isArray(source.variants) || !source.variants.length || !Array.isArray(source.families) || !source.families.length) throw new Error('Missing exact variant inventory or node-value families');
const ids = new Set();
for (const variant of source.variants) {
  if (!variant.id || ids.has(variant.id) || !variant.props || !Number.isFinite(variant.width) || !Number.isFinite(variant.height)) throw new Error(`Invalid or duplicate variant: ${variant.id}`);
  ids.add(variant.id);
}
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const publicRoot = resolve(website, 'public');
function dependencyFile(asset, prefix) {
  if (!asset.file || !asset.publicPath?.startsWith(prefix) || !/^[a-f0-9]{64}$/.test(asset.sha256 || '')) throw new Error(`Dependency needs file, SHA256 and ${prefix} publicPath`);
  const dependencyRoot = resolve(publicRoot, `.${prefix}`);
  const origin = resolve(dirname(sourcePath), asset.file);
  const originRelative = relative(dirname(sourcePath), origin);
  if (originRelative === '..' || originRelative.startsWith(`..${sep}`) || isAbsolute(originRelative)) throw new Error('Dependency file escapes manifest directory');
  const target = resolve(publicRoot, `.${asset.publicPath}`);
  const destination = relative(dependencyRoot, target);
  if (destination === '..' || destination.startsWith(`..${sep}`) || isAbsolute(destination) || !destination) throw new Error('Dependency path escapes assigned directory');
  const bytes = readFileSync(origin);
  if (!bytes.length || sha256(bytes) !== asset.sha256) throw new Error(`Empty dependency or hash mismatch: ${asset.file}`);
  if (prefix === '/fonts/public-sans/' && existsSync(target) && sha256(readFileSync(target)) !== asset.sha256) throw new Error('Button import would replace a different existing Public Sans file');
  return { origin, target, sha256: sha256(bytes), publicPath: asset.publicPath };
}
const pendingAssets = (source.assets || []).map(asset => dependencyFile(asset, '/figma/button/'));
const pendingFonts = (source.fonts || []).map(font => dependencyFile(font, '/fonts/public-sans/'));
const renderer = createButtonRenderer(source);
const checked = new Set();
const consumedCssNames = new Set();
const allowedCssNames = new Set((source.variables || []).filter(variable => ['A', 'B'].includes(variable.gate)).map(variable => variable.cssName));
let nativeGroups = 0;
for (const variant of source.variants) {
  if (checked.has(variant.id)) continue;
  const rendered = renderer.render(variant.id);
  for (const peer of renderer.statePeers(variant.id)) checked.add(peer.id);
  for (const match of rendered.css.matchAll(/var\((--sa-[\w-]+)/g)) {
    if (!allowedCssNames.has(match[1])) throw new Error(`CSS consumes a token outside A/B: ${match[1]}`);
    consumedCssNames.add(match[1]);
  }
  nativeGroups++;
}
for (const asset of [...pendingAssets, ...pendingFonts]) { mkdirSync(dirname(asset.target), { recursive: true }); if (asset.origin !== asset.target) copyFileSync(asset.origin, asset.target); }
const target = resolve(website, 'src/data/button-source.json');
mkdirSync(dirname(target), { recursive: true });
if (sourcePath !== target) copyFileSync(sourcePath, target);
if (!existsSync(target) || sha256(readFileSync(target)) !== sha256(raw)) throw new Error('Imported manifest differs from handoff');
writeFileSync(resolve(website, 'src/data/button-import.json'), JSON.stringify({ sourceSha256: sha256(raw), sourceDate: source.sourceDate, sourceNodes: source.sourceNodes, variants: ids.size, nodeCount: renderer.nodeCount, checkedNativeGroups: nativeGroups, consumedCssNames: [...consumedCssNames].sort(), assets: pendingAssets.map(({ publicPath, sha256 }) => ({ publicPath, sha256 })), fonts: pendingFonts.map(({ publicPath, sha256 }) => ({ publicPath, sha256 })) }, null, 2) + '\n');
console.log(`Imported ${ids.size} Button variants, ${pendingAssets.length} assets and ${pendingFonts.length} fonts. SHA256 ${sha256(raw)}`);
