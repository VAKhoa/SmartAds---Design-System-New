import { readFileSync, writeFileSync } from 'node:fs';
import { mergePresentationLabels, assertRequiredPresentationLabels } from '../src/lib/presentation-labels.js';

const incomingPath = process.argv[2];
if (!incomingPath) throw new Error('Usage: node scripts/merge-figma-presentation-labels.mjs <incoming-label-map.json>');
const path = new URL('../src/data/figma-presentation-labels.json', import.meta.url);
const existing = JSON.parse(readFileSync(path, 'utf8'));
const incoming = JSON.parse(readFileSync(incomingPath, 'utf8'));
const merged = mergePresentationLabels(existing, incoming);
const baseline = JSON.parse(readFileSync(new URL('../src/data/figma-presentation-required.json', import.meta.url), 'utf8'));
assertRequiredPresentationLabels(merged, baseline.keys);
if (Object.keys(merged).length !== Object.keys(existing).length) writeFileSync(path, JSON.stringify(merged, null, 2) + '\n');
console.log(`Preserved ${Object.keys(existing).length} existing labels; added ${Object.keys(merged).length - Object.keys(existing).length}.`);
