# Button interactive native handoff

Serve **out** as the HTTP root; open `/native/`. Do not use file://.

- Copy `native/button.html` with `native/button.css` and `button.js` when emitted; preserve `/figma/button/` and `/fonts/public-sans/` exact assets/font/OFL. No framework runtime is needed. `demo.css` only styles the demonstration host.
- Five native examples use the same canonical renderer as the website: Lưu/Hủy, icon-only, Do Lưu thay đổi and Don't OK. Text and context are illustrative slots, not a released SmartAds workflow.
- Interactive output uses the same button/content through hover, focus and press. The unchanged3.045-row source matrix is separate; forced static-state markup is not copied into this handoff.
- Reproduce with this task's `tools/build-native-handoff.cjs --renderer-sha <stable SHA256>`, the immutable earlier source manifest and `source/button-recipes.json`. The module copy records the canonical compiler; it is not a published component package.
- Source values27/11/2026, icon/layout supplement30/11/2026. Source/native/UI tests have separate scopes; see this task's qa report for current verification.
