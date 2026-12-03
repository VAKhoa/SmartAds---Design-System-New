# Full Date Picker panel — independent QA PASS

03/12/2026. Implementation and cached source read-only; QA writes only in this folder. No Figma query, metadata sweep, product token change, Git mutation or unrelated UI edit.

## Cause and correction

The presets and calendar content both used `flex:1` with a zero basis. This allocated roughly half the fixed panel to presets and shrank the calendar content, clipping calendar2 and squeezing the footer. Correct outer panel bounds did not prove internal fidelity; the previous alignment checks did not catch this internal allocation gap.

Presets now have a rigid146px basis; calendar content is625px for Input Style1 and641px otherwise. Period retains its explicit source1px separator:146+1+641=788. Its preset border is disabled to avoid a doubled divider. Root panel widths remain641/788/771/787px as sourced. This is an internal layout fix, with no viewport enlargement, scaling or overflow workaround.

## Independent evidence

`result.json`: **213 checks PASS**, no browser page errors. All six full panel type/style combinations and both PC open Default/Placeholder catalog specimens were checked, with actual instances in Playground, Biến thể, Ví dụ thực tế and “Nhập ngày bắt đầu và kết thúc”.

- 1440 Light and390 Dark: every full panel in Playground and catalog; each preset exactly146px, calendar pairs625/641px, source root widths preserved, columns nonoverlapping and contained.
- Each calendar has its own visible header, seven weekday labels, complete35-cell static grid and280px grid width. Every date/weekday rectangle remains inside its own calendar; second calendars are not clipped by the root.
- Input footers retain both date inputs, Cancel and Apply, all at usable positive widths/heights without overlap. Date value glyph widths fit the available input text area. Interactive instances expose actual hit targets after local scrolling; inert catalog specimens are measured geometrically rather than falsely required to receive clicks.
- 1440 Dark,390 Light and320 Light: real PC example, input example and open Playground retain the same inner widths; both inputs/actions remain reachable in local scroll. Last7Days preset keeps internal layout intact, Apply closes correctly, ArrowDown/ArrowRight move focus into a date and Escape returns to the closed trigger. Existing whole-composite centering/safe scrolling and trailing icon behavior remain applicable from the previous108-check acceptance; unchanged wrapper behavior was not globally rerun.

`native-full-style2.png` renders the actual native source on a900px canvas, wide enough to show the complete787px panel at native size. It was visually compared with cached source `2026-12-date-picker/source/design/5981-83464-6.png`: narrow preset list, both full calendar headers/grids, selected preset background, separator and four footer controls are visible with matching structure. This wide-canvas proof is separate from narrow-viewer reachability evidence. Final responsive screenshots are also stored here.

Native CSS and JS hashes match their generated public and built counterparts, preserving the source used by preview/copy. Maker evidence reused: one build PASS33 static pages/21 articles; four focused tests PASS24.8s (two new internal-layout tests plus two committed-width regressions), including second-calendar12→14November selection/Apply and typed end-date15November. Prior source authority/assets and unaffected copy/token checks are reused, not claimed as a new full audit.

Final current-preview HTML hash confirmed by Maker before independent reload: `f903179db76e8fd08f439d1a90a2c12c3b57c6d82e4d34ae02a9be9c46f6794c` at4397. No unresolved finding remains in this bounded scope.

Static source inconsistencies and product breakpoint/Disabled/Error/Dark/business-policy unknowns remain documented in the original Date Picker report. This is local `in-review` acceptance, not deployment, package publication or WCAG certification. Review server4397 remains running and owned by Maker.
