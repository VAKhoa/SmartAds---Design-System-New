# Button interaction/text-slot diagnosis — 01/12/2026

Source: verified `2026-11-button-component/out/button-source.json`, SHA `a489e225f4ed212b41c8e7021ff5ee9fccd3e2d1414ff61f8a35ce5589341580`; Figma values27/11, supplement30/11. No live Figma reads or source normalization in this task.

## Exact source layout

`source/recipe-layout.json` contains the three recipe bases and their actual state peers, decoded from the existing dictionaries.

- Primary4772:61266 and Ghost Border4919:8352: root130×48px, horizontal HUG/AUTO, left/right padding12px, itemSpacing0.
- Label frame58×19px: horizontal HUG/AUTO, left/right padding8px. TEXT42×19px, original characters `Label`, `WIDTH_AND_HEIGHT`/HUG, Public Sans600 at16px/120%.
- Icon-only4900:2858:40×40px,20px glyph with10px padding. Do not add a text slot to icon-only.
- Recipe4919:8352 is **Ghost Border**, not Secondary Gray. Earlier handoff/Knowledge prose used the wrong human name; immutable source/ID/styles were always Ghost Border. Correct prose attribution without changing variant data.

The visible text inset for a no-icon text recipe is12+8=20px on each side. When hiding icons/replacing `Label`, keep source padding/gap and let original HUG/AUTO containers and auto-resizing TEXT respond to content. Keeping the original42px text box makes shorter words leave extra space on the right; reducing source padding would hide this bug.

## Reproduction and earlier QA limit

Verifier reproduced at748px (`qa/dynamic-before.json`): one native button root, but multiple visible state faces when hover/press/Space overlap. The old b0 renderer stores peers as separate `.sa-button-frame` content trees. Its state-specific show selector has specificity(0,5,0), above the generic competing-state hide selector(0,4,0); overlapping pseudo states can leave multiple faces visible. This is a derived CSS-cascade explanation, not a Figma design rule.

Verifier `qa/geometry-before.json` measured label ink insets: Lưu20/32.3px, Hủy20/31.5px, Don't OK20/38.8px. Original outer/inner padding is symmetric; the wrong fixed text-box width accounts for the excess. Source Handler supplied local source fields, Verifier supplied runtime measurements.

Earlier3045-scene computed PASS proved static source geometry within its tolerances. It did not prove one logical visible content tree under overlapping hover/focus/press, nor auto-width after shorter/longer text-slot and Boolean overrides. Earlier native/UI acceptance retained its stated coverage, but missed these regressions; do not describe it as exhaustive interaction verification.

## Content contract

`source/button-recipes.json` is a documentation overlay. The immutable full Figma source, assets, variant IDs, bindings and static source matrix remain separate. Both Do/Don't use the same illustrative edited-form context: Do `Lưu thay đổi`, Don't `OK`, with an explanation of what each label communicates. Lưu/Hủy and icon-only remain generic examples, not approved SmartAds workflows. Builder consumes this overlay and owns runtime auto-width/single-content algorithms; Source Handler uses that same canonical module for native handoff once stable.

## Generated handoff checkpoint

New task `out/native/` was generated using explicit stable canonical SHA `66b20743b9fbe935e31f9470ead853d34120f3497f203999754aaa4acd98d229`. Recipe overlay SHA `8e002e202a6255e38e70518d8193507d002c9c6561e638fdd5051cfb23d76413`; immutable full source remains `a489…1580`. The new handoff contains five actual recipe buttons and requires exactly one `.sa-button-content` tree per rendered item; it has no forced static-state attribute or JavaScript dependency. Matrix source trees remain separate.

HTML3,719 bytes SHA `e180dc4c2e6472ea8fc5ec3e0540ba5599898e54256538e44706c43d222d977e`; CSS58,020 bytes SHA `28c21ea55d6795ee59b14bcd1f7ef8b07fa6f2d159f9fde1444dadccaa73c27a`. Forty exact dependencies (38 SVG files, Public Sans600 and OFL) were copied and hashed. Serve `out` as HTTP root, open `/native/`; preserve root asset/font paths.

Current `source/token-scan.json` runs the unchanged workspace checker against this new output: exit1,68 findings/5 files,0 allowlist. Counts are61 product CSS HARDCODED occurrences +6 demo host HARDCODED +1 compiler rgba-template parser false positive (`#NaNNaNff` is not rendered CSS). Verifier independently classified all68 as `ACCEPTED_WITH_DISCLOSED_FINDINGS`:15 A/B dependency declarations +46 observed literals (31E,10NOT_FOUND,5UNBOUND) +6 host +1 parser false positive; see `qa/token-review.json`/`.md`. The old50 findings were for a different49.5KB bundle and remain historical; no claim of a clean token scan is made.

Stable66b2 additionally canonicalizes semantically empty options and key ordering so equivalent copy/preview options share the CSS namespace. The earlier2ab4 renderer/report/token scan are preserved in `source/checkpoints/` for historical dynamic-fixture attribution; Verifier signed final66b2 namespace/parity in `qa/final-handoff.json`. No source geometry/paint/asset values changed.

## Independent acceptance — 01/12/2026

Verifier formal PASS is recorded in `qa/report.md`: docs8 viewport/theme cases,2 actual example clipboard checks and static catalog sample; final native handoff7 gates/35 actual state snapshots for five recipe buttons,40 exact dependency files, equivalent namespace,20/20px insets, pointer/keyboard/icon-only and source preservation. These five handoff recipes are enabled; Disabled is not covered by the35 handoff snapshots. Disabled was tested in the deeper71-state fixture against2ab4; the final diff only canonicalizes option keys, and final66b2 parity/standalone behavior was separately tested. These are representative dynamic checks, not a claim that every3,045 variant has been exercised dynamically. The unchanged full-source/static gate retains its original scope.

Builder owns renderer/website and reported18-article/31-static-route build PASS. Source Handler supplied exact source fields, documentation overlay/Markdown and generated handoff, and prepared the provenance-only `source/token-findings-mapping.json`; that in-memory instrumentation changes metadata only and asserts all recipe HTML/CSS/JS and the final CSS union remain byte-identical. Verifier independently derived and approved its own raw-node/state token mapping. No final product files or build inputs changed while recording acceptance. Product Light, article in-review and zero published product packages remain unchanged.
