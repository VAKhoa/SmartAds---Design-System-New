# Full Date Picker internal layout QA

Independent read-only implementation/source review, task QA artifacts only. Reuse cached source and prior unaffected evidence; no Figma call or global token/website sweep. Wait Maker READY before final browser pass.

- All six two-calendar panel combinations: Months, Period months, Input Months/months × Style1/2. PC open Default and Placeholder too.
- Inspect actual inner columns: source preset146px, calendar pair641px (Input Style1 pair625px); panel641/788/771/787px by source. No flex distribution that grows presets and clips calendar2.
- Both headers, seven weekday columns and every row/cell fit in each calendar; preset/calendar/content do not overlap.
- Input footer: both inputs, arrow, Cancel and Apply positive usable widths; source geometry, nonoverlap and panel containment. Verify hit targets after local scroll.
- User sections: Playground, Biến thể, Ví dụ thực tế, example “Nhập ngày bắt đầu và kết thúc”. Check copy/native remains shared.
- Bounded responsive/theme checks:1440 and390 Light/Dark,320 oversized representative. Preserve whole-component center/safe local scrolling and source right-aligned popup/trailing icon.
- Apply, preset, keyboard navigation and copy targeted regression; reuse Maker evidence where verified. Final report states actual measured internals, closed findings and limits, not only outer panel bounds.
