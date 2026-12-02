# Independent Button verification

Verifier: Rules/UI QA/Tokens read-only. Source checkpoint date: 2026-11-27; resumed 2026-11-30; final targeted closure 2026-12-01.
Scope: Figma file `cRZ5kIi4kD6j9lh1dbh5mh`, selected subtrees `11662:25211`, `11662:25957`, Button native handoff and docs route. Implementation and source artifacts are read-only to this verifier. Reports/scripts/evidence stay in this directory.

## Gates

- [x] Gate 1A inventory: 3,045 exact unique metadata IDs/dimensions and actual property tuples across four sets; 11 independent checks PASS in `inventory-check.json`.
- [x] Source gates PASS 30/11: authenticated evidence, actual IDs/properties, full geometry/text/paint data, Light alias provenance and all 38 SVG groups/3,800 drawing slots. Source dates are retained; no invented Cartesian variants or Dark product theme. Native consumption remains a separate gate.
- [x] Native READY: standalone HTML/CSS/JS parity with docs preview and copy; exact source variants remain reachable through filters/paging; every used asset is nonempty, exact-slot geometry and local/inline rather than remote Figma runtime.
- [x] UI: six approved blocks, original SourceFileLinks, source details retained, no API/metadata strip; no in-body TOC — right-column “On this page” (`PageToc`, auto-generated) per “Mục lục trang (On this page)” in `website-ui-rules.md`, approved 27/11/2026; native keyboard/focus/disabled/state behavior, copy and tabs, multiple instances.
- [x] UI viewport passes separately at 320/390/768/1440/1920 in Light/Dark docs. Check 960/1280 if shared layout changes. Product stays Light; internal scroll retains source origin/end and no document overflow.
- [x] Rule/tokens: source naming via css-name.mjs, verified token mapping, no deleted/deprecated products or docs token leakage; source unbound values reported to Designer rather than normalized. Source/README/guides/Knowledge reconciliation checked after makers READY.
- [x] Related regression and build evidence only; no unrelated full-site QA repetition.
- [x] Resume source boundaries: asset-slot Boolean descendant proof; root stroke at `12929:15964` belongs exactly once to SVG or CSS; three Auto Layout flags are preserved; every mask group has actual SVG/hash/intrinsic/viewBox/render proof and every slot has a source mapping. Verify standalone native font/assets, 608 five-state groups plus five helpers, all 3,045 source variants reachable through paging of at most 24.

Current PageToc gate: right column only at ≥1280px when ≥2 H2/H3 headings exist; no body/mobile TOC. Preserve user Header Search/PageToc changes.

## Protocol

Do not reread Figma/OAuth while Source Handler collects evidence. Consume supplied evidence only after READY and request exact missing selected-node details if necessary. Max two maker fix rounds total per Agent Core rule; further issues go to Core. Existing dirty files are preserved and are not attributed to Button. Pending maker work is not a final UNVERIFIED/FAIL finding.

## Reuse

QA skill: `skills-source/ui-qa-figma-vs-code/SKILL.md`; computed extraction and compare scripts from that skill. Playwright available in website node_modules; existing config uses Chrome, isolated static preview on 4322. Existing ComponentReference/CodeSnippetTabs tests show source-parity and iframe inspection patterns; verifier-owned additions stay here.

