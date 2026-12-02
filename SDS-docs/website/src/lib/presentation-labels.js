export function mergePresentationLabels(existing, incoming) {
  const conflicts = Object.keys(incoming).filter(id => Object.hasOwn(existing, id) && existing[id] !== incoming[id]);
  if (conflicts.length) throw new Error(`Conflicting presentation labels: ${conflicts.length}; existing labels were preserved.`);
  return { ...existing, ...incoming };
}

export function assertRequiredPresentationLabels(labels, required) {
  const missing = required.filter(id => !Object.hasOwn(labels, id));
  if (missing.length) throw new Error(`Presentation overlay lost ${missing.length} required mappings. Merge incoming labels; do not replace the existing overlay.`);
  if (Object.values(labels).some(label => typeof label !== 'string' || !label.trim())) throw new Error('Presentation labels must be nonempty strings.');
}
