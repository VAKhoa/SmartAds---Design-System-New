import catalog from '../data/color.generated.json';

const light = 'Accessible (Light Mode)';
const aliasMap = new Map(catalog.aliases.map(item => [item.name, item]));

const roles = [
  ['Nền trung tính', 'background/neutral'],
  ['Nền phụ', 'background/secondary'],
  ['Bề mặt nâng', 'surface/elevation'],
  ['Primary', 'surface/primary'],
  ['Hover', 'surface/primary-hover'],
  ['Pressed', 'surface/primary-press'],
  ['Viền phụ', 'border/secondary-muted'],
  ['Chữ phụ', 'text/secondary'],
];

export default function ColorShowcase() {
  const total = catalog.primitives.length + catalog.aliases.length;
  return <section className="sa-color-studio" aria-labelledby="sa-color-studio-title">
    <div className="sa-color-studio-heading">
      <div>
        <p className="sa-color-eyebrow">SDS · Color foundation</p>
        <h2 id="sa-color-studio-title">Bảng màu SmartAds</h2>
        <p>Xem thang màu gốc và Alias theo vai trò. Product chỉ Light; theme docs tách riêng.</p>
        <div className="sa-color-status"><span>Light · đang dùng</span><span>Dark · ngoài phạm vi sản phẩm</span></div>
      </div>
      <div className="sa-color-count" aria-label={`${total} color variables trong snapshot 16/11/2026`}>
        <strong>{total}</strong><span>{catalog.primitives.length} Primitives · {catalog.aliases.length} Alias</span>
        <small>Snapshot 16/11/2026</small>
      </div>
    </div>

    <div className="sa-color-mode" aria-label="Ví dụ alias Light đang dùng cho sản phẩm">
      <div className="sa-color-mode-title"><span className="sa-color-mode-dot" /> <h3>Alias Light theo vai trò</h3><span>Ví dụ từ Figma</span></div>
      <div className="sa-color-role-list">
        {roles.map(([title, token]) => {
          const value = aliasMap.get(token)?.resolvedValues[light];
          return <div className="sa-color-role" key={token}>
            <span className="sa-color-role-chip" style={{ backgroundColor: value }} />
            <span className="sa-color-role-name"><b>{title}</b><code>{token}</code></span>
            <code className="sa-color-role-value">{value?.toUpperCase()}</code>
          </div>;
        })}
      </div>
    </div>

  </section>;
}
