import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const source = await read(process.argv[2] || '../out/button-source.partial.json'), boundaries = await read('../source/asset-boundaries.json');
const proof = await read('../source/asset-slots-proof.json'), plan = await read('../source/asset-plan.json'), browser = await read('./asset-browser-certificates.json');
const checks = [], allNodes = new Map(), inputNodes = new Map(), families = new Map();
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
for (const family of ['main', 'state']) {
  const raw = await read(`../source/decoded/${family}.json`), input = source.families.find(row => row.id === family);
  check(`${family} raw source dictionaries preserved`, input && JSON.stringify({ ...input, id: undefined }) === JSON.stringify(raw));
  const children = raw.nodes.map(() => []);
  raw.nodes.forEach((row, index) => { if (row[1] >= 0) children[row[1]].push(index); });
  const style = index => Object.fromEntries(raw.styles[raw.nodes[index][4]].reduce((pairs, value, i, array) => { if (!(i % 2)) pairs.push([raw.fields[value], raw.values[array[i + 1]]]); return pairs; }, []));
  raw.nodes.forEach((row, index) => allNodes.set(row[0], { family, id: row[0], children: children[index].map(i => raw.nodes[i][0]), style: style(index) }));
  families.set(family, raw);
}
const subtree = id => { const node = allNodes.get(id); return node ? [id, ...node.children.flatMap(subtree)] : []; };
const slots = new Map(source.assetSlots.map(row => [row.nodeId, row])), boundaryRows = new Map(boundaries.slots.map(row => [row.nodeId, row]));
check('all actual slots mapped exactly once', slots.size === proof.length && source.assetSlots.length === proof.length && boundaryRows.size === proof.length && boundaries.slots.length === proof.length && proof.every(row => slots.has(row.nodeId) && boundaryRows.has(row.nodeId)));
const failures = [], controlCounts = { rootReferenceNodes: 0, descendantReferenceNodes: 0, droppedDescendantReferences: 0 }, wrapperCases = [];
for (const expected of proof) {
  const row = slots.get(expected.nodeId), boundary = boundaryRows.get(expected.nodeId), node = allNodes.get(expected.nodeId);
  const group = plan.groups.find(group => group.slotIds.includes(expected.nodeId));
  const rootRefs = node.style.componentPropertyReferences || {};
  const descendantRefs = subtree(expected.nodeId).slice(1).filter(id => Object.keys(allNodes.get(id).style.componentPropertyReferences || {}).length);
  const target = row.renderTargetNodeId, pruned = subtree(target);
  const dropped = pruned.slice(1).filter(id => Object.keys(allNodes.get(id).style.componentPropertyReferences || {}).length);
  if (Object.keys(rootRefs).length) controlCounts.rootReferenceNodes++;
  controlCounts.descendantReferenceNodes += descendantRefs.length; controlCounts.droppedDescendantReferences += dropped.length;
  const expectedTarget = expected.nodeId === '12929:15964' ? 'I12929:15964;1:8226' : expected.nodeId;
  const exact = row && boundary && group && row.assetId === group.id && row.groupSignature === group.signature && target === expectedTarget && boundary.renderTargetNodeId === target && JSON.stringify(row.propertyReferences) === JSON.stringify(rootRefs) && JSON.stringify(boundary.rootReferences) === JSON.stringify(rootRefs) && JSON.stringify(row.prunedNodeIds) === JSON.stringify(pruned) && !descendantRefs.length && !dropped.length && !boundary.descendantReferences.length && !boundary.prunedControlReferences.length;
  if (!exact) failures.push(expected.nodeId);
  if (expected.nodeId === '12929:15964') {
    const nativeRootKept = !pruned.includes(expected.nodeId) && boundary.wrapperPaintOwner === expected.nodeId && boundary.wholeNodeEquivalent === false && row.sourceWholeNodeEquivalent === false && rootRefs.visible === 'Icon right ->#12934:2452';
    const actualStroke = node.style.strokes.filter(paint => paint.visible !== false);
    check('rare outer wrapper retains stroke and Boolean visibility', nativeRootKept && actualStroke.length === 1, { nativeRootKept, sourceRootId: expected.nodeId, imageTarget: target, visibility: rootRefs.visible, strokeWeight: node.style.strokeWeight, strokeAlign: node.style.strokeAlign, strokes: actualStroke });
    wrapperCases.push({ sourceRootId: expected.nodeId, renderTargetNodeId: target, nativeObligation: 'Render wrapper stroke and visibility exactly once; asset replaces descendant GROUP only.' });
  }
}
check('all drawing boundaries preserve raw control references', !failures.length && controlCounts.descendantReferenceNodes === 0 && controlCounts.droppedDescendantReferences === 0, { failures, ...controlCounts });
check('maker summary matches independent counts', boundaries.slotCount === proof.length && boundaries.descendantControlReferenceCount === controlCounts.descendantReferenceNodes && boundaries.prunedControlReferenceCount === controlCounts.droppedDescendantReferences);
const fonts = [];
for (const font of source.fonts) {
  const bytes = await readFile(new URL(`../out/${font.file}`, import.meta.url)), license = await readFile(new URL(`../out/${font.licenseFile}`, import.meta.url), 'utf8');
  const digest = createHash('sha256').update(bytes).digest('hex');
  const reference = await readFile(new URL(`../../../../SDS-docs/website/public${font.publicPath}`, import.meta.url));
  const pass = digest === font.sha256 && bytes.equals(reference) && /SIL OPEN FONT LICENSE/i.test(license) && font.family === 'Public Sans' && font.weight === 600 && font.style === 'normal';
  fonts.push({ family: font.family, weight: font.weight, format: font.format, sha256: digest, byteLength: bytes.length, licensePresent: !!license.length, pass });
}
check('standalone font files/provenance/license are delivered unchanged', fonts.length > 0 && fonts.every(row => row.pass), fonts);
const boundaryPass = checks.every(row => row.pass);
const groups = plan.groups.map(group => ({ groupId: group.id, sourceProofId: group.signature, drawingBoundaryVerified: boundaryPass && !group.slotIds.some(id => failures.includes(id)), browserVerified: browser.groups.find(row => row.groupId === group.id)?.status === 'passed', sourceSlotCount: group.slotIds.length, nativeObligation: group.id === 'asset-28' ? wrapperCases[0].nativeObligation : 'Keep each render-target node control wrapper; replace its drawing only.' }));
const result = { checkedAt: new Date().toISOString(), verdict: boundaryPass ? 'PASS' : 'FAIL', scope: 'Source/input drawing-boundary and delivered font-file checks; renderer Boolean behavior/stroke count and standalone font loading remain separate tests', slotCount: slots.size, controlCounts, wrapperCases, fonts, groups, checks };
await writeFile(new URL('./asset-boundary-certificates.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, slots: slots.size, controls: controlCounts, boundaryAndBrowserGroups: groups.filter(row => row.drawingBoundaryVerified && row.browserVerified).length, failures: checks.filter(row => !row.pass) }, null, 2));
