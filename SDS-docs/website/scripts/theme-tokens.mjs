// Danh sách token Figma mà theme website (figma.generated.css) lấy từ snapshot.
// generate-theme.mjs và scripts/build-tokens.mjs cùng đọc file này để nhóm "A" (khớp Figma + repo) không bị lệch.

export const colorNames = [
  'background/neutral', 'background/secondary', 'background/primary-selected',
  'background/gray', 'text/on-primary-black-inverse', 'text/on-primary-black-weak',
  'text/primary-white', 'text/primary-green', 'text/secondary',
  'border/gray-muted', 'border/primary', 'border/primary-hover',
  'border/secondary-hover', 'text/accent-hover',
  // Tag trạng thái sidebar (website-ui-rules.md, mục Tag sidebar), tag Error: nền và viền Light, viền Dark
  // (border/error có Light và Dark cùng trỏ color/red light/500, không có alias treo).
  'surface/danger-muted', 'border/error-muted', 'border/error',
];

export const dimensionNames = ['spacing/xs', 'spacing/sm', 'spacing/md', 'spacing/xl', 'radius/sm', 'radius/md', 'radius/lg'];

// Primitive màu (collection "Primitives ", mode Value) thay cho hex hard-code trong CSS docs.
export const primitiveColorNames = [
  'color/primary/200', 'color/primary/300', 'color/primary/500',
  'color/neutral/950', 'color/neutral/400', 'color/neutral/700', 'color/base/white',
  // Tag trạng thái sidebar: In Review (yellow), BETA (blue), New (green); nền tối dùng color/opacity.
  'color/yellow/50', 'color/yellow/100', 'color/yellow/200', 'color/yellow/600', 'color/opacity/yellow/10',
  'color/blue/50', 'color/blue/100', 'color/blue/200', 'color/blue/400', 'color/opacity/blue/10',
  'color/green/50', 'color/green/100', 'color/green/200', 'color/green/500', 'color/opacity/green/8',
  'color/opacity/red/10',
];
