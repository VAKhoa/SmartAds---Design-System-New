// Vanilla ES module. Dates use UTC calendar arithmetic so daylight saving does not shift a day.
export const dateKey = date => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  if (!match) return null;
  const date = new Date(0);
  date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  date.setUTCHours(0, 0, 0, 0);
  return dateKey(date) === value ? date : null;
}
export function moveDate(value, days) {
  const date = parseDate(value);
  if (!date) return null;
  date.setUTCDate(date.getUTCDate() + days);
  return dateKey(date);
}
export function moveMonth(value, months) {
  const date = parseDate(value);
  if (!date) return null;
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(date.getTime());
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  date.setUTCDate(Math.min(day, last.getUTCDate()));
  return dateKey(date);
}

const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PRESETS = ['Today', 'Yesterday', 'Last 7 Days', 'Last 14 Days', 'Last 30 Days', 'Last 60 Days', 'Custom Range'];
const ASSETS = '/date-picker/assets/';
export function renderCalendarCell(type, { text, date, tabIndex = -1 } = {}) {
  const states = {
    'Active date': '', 'Active Last month': 'outside', 'From date': 'from', 'To date': 'to',
    'Selected date': 'range', 'Start date': 'range range-start', 'End date': 'range range-end',
    'Start week of last moth': 'range-outside range-start', 'Slected date of last month': 'range-outside', 'End week of last month': 'range-outside range-end',
    'Active year': 'month', 'Slected year': 'month month-selected', 'List Items': 'list',
  };
  const names = (states[type] || '').split(' ').filter(Boolean).map(state => ` sa-calendar-cell--${state}`).join('');
  const label = text ?? (type.includes('year') ? 'Nov' : type === 'List Items' ? 'Last 30 Days' : '30');
  return `<button type="button" class="sa-calendar-cell${names}"${date ? ` data-sa-date="${date}" aria-label="${date}" aria-pressed="${['From date', 'To date', 'Selected date'].includes(type)}" tabindex="${tabIndex}"` : ''}><span>${esc(label)}</span></button>`;
}
function header(month, style, yearOnly = false) {
  const [year, monthIndex] = month.split('-').map(Number);
  const image = style === 'Style 2' ? 'chevron-outlined.svg' : 'chevron-plain.svg';
  return `<div class="sa-calendar-panel__header"><button type="button" class="sa-calendar-panel__navigation" data-sa-nav="-1" aria-label="${yearOnly ? 'Năm' : 'Tháng'} trước"><img src="${ASSETS}${image}" width="16" height="16" alt=""></button><p class="sa-calendar-panel__heading" aria-live="polite">${yearOnly ? year : `${MONTHS[monthIndex - 1]} ${year}`}</p><button type="button" class="sa-calendar-panel__navigation sa-calendar-panel__navigation--next" data-sa-nav="1" aria-label="${yearOnly ? 'Năm' : 'Tháng'} sau"><img src="${ASSETS}${image}" width="16" height="16" alt=""></button></div>`;
}
function calendar(month, style, { source = true, selected = ['2024-10-30', '2024-11-05'], index = 0 } = {}) {
  // Both source month headings use the same November specimen grid.
  // Runtime navigation computes the calendar matching its visible heading.
  const gridMonth = source ? '2024-11' : month;
  const first = parseDate(`${gridMonth}-01`);
  const start = moveDate(dateKey(first), -first.getUTCDay());
  const count = Math.ceil((first.getUTCDay() + parseDate(moveDate(moveMonth(`${gridMonth}-01`, 1), -1)).getUTCDate()) / 7) * 7;
  const weekday = `<div class="sa-calendar-panel__week">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => `<span class="sa-calendar-panel__weekday">${day}</span>`).join('')}</div>`;
  const weeks = [];
  for (let offset = 0; offset < count; offset += 7) {
    const dates = Array.from({ length: 7 }, (_, day) => moveDate(start, offset + day));
    const compact = source && dates.includes('2024-11-05');
    weeks.push(`<div class="sa-calendar-panel__week${compact ? ' sa-calendar-panel__week--compact' : ''}">${dates.map((date, day) => {
      const outside = date.slice(0, 7) !== gridMonth;
      // The first source calendar carries the range even through adjacent-month cells;
      // the second source calendar deliberately has no repeated highlight.
      const highlighted = (!source || index === 0) && selected[0] && date >= selected[0] && date <= (selected[1] || selected[0]);
      const type = highlighted ? date === selected[0] ? 'From date' : date === selected[1] ? 'To date' : 'Selected date' : outside ? 'Active Last month' : 'Active date';
      return renderCalendarCell(type, { date, text: Number(date.slice(-2)), tabIndex: offset === 0 && day === 0 ? 0 : -1 });
    }).join('')}</div>`);
  }
  return `<section class="sa-calendar-panel__calendar" data-sa-month="${month}">${header(month, style)}<div class="sa-calendar-panel__grid" role="group" aria-label="Ngày trong tháng">${weekday}${weeks.join('')}</div></section>`;
}
export function renderCalendarPanel({ type = 'Month', style = 'Style 1', source = true, month, selected, hidden = false } = {}) {
  const lower = type.toLowerCase();
  const mode = lower === 'month' ? 'month' : lower === 'year' ? 'year' : lower === 'months' ? 'months' : lower === 'period months' ? 'period' : 'input';
  const initialMonth = month || (mode === 'month' || mode === 'year' ? '2024-11' : '2024-10');
  const config = { source, selected, index: 0 };
  const presets = `<div class="sa-calendar-panel__presets" aria-label="Khoảng thời gian">${PRESETS.map(label => `<button type="button" class="sa-calendar-panel__preset" data-sa-preset="${label}" aria-pressed="${label === 'Last 60 Days'}">${label}</button>`).join('')}</div>`;
  const year = `<div data-sa-year="${initialMonth.slice(0, 4)}">${header(initialMonth, style, true)}<div class="sa-calendar-panel__months" role="group" aria-label="Tháng trong năm">${SHORT_MONTHS.map((label, index) => renderCalendarCell(index === 10 ? 'Slected year' : 'Active year', { text: label }).replace('type="button"', `type="button" data-sa-select-month="${index + 1}" aria-pressed="${index === 10}"`)).join('')}</div></div>`;
  const calendars = `<div class="sa-calendar-panel__calendars">${calendar(initialMonth, style, config)}${mode === 'month' ? '' : calendar(moveMonth(`${initialMonth}-01`, 1).slice(0, 7), style, { ...config, index: 1 })}</div>`;
  const inputs = `<div class="sa-calendar-panel__inputs"><input type="text" inputmode="numeric" aria-label="Ngày bắt đầu, ngày/tháng/năm" data-sa-range-start value="26/10/2024" placeholder="dd/mm/yyyy"><img src="${ASSETS}arrow-right.svg" width="16" height="16" alt=""><input type="text" inputmode="numeric" aria-label="Ngày kết thúc, ngày/tháng/năm" data-sa-range-end value="04/11/2024" placeholder="dd/mm/yyyy"></div>`;
  const footer = `<div class="sa-calendar-panel__footer">${mode === 'input' ? inputs : ''}<div class="sa-calendar-panel__actions"><button type="button" class="sa-calendar-panel__action" data-sa-cancel>Cancel</button><button type="button" class="sa-calendar-panel__action sa-calendar-panel__action--apply" data-sa-apply>Apply</button></div></div>`;
  return `<div class="sa-calendar-panel sa-calendar-panel--${mode}${style === 'Style 2' ? ' sa-calendar-panel--style-2' : ''}" data-sa-calendar data-sa-type="${esc(type)}" data-sa-style="${style}"${hidden ? ' hidden' : ''} role="group" aria-label="Chọn khoảng ngày">${mode === 'year' ? year : `<div class="sa-calendar-panel__body">${['period', 'input'].includes(mode) ? presets : ''}${mode === 'period' ? '<span class="sa-calendar-panel__separator" aria-hidden="true"></span>' : ''}${mode === 'input' ? `<div class="sa-calendar-panel__content">${calendars}${footer}</div>` : calendars}</div>`}${mode === 'month' ? footer : ''}<span class="sa-calendar-panel__status" aria-live="polite"></span></div>`;
}
export function renderDatePicker({ state = 'Default', devices = 'PC', open = false, staticState = false } = {}) {
  const label = state === 'Placeholder' ? 'Select dates' : '01/10/2023 - 31/10/2024';
  const type = devices === 'Mobile' ? 'Month' : 'Input months';
  const width = state === 'Placeholder' ? open ? 143 : 142 : 214;
  return `<div class="sa-date-picker" data-sa-date-picker${staticState ? ` data-sa-static-state="${state}"` : ''}><button type="button" class="sa-date-picker__trigger" style="width:${width}px" aria-expanded="${Boolean(open)}" aria-label="Chọn khoảng ngày"><span>${label}</span><img src="${ASSETS}calendar.svg" width="20" height="20" alt=""></button>${renderCalendarPanel({ type, style: 'Style 2', hidden: !open })}</div>`;
}

