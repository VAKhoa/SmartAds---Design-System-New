# Button interaction — independent QA, 01/12/2026

**INTERIM: reproduced; maker correction pending.** Read-only verifier, writes restricted to this task's `qa/`. No Figma/API reads or source/token edits.

At feedback viewport748×966, actual mouse hover/down/up/leave and keyboard Space/Enter reproduce the state-content multiplication. DOM button count and root identity remain stable; multiple peer faces become visible inside it. Playground rest130px/Default → hover260px/Default+Hover → down390px/Default+Hover+Press. Example Lưu82px → down164px/Hover+Press; focus+Space similarly shows Focus+Press. See `dynamic-before.json` and `shots/before-*`.

CSS cause: state-show selectors include an additional attribute and beat subsequent generic state-hide selectors; concurrent :hover/:focus-visible/:active therefore leave multiple faces displayed. Playground's forced static preview selector can retain Default too. The fix must define unambiguous interaction precedence on one native button/content rather than hide duplicate buttons.

Geometry baseline: Lưu/Hủy root82×48, text slot42px inherited from source Label, actual glyph width29.703/30.516px; left ink inset20px versus right32.297/31.484px. Outer12px padding plus inner8px are symmetric; the label override's fixed slot causes the extra right space. Do Lưu repeats the issue; Don't OK has ink inset20px versus38.797px. `geometry-before.json` retains complete visible text ancestor padding/gap/bounds; screenshots capture both guidelines. Do/Don't wording currently provides only a generic source-component specimen rather than the requested contextual scenario.

The previous all3,045 static-scene/source gate remains valid for its scope. It did not test mutually active pseudo-classes, changing state-face counts or label-override Hug geometry. Previous responsive/Copy CSS closure also did not cover these dynamic paths; it is not evidence that this task is fixed.

Planned targeted verification after stable BUILD READY:748/320/390/1440px × docs Light/Dark, live mouse and keyboard sequences including focus+active, disabled, multiple instances/icon-only; count root/content identity across states and inspect before/after geometry. Check label Hug/icon-hide gap/padding, contextual Do/Don't/examples, preview/copy/native handoff parity and standalone dependencies. Preserve current right PageToc/layout, actual3,045-ID static matrix, local assets and source provenance. No full Figma/static-source replay unless a concrete regression requires it.
