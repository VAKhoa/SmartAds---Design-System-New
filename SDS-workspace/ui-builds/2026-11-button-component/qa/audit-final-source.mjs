import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const bytes = await readFile(new URL('../out/button-source.json', import.meta.url)), source = JSON.parse(bytes);
const inventory = await read('../source/inventory.json'), browser = await read('./asset-browser-certificates.json'), boundary = await read('./asset-boundary-certificates.json');
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const sha256 = sha(bytes);
check('final manifest hash checkpoint', sha256 === 'a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580', sha256);
check('source identity and dates retained', source.fileKey === inventory.fileKey && JSON.stringify(source.sourceNodes) === JSON.stringify(inventory.roots.map(row => row.id)) && source.sourceDate === inventory.sourceDate, source.sourceReadDates);
check('all actual variants/properties/geometry retained', JSON.stringify(source.variants) === JSON.stringify(inventory.variants));
const groups = new Map(browser.groups.map(row => [row.groupId, row])), boundaries = new Map(boundary.groups.map(row => [row.groupId, row]));
const assets = new Map(source.assets.map(row => [row.id, row])), proofs = new Map(source.assetProofs.map(row => [row.assetId, row]));
check('38 unique SVG assets and proofs only', assets.size === 38 && proofs.size === 38 && source.assets.length === 38 && source.assetProofs.length === 38 && source.assets.every(row => /\.svg$/.test(row.file) && row.publicPath.startsWith('/figma/button/')));
const failures = [];
for (const [id, asset] of assets) {
  const bytes = await readFile(new URL(`../out/${asset.file}`, import.meta.url)), proof = proofs.get(id), cert = groups.get(id), drawing = boundaries.get(id);
  if (!bytes.length || sha(bytes) !== asset.sha256 || !proof || proof.status !== 'approved' || proof.browserVerified !== true || proof.drawingBoundaryVerified !== true || !cert || cert.status !== 'passed' || cert.svgSha256 !== asset.sha256 || proof.svgSha256 !== asset.sha256 || !drawing?.drawingBoundaryVerified || cert.sourceProofId !== drawing.sourceProofId || proof.width !== cert.width || proof.height !== cert.height || JSON.stringify(proof.slotIds) !== JSON.stringify(cert.slotIds)) failures.push(id);
}
check('every final asset/proof binds exact browser and drawing evidence', !failures.length, failures);
check('all direct binding records retained', source.variables.length === 81 && source.variables.filter(row => row.cssConsumptionAllowed).length === 57 && source.variables.filter(row => !row.cssConsumptionAllowed).every(row => row.cssValue === null));
check('all layout and slot records retained', source.layoutSupplement.length === 5935 && source.assetSlots.length === 3800 && new Set(source.assetSlots.map(row => row.nodeId)).size === 3800 && source.assetSlots.every(row => assets.has(row.assetId) && row.proofId === proofs.get(row.assetId).id));
check('no PNG candidate ships', source.assets.every(row => row.format !== 'png' && !/\.png$/i.test(row.file)));
const result = { checkedAt: new Date().toISOString(), verdict: checks.every(row => row.pass) ? 'PASS' : 'FAIL', sha256, scope: 'Final source input only. Canonical renderer, native handoff and docs UI still require implementation verification.', checks };
await writeFile(new URL('./final-source-check.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ verdict: result.verdict, sha256, failures: checks.filter(row => !row.pass) }, null, 2));