const liveInstances = new WeakMap();
export function initDatePickers(root = document) {
  const doc = root.ownerDocument || root;
  // Keep the realm reference: an iframe document loses defaultView on reload,
  // while the returned cleanup still needs its original timer APIs.
  const win = doc.defaultView;
  const destroyers = [];
  const containers = [...root.querySelectorAll('[data-sa-date-picker], [data-sa-calendar]')].filter(element => !element.matches('[data-sa-calendar]') || !element.closest('[data-sa-date-picker]'));
  for (const container of containers) {
    if (liveInstances.has(container)) continue;
    const trigger = container.querySelector('.sa-date-picker__trigger');
    const panel = trigger ? container.querySelector('[data-sa-calendar]') : container;
    if (!panel) continue;
    const removals = [];
    const on = (element, event, listener) => { element.addEventListener(event, listener); removals.push(() => element.removeEventListener(event, listener)); };
    let committed = ['2024-10-26', '2024-11-04'];
    let committedLabel = trigger?.querySelector('span').textContent || '';
    let draft = [...committed];
    let choosingEnd = false;
    const human = value => value.split('-').reverse().join('/');
    const announce = message => { panel.querySelector('.sa-calendar-panel__status').textContent = message; };
    function updateTrigger(opened) {
      if (!trigger) return;
      trigger.querySelector('span').textContent = committedLabel;
      const placeholder = committedLabel === 'Select dates';
      // Static specimens retain their exact source widths. A committed runtime
      // value uses the verified Default minimum and hugs longer date text.
      trigger.style.minWidth = placeholder ? '0px' : '214px';
      trigger.style.width = placeholder ? `${opened ? 143 : 142}px` : 'max-content';
    }
    function updateSelection() {
      for (const button of panel.querySelectorAll('[data-sa-date]')) {
        const date = button.dataset.saDate;
        button.classList.remove('sa-calendar-cell--from', 'sa-calendar-cell--to', 'sa-calendar-cell--range', 'sa-calendar-cell--range-outside', 'sa-calendar-cell--range-start', 'sa-calendar-cell--range-end', 'sa-calendar-cell--single');
        const selected = date >= draft[0] && date <= (draft[1] || draft[0]);
        button.setAttribute('aria-pressed', String(selected));
        if (selected) {
          const weekday = parseDate(date).getUTCDay();
          if (date === draft[0]) {
            button.classList.add('sa-calendar-cell--from');
            if (!draft[1] || draft[0] === draft[1] || weekday === 6) button.classList.add('sa-calendar-cell--single');
          } else if (date === draft[1]) {
            button.classList.add('sa-calendar-cell--to');
            if (weekday === 0) button.classList.add('sa-calendar-cell--single');
          } else {
            button.classList.add(button.classList.contains('sa-calendar-cell--outside') ? 'sa-calendar-cell--range-outside' : 'sa-calendar-cell--range');
            if (weekday === 0) button.classList.add('sa-calendar-cell--range-start');
            if (weekday === 6) button.classList.add('sa-calendar-cell--range-end');
          }
        }
      }
      const inputs = [panel.querySelector('[data-sa-range-start]'), panel.querySelector('[data-sa-range-end]')];
      inputs.forEach((input, index) => { if (input) { input.value = draft[index] ? human(draft[index]) : ''; input.removeAttribute('aria-invalid'); } });
    }
    function close(restoreFocus = false) {
      if (trigger) { panel.hidden = true; trigger.setAttribute('aria-expanded', 'false'); updateTrigger(false); if (restoreFocus) trigger.focus(); }
    }
    function open() {
      panel.hidden = false;
      trigger?.setAttribute('aria-expanded', 'true');
      updateTrigger(true);
      draft = [...committed]; choosingEnd = false;
      for (const section of [...panel.querySelectorAll('[data-sa-month]')]) redraw(section, section.dataset.saMonth);
      updateSelection();
      panel.querySelector('[data-sa-date], [data-sa-select-month]')?.focus();
    }
    function redraw(section, month) {
      const markup = calendar(month, panel.dataset.saStyle, { source: false, selected: draft });
      const temporary = doc.createElement('div'); temporary.innerHTML = markup;
      section.replaceWith(temporary.firstElementChild);
    }
    function choose(date) {
      if (!choosingEnd) { draft = [date, null]; choosingEnd = true; }
      else { draft = [draft[0], date].sort(); choosingEnd = false; }
      updateSelection(); announce(draft[1] ? `${human(draft[0])} – ${human(draft[1])}` : `${human(date)}. Chọn ngày kết thúc.`);
    }
    on(container, 'click', event => {
      const button = event.target.closest('button'); if (!button) return;
      if (button === trigger) { if (panel.hidden) open(); else close(); return; }
      if (button.hasAttribute('data-sa-date')) { choose(button.dataset.saDate); return; }
      if (button.hasAttribute('data-sa-nav')) {
        const delta = Number(button.dataset.saNav);
        const section = button.closest('[data-sa-month]');
        if (section) { const month = moveMonth(`${section.dataset.saMonth}-01`, delta).slice(0, 7); redraw(section, month); const replacement = panel.querySelector(`[data-sa-month="${month}"]`); replacement?.querySelector(`[data-sa-nav="${delta}"]`)?.focus(); }
        else { const year = panel.querySelector('[data-sa-year]'); year.dataset.saYear = String(Number(year.dataset.saYear) + delta); year.querySelector('.sa-calendar-panel__heading').textContent = year.dataset.saYear; }
        updateSelection();
        return;
      }
      if (button.hasAttribute('data-sa-select-month')) {
        for (const peer of panel.querySelectorAll('[data-sa-select-month]')) { peer.classList.toggle('sa-calendar-cell--month-selected', peer === button); peer.setAttribute('aria-pressed', String(peer === button)); }
        announce(`${SHORT_MONTHS[Number(button.dataset.saSelectMonth) - 1]} ${panel.querySelector('[data-sa-year]').dataset.saYear}`);
        return;
      }
      if (button.hasAttribute('data-sa-preset')) {
        const label = button.dataset.saPreset;
        for (const peer of panel.querySelectorAll('[data-sa-preset]')) peer.setAttribute('aria-pressed', String(peer === button));
        if (label === 'Custom Range') { panel.querySelector('[data-sa-date]')?.focus(); return; }
        const today = dateKey(new Date());
        const end = label === 'Yesterday' ? moveDate(today, -1) : today;
        const days = Number(label.match(/\d+/)?.[0] || 1);
        draft = [moveDate(end, 1 - days), end]; choosingEnd = false;
        const sections = [...panel.querySelectorAll('[data-sa-month]')];
        sections.forEach((section, index) => redraw(section, moveMonth(`${draft[0].slice(0, 7)}-01`, index).slice(0, 7)));
        updateSelection(); announce(`${human(draft[0])} – ${human(draft[1])}`);
        return;
      }
      if (button.hasAttribute('data-sa-cancel')) { draft = [...committed]; choosingEnd = false; updateSelection(); announce('Đã hủy thay đổi.'); close(true); }
      if (button.hasAttribute('data-sa-apply')) {
        if (panel.querySelector('[aria-invalid="true"]')) { announce('Sửa ngày chưa hợp lệ trước khi áp dụng.'); panel.querySelector('[aria-invalid="true"]').focus(); return; }
        if (!draft[1]) { announce('Chọn ngày kết thúc.'); panel.querySelector('[data-sa-date]')?.focus(); return; }
        committed = [...draft];
        committedLabel = `${human(draft[0])} - ${human(draft[1])}`;
        container.dispatchEvent(new win.CustomEvent('sa-date-change', { bubbles: true, detail: { start: draft[0], end: draft[1] } }));
        announce(`${human(draft[0])} – ${human(draft[1])}`); close(true);
      }
    });
    on(container, 'keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); draft = [...committed]; updateSelection(); close(true); return; }
      if (event.target === trigger && ['ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); open(); return; }
      const button = event.target.closest('[data-sa-date]');
      if (!button) return;
      const date = button.dataset.saDate;
      const shifts = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      let target = shifts[event.key] ? moveDate(date, shifts[event.key]) : event.key === 'Home' ? moveDate(date, -parseDate(date).getUTCDay()) : event.key === 'End' ? moveDate(date, 6 - parseDate(date).getUTCDay()) : event.key === 'PageUp' ? moveMonth(date, event.shiftKey ? -12 : -1) : event.key === 'PageDown' ? moveMonth(date, event.shiftKey ? 12 : 1) : null;
      if (!target) return; event.preventDefault();
      let next = panel.querySelector(`[data-sa-date="${target}"]`);
      if (!next) { const section = button.closest('[data-sa-month]'); redraw(section, target.slice(0, 7)); next = panel.querySelector(`[data-sa-date="${target}"]`); }
      for (const peer of panel.querySelectorAll('[data-sa-date]')) peer.tabIndex = peer === next ? 0 : -1;
      next?.focus();
    });
    on(container, 'change', event => {
      const input = event.target;
      if (!input.matches('[data-sa-range-start], [data-sa-range-end]')) return;
      const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.value);
      const value = match ? `${match[3]}-${match[2]}-${match[1]}` : '';
      if (!parseDate(value)) { input.setAttribute('aria-invalid', 'true'); announce('Ngày không hợp lệ. Dùng định dạng ngày/tháng/năm.'); return; }
      const candidate = [...draft]; candidate[input.matches('[data-sa-range-start]') ? 0 : 1] = value;
      if (candidate[0] && candidate[1] && candidate[0] > candidate[1]) { input.setAttribute('aria-invalid', 'true'); announce('Ngày kết thúc phải từ ngày bắt đầu trở đi.'); return; }
      input.removeAttribute('aria-invalid'); draft = candidate; choosingEnd = false; updateSelection();
    });
    on(doc, 'pointerdown', event => { if (trigger && !container.contains(event.target) && !panel.hidden) { draft = [...committed]; updateSelection(); close(); } });
    let focusTimer;
    on(container, 'focusout', event => {
      if (container.contains(event.relatedTarget)) return;
      win.clearTimeout(focusTimer);
      // focusout may report body temporarily while the browser transfers focus.
      // Wait for that transfer, rather than closing in the microtask between events.
      focusTimer = win.setTimeout(() => { if (trigger && !container.contains(doc.activeElement)) close(); }, 0);
    });
    on(container, 'focusin', () => win.clearTimeout(focusTimer));
    const destroy = () => { win.clearTimeout(focusTimer); removals.forEach(remove => remove()); liveInstances.delete(container); };
    liveInstances.set(container, destroy); destroyers.push(destroy);
  }
  return () => destroyers.forEach(destroy => destroy());
}
