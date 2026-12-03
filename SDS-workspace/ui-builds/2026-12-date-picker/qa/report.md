# Date Picker independent Rules/UI QA — PASS

Date: 03/12/2026. Scope: new `/components/date-picker/`, standalone `/date-picker/`, and changed shared preview behavior. Implementation/Figma read-only; output restricted to task QA. No Git mutations, Figma queries or full website sweep.

## Evidence and checks

| Check | Result | Evidence |
| --- | --- | --- |
| Authority and source coverage | PASS | Cached identity `info@smartads.tech`, assigned file/node, 35 variants (11 triggers / 10 panels / 14 cells), all cached evidence references exist. Sparse root context treated as inventory only; 22 child contexts provide fidelity evidence. `source-guard-result.json`. |
| Durable source and token use | PASS | Durable inventory equals cached authority. All 32 CSS variable callsites are allowed A/B references with fallback values matching cached live definitions/snapshot; no name-only approval inference. Gate E/missing bindings remain observed literal source values. Opacity source decimal `.02` corresponds to rounded export `#00000005`. Native CSS/JS equals final built files. Source guard: 8 checks, 0 unresolved findings. |
| Catalog geometry/assets | PASS, reused Maker evidence | Reviewed focused test source: all 35 catalog records; 11 trigger widths exact; 10 panel widths exact, heights differ by less than 1px from source; five original SVG byte hashes. Maker six targeted tests passed, 20.1s, final geometry/weekday-color build. |
| Structure/routing | PASS | Sidebar Date Picker after Input; route/source Markdown link; six blocks, original SourceFileLinks directly after title/subtitle; property table remains Figma names; px/rem parallel; examples captioned; component `in-review`. Shared diff is bounded to optional preview height and catalog registration. |
| Themes and responsive | PASS, independent | 320/390/768/1440 × Light/Dark docs. No outer page horizontal overflow; product remains white/Light. PC 787px panel uses the focusable local `.demo-stage` horizontal scroll; scrolling right reaches Apply. Root iframe width alone is not used as a clipping test. `independent-result.json`: 60 passing checks, no page errors. Four screenshots attached in this folder. |
| Identifier projection | PASS | Main article, opened details, title/ARIA labels have no raw Figma node/variable/style IDs at all eight cases. Maker checked all three visible code panes and exact copied native HTML/CSS/JS; source links/audit remain intact. |
| Native behavior | PASS | Independently checked Home/End date focus and Escape focus return. Reused Maker tests for Arrow/PageDown, leap/month arithmetic, range order/readout/Apply, Cancel/Escape/outside, two independent instances, invalid/reversed input and cleanup. |
| Final selected month semantics | PASS | Independent narrow retest after final build: initial November exposes `aria-pressed=true`; selecting February sets February true and November false. `selection-recheck.json`: 2/2. |
| Build and content continuity | PASS, reused Maker evidence | Final `npm run build` passed: 33 static pages / 21 articles. Six targeted tests passed before final semantic-only fix; final two focused tests passed after fix (5.7s), including validation and copy/ID projection. Guides/rules/README/knowledge counts updated by their owners. |

The workspace generic token scanner reported zero findings but scanned zero files because native code lives under website rather than task `out/`; it is not used as fidelity evidence. The source-aware guard above checks the actual implementation against the cached Date Picker contract instead.

## Findings closed

- Invalid-date flag survived a discarded draft and could block a later valid Apply. Builder reset validation when restoring valid draft/committed inputs and added Cancel regression coverage.
- Year selected-month state initially existed only through CSS/color. Builder added initial/update `aria-pressed`; independent final retest passed.
- A suspected overlay clipping issue was a QA assertion assumption: the local focusable scroll region correctly exposes the full source-width panel. No UI change was required.

## Design unknowns and limits

Static source inconsistencies are preserved: October heading paired with November numeric grid, trigger range/footer values/highlight endpoints differ. Opening/navigation computes coherent calendar dates as documented implementation behavior. These are not Dev defects or inferred product rules. The November five-week Sunday-first grid itself is valid.

Product breakpoints, Error/Disabled, Dark product, business time zone/locale, min/max dates, shortcut policy and official prototype remain unverified. Runtime keyboard/validation/presets are clearly labeled implementation examples. This is bounded component QA, not a WCAG conformance audit or a full-site certification. No Figma change or product token approval was made.

## Final Knowledge attribution check — PASS

Read-only review of the final nonpublic `INDEX.md`, `topics/website.md`, `topics/components.md` and `CHANGELOG.md` confirms consistent current counts: 31 navigation routes = 21 articles + 10 empty routes, seven Components, and 33 static build pages counted separately. Date Picker source is dated 03/12/2026 with 35 variants / 22 contexts / 29 asset references / five byte-identical SVG groups. Status remains local `in-review`, not deployed or product-package publication. Attribution correctly distinguishes 60 independent checks plus two final Year-selection checks from reused Maker six targeted tests and final two focused tests; it does not claim a new full rerun. This closing Knowledge-only review changes no public build input and required no new test, build, browser or Figma read.
