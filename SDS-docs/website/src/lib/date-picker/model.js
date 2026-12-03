import { renderCalendarCell, renderCalendarPanel, renderDatePicker, initDatePickers } from './native/date-picker.js';

export function createDatePickerModel(source, inventory) {
  const rows = inventory.variants.map(variant => ({ key: variant.id, id: variant.id, set: variant.group, label: variant.name, width: Number(variant.width), height: Number(variant.height), props: Object.fromEntries(variant.name.split(', ').map(pair => { const at = pair.indexOf('='); return [pair.slice(0, at), pair.slice(at + 1)]; })) }));
  if (rows.length !== 35) throw new Error('Date Picker source coverage changed');
  const draw = (row, options = {}) => {
    const props = row.props;
    if (row.set === '_date-picker') return renderDatePicker({ state: props.State, devices: props.Devices, open: props.Open === 'true', staticState: options.staticState });
    if (row.set === 'primitive-data-picker') return renderCalendarPanel({ type: props.Type, style: props['Style title'] });
    if (row.set === 'primitive-calendar-cell') {
      const html = renderCalendarCell(props.Type);
      return props.Type === 'List Items' && props.Select === 'true' ? html.replace('sa-calendar-cell--list"', 'sa-calendar-cell--list sa-calendar-cell--list-selected"').replace('Last 30 Days', 'This week') : html;
    }
    throw new Error('Unknown Date Picker source set');
  };
  const css = source.css.replace(/\r\n/g, '\n');
  const bundle = items => ({ items, html: items.map(item => item.html).join('\n'), css });
  const recipes = {
    pc: renderDatePicker({ state: 'Placeholder' }),
    mobile: renderDatePicker({ state: 'Placeholder', devices: 'Mobile' }),
    range: renderCalendarPanel({ type: 'Input months', style: 'Style 2' }),
    year: renderCalendarPanel({ type: 'Year' }),
    do: `<div style="display:grid;gap:8px">Khoảng ngày báo cáo${renderDatePicker({ state: 'Placeholder', devices: 'Mobile' })}</div>`,
    dont: renderDatePicker({ state: 'Placeholder', devices: 'Mobile' }),
  };
  const runtimeNote = 'Ví dụ triển khai HTML/CSS/JS: chọn hai ngày rồi Apply; Cancel, Esc hoặc bấm ngoài hủy bản chọn nháp. Phím mũi tên, Home/End, Page Up/Down đổi focus. Mã ví dụ dùng ngày hiện tại cho preset, không xác nhận quy tắc nghiệp vụ SmartAds. Ma trận giữ nguyên specimen Figma.';
  return { kind: 'date-picker', native: true, catalog: true, rows,
    fields: ['set', ...new Set(rows.flatMap(row => Object.keys(row.props)))],
    initial: rows.find(row => row.set === '_date-picker' && row.props.State === 'Placeholder' && row.props.Devices === 'PC' && row.props.Open === 'false'),
    css: '', previewCss: '', js: source.js, enhance: initDatePickers,
    render: (selected, options) => bundle(selected.map(row => ({ id: row.id, html: draw(row, options) }))),
    recipe: key => bundle([{ html: recipes[key] }]),
    examples: [
      { title: 'Chọn khoảng ngày trên PC', items: 'pc', caption: 'Ví dụ minh họa · bấm Select dates để mở hai lịch và danh sách khoảng thời gian.' },
      { title: 'Lịch một tháng trên Mobile', items: 'mobile', caption: 'Ví dụ minh họa · giữ panel 312px theo nguồn Mobile; không suy breakpoint sản phẩm.' },
      { title: 'Nhập ngày bắt đầu và kết thúc', items: 'range', caption: 'Ví dụ minh họa · nhập dd/mm/yyyy hoặc chọn hai ngày; Apply phát sự kiện sa-date-change.' },
      { title: 'Chọn tháng trong năm', items: 'year', caption: 'Ví dụ minh họa · chọn một trong 12 tháng và đổi năm bằng hai nút điều hướng.' },
    ],
    guidelines: { do: 'do', dont: 'dont' },
    guidelineCaptions: { do: 'Ví dụ minh họa · có nhãn ngữ cảnh cho khoảng ngày', dont: 'Ví dụ minh họa · chỉ để nhãn hành động chung, thiếu ngữ cảnh' },
    previewHeight: 560, examplePreviewHeight: 520, exampleCopies: ['css', 'js'],
    viewerCss: '',
    playgroundStatus: runtimeNote,
    exampleStatus: `${runtimeNote} Nạp đủ CSS, JavaScript và asset; gọi initDatePickers(document), giữ hàm cleanup khi tháo component.`,
    controlsCaption: 'Chỉ 35 tổ hợp có trong nguồn. State Hover/Focus/Press của trigger được giữ tĩnh trong ma trận; Playground dùng tương tác thật trên cùng một nút. Product Light độc lập theme docs.',
  };
}
