# Date Picker source freeze — 03/12/2026

Identity gate passed as `info@smartads.tech` before the first file read. Only the assigned SmartAds Design System file and Date Picker subtree were read; no Figma edits or Plugin API scripts were used.

- `inventory.json`: all 35 source variants, names, groups and original bounds.
- `coverage.json`: each variant points to its high-fidelity context and screenshot. Calendar cells share the full 14-variant set context; panels and triggers each have individual context. Root context is sparse and is inventory evidence only.
- `design/*.json`: original tool responses; `.txt` extracts all text unchanged; `.png` decodes inline screenshots. Screenshot images are reference targets, not implementation assets.
- `root-screenshot-1.png`: overview screenshot, all three groups.
- `asset-map.json`: context constants map to exact local SVG bytes with root dimensions and SHA-256. Twenty-nine URL references resolve to five unique byte hashes; byte-identical reuse is safe. Figma icon rotations/layout remain defined by their design slots.
- `token-contract.json`: code-visible token names matched exactly (case normalized, export escape removed) to the existing token snapshot; `use=approved-token` means existing gate A/B, not new user approval. Gate E or absent snapshot entries use verified source literal values. `used-variable-definitions.json` is live values bound within the assigned subtree, not a full-file export or variable-identity/binding dump.
- `read-dispatch-log.jsonl`: 28 sequential calls including whoami/session, minimum dispatch gap 7505ms. Every batch has at most eight calls; no Figma errors, retries or mass node queues occurred.

Implementation contract: native HTML/CSS/JavaScript, Light product only, shared docs wrapper, local SVG bytes and Public Sans; normal build uses durable data under website and does not read this task folder. Website Builder owns durable data, native renderer and QA of callsite geometry. Dimensions of root frames do not clip overflowing open panels. PC/Mobile are source variants, not a verified responsive breakpoint.

Preserve each static source specimen. Trigger label, footer values and selected calendar endpoints differ: `01/10/2023 - 31/10/2024`; `26/10/2024` → `04/11/2024`; day 30 → 5. Runtime selection, shortcut math, validation and keyboard policy are documented implementation behavior, not verified product policy. November 2024's five-week Sunday-first grid beginning October 27 is valid; it is not itself an anomaly.

Component article: `SDS-docs/content/pages/components/date-picker.md`. Source freeze is not a build/runtime/UI PASS; Website Builder and independent QA report those separately.

Additional static specimen mismatch confirmed from cached `design/1537-10455.txt`: the left heading is October 2024 (line64), but its numeric grid starts 27,28,29,30,31,1,2 and ends30, matching the November numeric layout also used under the right November 2024 heading (line203; grid starts line255). Preserve this mixed heading/grid specimen in static catalog and initial source display; do not substitute a real October grid. Runtime navigation may compute a calendar consistent with its displayed month as documented example behavior. This finding concerns the left October heading paired with November numbers; the November five-week Sunday-first grid itself remains valid.
