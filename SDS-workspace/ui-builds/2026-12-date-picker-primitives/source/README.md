# Date Picker primitive / endpoint source freeze — 03/12/2026

Fresh identity info@smartads.tech; same authorized Figma file and Date Picker session. Five sequential calls: whoami, assigned cell-set metadata, full design context with screenshot, From metadata, To metadata. No errors/retries, Figma edits, Plugin API, new token or full35 reread.

## Inventory: no new variants

Assigned node1537:6861 is primitive-calendar-cell, fourteen variants already inside the existing35. It is not primitive-data-picker, the separate ten-panel group. Fresh metadata retains all prior fourteen names/IDs/sizes. Native model already registers all35 rows; default catalog filtering hid the primitive groups. Expose once each:11 Date Picker triggers,10 panels (Style1/2×Month/Year/Months/Period months/Input Months),14 cells. Keep exact names/casing including existing source typos and two List Items select states; no duplicate inventory.

Public article marker contract coordinated with Builder: H3 Date Picker +sds-variants; H3 Primitive — panel lịch +sds-date-picker-panels; H3 Primitive — calendar cell +sds-date-picker-cells. Canonical viewer rule records the same scopes; existing matrix/source/code markers remain.

## Circle geometry: authoritative fresh layers

Fresh full set context says Date layer `size-[40px]`; prior context only emitted width40 and automatic height, so that older height inference is superseded. Both endpoint metadata trees explicitly confirm the internal green Date layer40×40, not only the parent cell bounds:

- From date1537:6859: Date1537:6848 x0 y0 width40 height40; connector1537:6847 x20 y0 width20 height40.
- To date1537:6857: Date1537:6854 x0 y0 width40 height40; connector1537:6853 x0 y0 width20 height40.
- Inner text is18×17 atx11 y11.5. Green is surface/primary #048845, white text, radius/full999; source remains Light. Screenshot `cell-set-context-5.png` shows both true circles.

Current native CSS used global pseudo-layer width40 and height36.8, making all endpoints oval. Correct the green layer to equal40px dimensions; preserve center and pointer/hit/text geometry. Compact source rows36.8px must not stretch the whole panel: keep the40px circle independent, centered locally (1.6px overflow per side when a36.8px cell is retained). Normal40px cells center at0 inset. Preserve connector direction and original source geometry; do not derive diameter from row height or apply an ellipse. The layout translation choice for centering a fixed diameter in a compact row is implementation behavior and requires QA, not an additional Figma policy.

No SVG assets in this cell-set context; reuse prior panel/trigger SVGs without new asset inventory. Existing 22-context35-variant cache remains valid except the refreshed endpoint-layer sizing and previously recorded icon-order correction. Builder owns code, durable input integration and build; QA owns actual circle pseudo-layer measurements and visibility checks. This source freeze does not claim build/UI PASS.
