import catalog from '../data/color.generated.json';

const familyOrder = ['primary', 'neutral', 'green', 'green light', 'blue', 'red light', 'yellow', 'base', 'brand', 'semantic tokens', 'opacity', 'secondary dark'];
const opacityOrder = ['primary', 'green', 'blue', 'yellow', 'red', 'gray', 'black', 'white'];

function groupPath(name) {
  const parts = name.split('/');
  return parts[1] === 'brand' || parts[1] === 'opacity'
    ? parts.slice(0, 3).join('/')
    : parts.slice(0, 2).join('/');
}

const groups = new Map();
for (const item of catalog.primitives) {
  const path = groupPath(item.name);
  if (!groups.has(path)) groups.set(path, []);
  groups.get(path).push(item);
}

function groupRank(path) {
  const [, family, subgroup] = path.split('/');
  const major = familyOrder.indexOf(family);
  if (family === 'opacity') return [major, opacityOrder.indexOf(subgroup)];
  if (family === 'brand') return [major, subgroup === 'fpt' ? 0 : 1];
  return [major, 0];
}

const orderedGroups = [...groups].sort(([first], [second]) => {
  const a = groupRank(first);
  const b = groupRank(second);
  return a[0] - b[0] || a[1] - b[1] || first.localeCompare(second);
}).map(([path, entries]) => ({
  path,
  entries: entries.sort((a, b) => {
    const first = a.name.split('/').at(-1);
    const second = b.name.split('/').at(-1);
    return /^\d+$/.test(first) && /^\d+$/.test(second) ? Number(first) - Number(second) : 0;
  }),
}));

function rgba(hex) {
  const raw = hex.replace('#', '');
  const channels = [0, 2, 4].map(index => parseInt(raw.slice(index, index + 2), 16));
  return { channels, alpha: raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1 };
}

function blend(color, backdrop) {
  return color.channels.map((value, index) => value * color.alpha + backdrop[index] * (1 - color.alpha));
}

function luminance(rgb) {
  const linear = rgb.map(value => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrast(ink, surface) {
  const a = luminance(ink);
  const b = luminance(surface);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function labelInk(hex, backdrops) {
  const color = rgba(hex);
  const surfaces = backdrops.map(backdrop => blend(color, backdrop));
  const black = [0, 0, 0];
  const white = [255, 255, 255];
  const blackMin = Math.min(...surfaces.map(surface => contrast(black, surface)));
  const whiteMin = Math.min(...surfaces.map(surface => contrast(white, surface)));
  return blackMin >= whiteMin ? '#000000' : '#FFFFFF';
}

// Match --sa-docs-bg / --sa-docs-panel in globals.css and figma.generated.css.
const lightBackdrops = [[255, 255, 255], [247, 247, 248]];
const darkBackdrops = [[9, 9, 10], [31, 31, 31]];

function Scale({ path, entries }) {
  return <section className="sa-color-scale" aria-label={`Dãy màu ${path}`}>
    <div className="sa-color-scale-heading">
      <h3>{path}</h3>
      {path === 'color/secondary dark' && <span>DEPRECATED</span>}
    </div>
    <div className="sa-color-scale-scroll" role="region" tabIndex={0} aria-label={`Dãy màu ${path}, cuộn ngang để xem đủ màu`}>
      <ul className="sa-color-scale-track">
        {entries.map(item => {
          const hex = item.resolvedValues.Value.toUpperCase();
          const step = item.name.split('/').at(-1);
          const style = {
            '--sa-scale-color': hex,
            '--sa-scale-ink-light': labelInk(hex, lightBackdrops),
            '--sa-scale-ink-dark': labelInk(hex, darkBackdrops),
          };
          return <li className="sa-color-scale-tile" key={item.id} style={style} title={`${item.name} · ${hex}`} aria-label={`${item.name}: ${hex}`}>
            <span className="sa-color-scale-step">{step}</span>
            <code className="sa-color-scale-hex">{hex}</code>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

export default function PrimitiveScaleGallery() {
  return <div className="sa-color-scales" aria-label="Danh mục màu gốc SmartAds">
    {orderedGroups.map(group => <Scale key={group.path} {...group} />)}
  </div>;
}
