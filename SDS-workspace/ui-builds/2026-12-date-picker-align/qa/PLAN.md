# Bounded alignment QA

- Authority: reuse original Date Picker 35-variant evidence except icon order; fresh 03/12 Hover/Focus/Press contexts supersede only that detail. No Figma query or full token audit.
- Wait for Maker READY before browser. Implementation read-only; QA writes only here.
- Date Picker: trailing20×20 icon in actual Hover/Focus/Press and static catalog,214×40 trigger, no duplicated content; original right-aligned panel, range edge mapping and internal form/label alignment preserved.
- Shared wrapper: seven component pages (Avatar, Checkbox, Radio Button, Button, Button Group, Alert, Date Picker), representative Playground + catalog/examples/table.390/1440, Light/Dark docs. Center both axes where fits; overflow must preserve accessible left/top/right/bottom via safe local scroll.
- Preserve approved PlaygroundBox properties-right/code-bottom240px/copy formatting work from separate layout task; no rollback.
- Reuse unchanged prior native/copy/build evidence; run bounded independent checks after freeze, retest only confirmed findings. Report real component footprint/local scroll regions, not iframe-root assumptions.
