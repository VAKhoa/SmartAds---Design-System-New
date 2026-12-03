# Date Picker alignment correction — source freeze 03/12/2026

Fresh identity is `info@smartads.tech`. Same file and Date Picker session reused; node `5322:160906` is the existing `_date-picker` set inside the previous root. Fresh metadata matches the same eleven variants. The set context is sparse and is inventory only; `picker-screenshot-1.png` is the fresh visual target. Individual refreshed Hover/Focus/Press contexts provide implementation fidelity. Seven calls total (identity, metadata, set context, screenshot, Hover, Focus, then one Press); sequential dispatch with ≥7.5s spacing, no errors or retries. No Figma edit/Plugin API/full reread.

## Confirmed changed state mapping

The refreshed set screenshot and all three refreshed child contexts place the label before the calendar icon: the icon stays on the **right** for Hover, Focus and Press. Earlier child contexts had a leading icon and are superseded only for this state-order fact. Metadata does not introduce a new Left/Right property or panel alignment variant. The current native CSS explicitly gives the icon `order:-1` for hover/focus/active and the three static states; this is the implementation rule to remove, not a reason to flip the panel.

| State | Geometry and appearance | Fresh high-fidelity evidence |
| --- | --- | --- |
| Hover | 214×40; horizontal12 / vertical10px; inner-label horizontal8px; radius8; border1 #DFE3E8; white; black2% overlay; text#3C4043; trailing icon20×20 | `5325-161312-context.json` / `.txt`, screenshot `5325-161312-6.png` |
| Focus | Same geometry/text/border; transparent state overlay; ring3px #8CC8A9 at inset−3px; trailing icon20×20 | `5325-161311-context.json` / `.txt`, screenshot `5325-161311-6.png` |
| Press | Same geometry; background#F4FFF4; border/text#048845; transparent state overlay; trailing green icon20×20 | `5325-161310-context.json` / `.txt`, screenshot `5325-161310-6.png` |

`asset-map.json` records the three exact SVG downloads, root dimensions and SHA-256. Gray Hover/Focus bytes match existing gray calendar assets; Press matches the existing green calendar asset. Reuse the byte-identical durable files. No icon redraw or runtime temporary URLs needed.

## Unchanged source geometry to preserve

Prior high-fidelity contexts for all four open variants use `items-end`, gap8px: panel remains right-aligned to its trigger. PC uses the existing 787px Input months Style2 panel; Mobile uses 312px Month Style2. Trigger source frame height40 does not clip the overflowing panel. Fresh screenshot confirms these same placements. Center the **entire visible composite footprint** in the docs preview, not only its trigger.

Range-cell edge mapping from the existing full-cell context remains: From date has a green circle with pale connector on its right20px; To date has its connector on the left20px. Start date/Start week round left corners8px; End date/End week round right corners8px; middle cells square. This follow-up does not rename those cells or infer a new Left/Right variant. Product internals must not be centered/reordered by docs wrappers.

## Shared preview rule

Canonical source: `SDS-docs/content/rules/website-ui-rules.md`, section “Căn giữa component trong preview”. Fits: center on both axes. Oversized: retain source dimensions and safe local scrolling so left/top/bottom/right remain reachable; center only axes with spare space. Applies to workbench/Playground, examples and catalog on every component page. Keep existing PlaygroundBox controls/code layout, native source and product Light mode. Builder and independent QA own implementation and acceptance; no build/UI PASS claimed by this source freeze.

## Final acceptance note

Later acceptance is recorded in `../qa/report.md`:108 independent shared-centering/state checks +14 narrow PC/Mobile committed-width checks PASS; Maker14/14 prior targeted tests, final2/2 closure tests and build33 static pages/21 articles PASS. The108 matrix was reused after the narrow width fix, not rerun in full. All seven component preview wrappers center/scroll safely; trailing Hover/Focus/Press icons and right-aligned panels retain the confirmed source. Eleven static trigger widths remain unchanged; committed runtime values use minimum214px plus intrinsic text sizing (the tested unchanged range measures218.046875px), so do not assert every applied value stays exactly214px. Review used current local server4397;4321 was stale and untouched. Status remains local in-review; no Git/deploy/package release/Figma edit/token approval.
