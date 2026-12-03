# Date Picker — independent bounded QA

Scope: new Date Picker page and the shared behavior changed for it. Cached source from Source Handler only; no additional Figma query. Implementation is read-only. Wait for Maker READY before browser work.

- [ ] Verify cached identity, exact file/node/date, source coverage for each declared variant/size/state and source limits. Separate design unknowns from Dev errors.
- [ ] Read implementation and maker verification; check native HTML/CSS/JS, source/preview/copy closure, multiple instances, class prefix and token mapping.
- [ ] Check six component blocks, title → original SourceFileLinks, Markdown link, px/rem, honest source labels, sidebar route, Light product independent of Dark docs.
- [ ] Run task source guard and token checker; require zero unresolved findings against verified source authority.
- [ ] Desktop 1440: calendar open/close, selection/readout, month/date navigation, keyboard/focus, overlay bounds, copy/code tabs and visible text/title/accessibility labels free of raw Figma identifiers.
- [ ] Responsive matrix 320/390/768/1440 × Light/Dark docs: no page horizontal overflow; relevant opened overlays stay usable within viewer/viewport. These are robustness checks, not claimed Figma product breakpoints.
- [ ] Reuse passing build evidence; run targeted checks once and retest only actual fixes or unresolved concerns.
- [ ] Record PASS/FAIL, precise evidence, design unknowns and limits. No WCAG certification or unverified states.

Owner: independent Rules/UI QA. Output restricted to this task's `qa/` directory. No implementation/Figma/Git mutations, no worker spawning or chat management.
