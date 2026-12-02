// Framework-independent native source compiler. It consumes the dated Figma
// value dictionaries; it never draws vector paths or guesses missing assets.
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = value => Number.isFinite(value) ? String(value) : (() => { throw new Error(`Invalid Figma number: ${value}`); })();
const px = value => `${number(value)}px`;
const color = (value, alpha = value.a ?? 1) => `rgba(${number(value.r * 255)},${number(value.g * 255)},${number(value.b * 255)},${number(alpha)})`;
const align = { MIN: 'flex-start', MAX: 'flex-end', CENTER: 'center', SPACE_BETWEEN: 'space-between', BASELINE: 'baseline' };
const key = value => String(value).replaceAll(/[^a-zA-Z0-9_-]/g, '-');
const optionKey = options => {
  const entries = value => Object.entries(value || {}).sort(([a], [b]) => a.localeCompare(b));
  let hash = 2166136261;
  for (const char of JSON.stringify([options.label ?? null, entries(options.textSlots), entries(options.instanceValues)])) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return (hash >>> 0).toString(36);
};
const tuple = variant => JSON.stringify([variant.setId, ...Object.entries(variant.props).filter(([name]) => name !== 'State').sort(([a], [b]) => a.localeCompare(b))]);
const bindingAlias = value => {
  if (!value) return null;
  const aliases = (Array.isArray(value) ? value.flat(Infinity) : [value]).filter(Boolean);
  if (aliases.some(alias => !alias.id)) throw new Error('Unsupported Figma binding shape');
  const ids = new Set(aliases.map(alias => alias.id));
  if (ids.size > 1) throw new Error('Mixed Figma bindings require an explicit text-range mapping');
  return aliases[0] || null;
};

export function createButtonRenderer(source) {
  const variants = new Map(source.variants.map(variant => [variant.id, variant]));
  const variables = new Map((source.variables || []).map(variable => [variable.id, variable]));
  const assets = new Map((source.assets || []).map(asset => [asset.id || asset.publicPath, asset]));
  const slots = new Map((source.assetSlots || []).map(slot => [slot.renderTargetNodeId || slot.nodeId, slot]));
  const assetProofs = new Map((source.assetProofs || []).map(proof => [proof.id, proof]));
  const layoutSupplement = new Map((source.layoutSupplement || []).map(value => [value.nodeId, value]));
  const fonts = new Map((source.fonts || []).map(font => [`${font.family}:${font.weight}:${font.style || 'normal'}`, font]));
  const roots = new Map();
  const peerGroups = new Map();
  const families = source.families.map((family, familyIndex) => {
    const data = family.data || family;
    const styles = data.styles.map(row => Object.fromEntries(Array.from({ length: row.length / 2 }, (_, index) => [data.fields[row[index * 2]], data.values[row[index * 2 + 1]]])));
    const extendedStyles = new Map();
    function nodeStyle(row) {
      const supplement = layoutSupplement.get(row[0]);
      if (!supplement) return styles[row[4]];
      const fields = { strokesIncludedInLayout: supplement.strokesIncludedInLayout, itemReverseZIndex: supplement.itemReverseZIndex, counterAxisAlignContent: supplement.counterAxisAlignContent };
      const signature = JSON.stringify([row[4], ...Object.values(fields)]);
      if (!extendedStyles.has(signature)) extendedStyles.set(signature, { ...styles[row[4]], ...fields });
      return extendedStyles.get(signature);
    }
    const nodes = data.nodes.map((row, index) => ({ id: row[0], parent: row[1], type: data.values[row[2]], name: data.values[row[3]], style: nodeStyle(row), styleIndex: row[4], index, children: [], familyId: family.id || String(familyIndex) }));
    for (const node of nodes) if (node.parent >= 0) { node.parentNode = nodes[node.parent]; nodes[node.parent].children.push(node); }
    for (const item of data.variants) {
      const [id, , rootIndex] = Array.isArray(item) ? item : [item.id, item.setId, item.rootNodeIndex];
      roots.set(id, nodes[rootIndex]);
    }
    return { nodes };
  });
  for (const variant of variants.values()) {
    if (!roots.has(variant.id)) throw new Error(`Missing exact Button tree: ${variant.id}`);
    const group = tuple(variant);
    if (!peerGroups.has(group)) peerGroups.set(group, []);
    peerGroups.get(group).push(variant);
  }

  function statePeers(id) {
    const variant = variants.get(id);
    if (!variant) throw new Error(`Unknown Button variant: ${id}`);
    return variant.props.State ? peerGroups.get(tuple(variant)) : [variant];
  }

  function booleanProperties(id) {
    const refs = new Map();
    function visit(node) {
      const name = node.style.componentPropertyReferences?.visible;
      if (name) { if (!refs.has(name)) refs.set(name, []); refs.get(name).push(node); }
      node.children.forEach(visit);
    }
    visit(roots.get(id));
    const variant = variants.get(id);
    const set = source.sets.find(item => item.id === variant.setId);
    return [...refs].map(([name, nodes]) => {
      const values = [...new Set(nodes.map(node => node.style.visible !== false))];
      const blockedNodeIds = nodes.filter(node => {
        for (let parent = node.parentNode; parent; parent = parent.parentNode) if (slots.has(parent.id)) return true;
        return false;
      }).map(node => node.id);
      return { name, ...set.properties[name], value: values.length === 1 ? values[0] : undefined, nodeIds: nodes.map(node => node.id), supported: blockedNodeIds.length === 0, blockedNodeIds };
    }).filter(property => property.type === 'BOOLEAN');
  }

  function render(ids, options = {}) {
    const requested = (Array.isArray(ids) ? ids : [ids]).map(id => {
      if (!variants.has(id)) throw new Error(`Unknown Button variant: ${id}`);
      return variants.get(id);
    });
    const rules = new Map();
    const dependencies = new Map();
    const usedAssets = new Map();
    const usedFonts = new Map();
    const bindingTrace = [];
    const interactionRules = [];

    function bound(binding, observed, unit = '') {
      binding = bindingAlias(binding);
      if (!binding) return observed;
      const variable = variables.get(binding.id);
      bindingTrace.push({ id: binding.id, name: variable?.name, gate: variable?.gate || 'NOT FOUND', observed });
      // E and remote bindings remain evidence, rather than new consumed tokens.
      if (!variable || !['A', 'B'].includes(variable.gate)) return observed;
      if (!variable.cssName) throw new Error(`Missing canonical CSS name: ${binding.id}`);
      const resolved = variable.resolvedLight;
      if (!resolved || resolved.value == null) throw new Error(`Missing Light dependency: ${binding.id}`);
      let cssValue;
      if (resolved.type === 'COLOR' || (typeof resolved.value === 'object' && 'r' in resolved.value)) cssValue = color(resolved.value);
      else if (typeof resolved.value === 'number') cssValue = `${number(resolved.value)}${unit}`;
      else if (typeof resolved.value === 'string') cssValue = JSON.stringify(resolved.value);
      else throw new Error(`Unsupported Light dependency: ${binding.id}`);
      const previous = dependencies.get(variable.cssName);
      if (previous && previous !== cssValue) throw new Error(`Incompatible token units: ${variable.cssName}`);
      dependencies.set(variable.cssName, cssValue);
      return `var(${variable.cssName},${observed})`;
    }

    function measure(style, field, unit = 'px') {
      const value = style[field];
      return bound(style.boundVariables?.[field], `${number(value)}${unit}`, unit);
    }

    function paint(paint, binding) {
      if (paint.type !== 'SOLID') throw new Error(`Unimplemented source paint: ${paint.type}`);
      const opacity = paint.opacity ?? 1;
      const observed = color(paint.color, opacity);
      const alias = bindingAlias(paint.boundVariables?.color || binding);
      const variable = variables.get(alias?.id);
      const result = bound(alias, observed);
      if (!variable || !['A', 'B'].includes(variable.gate)) return result;
      const alpha = variable.resolvedLight.value.a ?? 1;
      if (Math.abs(alpha - opacity) < 0.000001) return result;
      if (alpha > 0 && opacity <= alpha) return `color-mix(in srgb,${result} ${number(opacity / alpha * 100)}%,transparent)`;
      throw new Error(`Paint alpha differs from bound Light value: ${alias.id}`);
    }

    function boxCss(node, parent, assetStop = false, stacking, textOverride = false) {
      const s = node.style;
      const css = ['box-sizing:border-box', 'position:relative', 'flex-shrink:0'];
      const absolute = parent && (s.layoutPositioning === 'ABSOLUTE' || !['HORIZONTAL', 'VERTICAL'].includes(parent.style.layoutMode));
      const sizes = {};
      if (absolute) {
        css.push('position:absolute');
        for (const [dimension, coordinate, start, end, axis] of [['width', 'x', 'left', 'right', 'horizontal'], ['height', 'y', 'top', 'bottom', 'vertical']]) {
          const position = s[coordinate] || 0;
          const parentSize = parent.style[dimension];
          const constraint = s.constraints?.[axis];
          if (constraint === 'STRETCH') {
            css.push(`${start}:${px(position)}`, `${end}:${px(parentSize - position - s[dimension])}`);
            sizes[dimension] = 'auto';
          } else if (constraint === 'MAX') css.push(`${end}:${px(parentSize - position - s[dimension])}`);
          else if (constraint === 'CENTER') {
            const offset = position - parentSize / 2;
            css.push(`${start}:calc(50% ${offset < 0 ? '-' : '+'} ${px(Math.abs(offset))})`);
          }
          else if (constraint === 'SCALE') {
            if (!(parentSize > 0)) throw new Error(`Invalid source scale constraint: ${node.id}`);
            css.push(`${start}:${number(position / parentSize * 100)}%`);
            sizes[dimension] = `${number(s[dimension] / parentSize * 100)}%`;
          } else css.push(`${start}:${px(position)}`);
        }
      }
      for (const [dimension, sizing] of [['width', s.layoutSizingHorizontal], ['height', s.layoutSizingVertical]]) {
        const horizontal = dimension === 'width';
        if (sizes[dimension] && !assetStop) css.push(`${dimension}:${sizes[dimension]}`);
        else if (assetStop) css.push(`${dimension}:${measure(s, dimension)}`);
        else if (sizing === 'FILL' && parent && (parent.style.layoutMode === (horizontal ? 'HORIZONTAL' : 'VERTICAL'))) css.push(`${dimension}:0`, 'flex-grow:1');
        else if (sizing === 'FILL') css.push(`${dimension}:100%`);
        else if (node.type === 'TEXT' && horizontal && textOverride && s.textAutoResize === 'WIDTH_AND_HEIGHT') css.push('width:max-content');
        else if (sizing === 'HUG' && ['HORIZONTAL', 'VERTICAL'].includes(s.layoutMode)) css.push(`${dimension}:max-content`);
        else css.push(`${dimension}:${measure(s, dimension)}`);
      }
      if (stacking !== undefined) css.push(`z-index:${stacking}`);
      // The downloaded SVG owns all paint at an asset stop, including root
      // strokes and clipping. Painting those again changes pixels/antialiasing.
      if (assetStop) { css.push('display:block'); return css.join(';'); }
      for (const field of ['minWidth', 'maxWidth', 'minHeight', 'maxHeight']) if (Number.isFinite(s[field])) css.push(`${field.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`)}:${measure(s, field)}`);
      if (['HORIZONTAL', 'VERTICAL'].includes(s.layoutMode)) {
        if (typeof s.strokesIncludedInLayout !== 'boolean' || typeof s.itemReverseZIndex !== 'boolean' || typeof s.counterAxisAlignContent !== 'string') throw new Error(`Missing complete Auto Layout flags: ${node.id}`);
        css.push('display:flex', `flex-direction:${s.layoutMode === 'HORIZONTAL' ? 'row' : 'column'}`, `justify-content:${align[s.primaryAxisAlignItems] || 'flex-start'}`, `align-items:${align[s.counterAxisAlignItems] || 'flex-start'}`);
        css.push(`gap:${measure(s, 'itemSpacing')}`, `padding:${['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].map(field => measure(s, field)).join(' ')}`);
        if (s.layoutWrap === 'WRAP') {
          if (!align[s.counterAxisAlignContent]) throw new Error(`Wrapped Auto Layout content needs explicit mapping: ${node.id}`);
          css.push('flex-wrap:wrap', `align-content:${align[s.counterAxisAlignContent]}`);
          const gaps = s.layoutMode === 'HORIZONTAL' ? ['counterAxisSpacing', 'itemSpacing'] : ['itemSpacing', 'counterAxisSpacing'];
          css.push(`gap:${gaps.map(field => measure(s, field)).join(' ')}`);
        }
      } else css.push('display:block');
      if (s.opacity !== undefined && s.opacity !== 1) css.push(`opacity:${number(s.opacity)}`);
      if (s.clipsContent) css.push('overflow:hidden');
      if (s.rotation) css.push(`transform:rotate(${number(-s.rotation)}deg)`, 'transform-origin:center');
      const corners = ['topLeftRadius', 'topRightRadius', 'bottomRightRadius', 'bottomLeftRadius'];
      if (corners.every(field => Number.isFinite(s[field]))) css.push(`border-radius:${corners.map(field => measure(s, field)).join(' ')}`);
      else if (Number.isFinite(s.cornerRadius)) css.push(`border-radius:${measure(s, 'cornerRadius')}`);
      const fills = (s.fills || []).filter(fill => fill.visible !== false);
      if (fills.length > 1) throw new Error(`Multiple source fills require explicit mapping: ${node.id}`);
      if (fills.length) css.push(`${node.type === 'TEXT' ? 'color' : 'background-color'}:${paint(fills[0], s.boundVariables?.fills?.[0])}`);
      const shadows = [];
      const strokes = (s.strokes || []).filter(stroke => stroke.visible !== false);
      if (strokes.length > 1) throw new Error(`Multiple source strokes require explicit mapping: ${node.id}`);
      if (strokes.length) {
        const weight = s.strokeWeight;
        if (!Number.isFinite(weight)) throw new Error(`Mixed source stroke: ${node.id}`);
        const tint = paint(strokes[0], s.boundVariables?.strokes?.[0]);
        if (s.strokesIncludedInLayout) {
          if (s.strokeAlign !== 'INSIDE') throw new Error(`Non-inside layout stroke requires explicit mapping: ${node.id}`);
          css.push(`border:${px(weight)} solid ${tint}`);
        } else if (s.strokeAlign === 'CENTER') shadows.push(`0 0 0 ${px(weight / 2)} ${tint}`, `inset 0 0 0 ${px(weight / 2)} ${tint}`);
        else shadows.push(`${s.strokeAlign === 'INSIDE' ? 'inset ' : ''}0 0 0 ${px(weight)} ${tint}`);
      }
      for (const effect of s.effects || []) if (effect.visible !== false) {
        if (!['DROP_SHADOW', 'INNER_SHADOW'].includes(effect.type)) throw new Error(`Unimplemented source effect: ${effect.type}`);
        shadows.push(`${effect.type === 'INNER_SHADOW' ? 'inset ' : ''}${px(effect.offset.x)} ${px(effect.offset.y)} ${px(effect.radius)} ${px(effect.spread || 0)} ${color(effect.color)}`);
      }
      if (shadows.length) css.push(`box-shadow:${shadows.join(',')}`);
      if (node.type === 'TEXT') {
        const weight = s.fontWeight || s.fontName.variationSettings?.wght;
        const fontStyle = /italic/i.test(s.fontName.style) ? 'italic' : 'normal';
        const font = fonts.get(`${s.fontName.family}:${weight}:${fontStyle}`);
        if (!font?.publicPath || !font.sha256) throw new Error(`Missing standalone font dependency: ${s.fontName.family} ${weight} ${fontStyle}`);
        usedFonts.set(font.publicPath, font);
        css.push(`font-family:${bound(s.boundVariables?.fontFamily, JSON.stringify(s.fontName.family))},sans-serif`, `font-weight:${number(s.fontWeight || s.fontName.variationSettings?.wght)}`, `font-size:${measure(s, 'fontSize')}`);
        const styleBinding = bindingAlias(s.boundVariables?.fontStyle);
        if (styleBinding) {
          const variable = variables.get(styleBinding.id);
          bindingTrace.push({ id: styleBinding.id, name: variable?.name, gate: variable?.gate || 'NOT FOUND', field: 'fontStyle', observed: s.fontName.style, observedNumericWeight: weight, note: 'Figma font-style names are not CSS font-weight values; native code uses the measured numeric weight.' });
        }
        css.push(`line-height:${s.lineHeight.unit === 'AUTO' ? 'normal' : `${number(s.lineHeight.value)}${s.lineHeight.unit === 'PERCENT' ? '%' : 'px'}`}`);
        css.push(`letter-spacing:${number(s.letterSpacing.value)}${s.letterSpacing.unit === 'PERCENT' ? 'em' : 'px'}`.replace(/letter-spacing:([\d.-]+)em/, (_, value) => `letter-spacing:${Number(value) / 100}em`));
        css.push(`text-align:${s.textAlignHorizontal === 'JUSTIFIED' ? 'justify' : s.textAlignHorizontal.toLowerCase()}`, 'white-space:pre', 'margin:0');
        css.push('display:flex', `align-items:${{ TOP: 'flex-start', CENTER: 'center', BOTTOM: 'flex-end' }[s.textAlignVertical] || 'flex-start'}`, `justify-content:${{ LEFT: 'flex-start', CENTER: 'center', RIGHT: 'flex-end' }[s.textAlignHorizontal] || 'flex-start'}`);
        css.push(`font-style:${fontStyle}`);
        if (s.textDecoration === 'UNDERLINE') css.push('text-decoration:underline');
        if (s.textCase === 'UPPER') css.push('text-transform:uppercase');
        if (s.textCase === 'LOWER') css.push('text-transform:lowercase');
      }
      return css.join(';');
    }

    function element(node, parent, values, view, path = 'root', parentPath) {
      const s = node.style;
      const bool = s.componentPropertyReferences?.visible;
      const visible = bool && Object.hasOwn(values, bool) ? values[bool] : s.visible !== false;
      if (!visible) return '';
      const slot = slots.get(node.id);
      if (['VECTOR', 'BOOLEAN_OPERATION', 'LINE'].includes(node.type) && !slot) throw new Error(`Exact asset slot missing: ${node.id}`);
      const stacking = parent?.style.itemReverseZIndex ? parent.children.length - parent.children.indexOf(node) : undefined;
      const layoutFlags = `${s.strokesIncludedInLayout ? 'stroke-layout' : 'stroke-paint'}-${s.itemReverseZIndex ? 'reverse' : 'normal'}-${key(s.counterAxisAlignContent || 'none')}`;
      let record;
      if (view) {
        record = view.nodes.get(path);
        if (!record) {
          record = { className: `${view.group}-n${view.nodes.size}`, id: node.id, children: new Set(), text: null };
          view.nodes.set(path, record);
        }
        if (parentPath) view.nodes.get(parentPath).children.add(path);
      }
      const className = record?.className || `sa-button-n-${key(node.familyId)}-${node.styleIndex}-${layoutFlags}-${parent?.styleIndex ?? 'root'}-${parent?.style.layoutMode || 'root'}-${stacking ?? 'auto'}${slot ? '-asset' : ''}`;
      const ruleSelector = view ? `${view.selector} .${className}` : `.${className}`;
      const replacement = view?.textOverrides.get(path) ?? options.textSlots?.[node.id] ?? options.label;
      rules.set(ruleSelector, boxCss(node, parent, Boolean(slot), stacking, replacement !== undefined));
      const attributes = `class="sa-button-node ${className}" data-sa-node="${escape(node.id)}"`;
      if (slot) {
        const asset = assets.get(slot.assetId || slot.publicPath) || slot;
        const format = asset.format?.toLowerCase();
        const proof = assetProofs.get(slot.boundaryProofId || slot.proofId);
        const slotId = slot.nodeId;
        const directBoundary = slot.sourceImageNodeId === node.id;
        const drawingOwned = slot.drawingResponsibility === 'whole-node' || slot.drawingResponsibility === 'glyph-only' && directBoundary;
        if (!drawingOwned || !slot.sourceImageNodeId || !directBoundary && slot.wholeNodeEquivalent !== true || (slot.renderTargetNodeId || slot.nodeId) !== node.id) throw new Error(`Missing asset drawing boundary proof: ${node.id}`);
        if (!asset.publicPath || !Number.isFinite(asset.width) || !Number.isFinite(asset.height)) throw new Error(`Incomplete exact asset slot: ${node.id}`);
        if (Math.abs(asset.width - s.width) > 0.001 || Math.abs(asset.height - s.height) > 0.001) throw new Error(`Asset intrinsic dimensions need an explicit slot transform: ${node.id}`);
        const approved = value => value && value.status === 'approved' && value.assetId === slot.assetId && (value.assetSha256 || value.fileSha256 || (format === 'svg' ? value.svgSha256 : undefined)) === asset.sha256 && value.width === asset.width && value.height === asset.height && value.browserVerified === true && value.slotIds?.includes(slotId);
        if (!approved(proof) || proof.drawingBoundaryVerified !== true) throw new Error(`Unapproved exact asset drawing group: ${slot.proofId || slot.boundaryProofId || slotId}`);
        function checkDescendants(child) {
          const property = child.style.componentPropertyReferences?.visible;
          if (property && Object.hasOwn(values, property) && values[property] !== (child.style.visible !== false)) throw new Error(`Boolean binding crosses composite asset boundary: ${child.id}`);
          child.children.forEach(checkDescendants);
        }
        node.children.forEach(checkDescendants);
        usedAssets.set(node.id, { nodeId: slotId, renderTargetNodeId: node.id, sourceImageNodeId: slot.sourceImageNodeId, publicPath: asset.publicPath, width: asset.width, height: asset.height, mode: slot.mode, proofId: slot.proofId });
        if (slot.mode === 'mask') {
          const maskProof = assetProofs.get(slot.proofId);
          if (format !== 'svg' || !approved(maskProof) || maskProof.monochrome !== true || maskProof.relativeAlpha !== 1 || maskProof.rootOpacity !== 1) throw new Error(`Unapproved asset mask group: ${slot.proofId || node.id}`);
          if (!slot.color || slot.color.a !== undefined && slot.color.a !== 1) throw new Error(`Missing exact opaque mask color: ${node.id}`);
          const maskClass = `sa-button-mask-${key(node.id)}`;
          const maskColor = paint({ type: 'SOLID', color: slot.color, opacity: slot.color.a ?? 1 }, slot.binding);
          const image = `url(${JSON.stringify(asset.publicPath)})`;
          rules.set(view ? `${ruleSelector}::before` : `.${maskClass}`, `${view ? 'content:"";' : ''}display:block;width:${px(asset.width)};height:${px(asset.height)};background-color:${maskColor};mask-image:${image};-webkit-mask-image:${image};mask-mode:alpha;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;mask-position:0 0;-webkit-mask-position:0 0;mask-size:${px(asset.width)} ${px(asset.height)};-webkit-mask-size:${px(asset.width)} ${px(asset.height)}`);
          if (view) return '';
          return `<span ${attributes}><span class="sa-button-glyph ${maskClass}" aria-hidden="true"></span></span>`;
        }
        if (slot.mode !== 'image') throw new Error(`Unknown source asset mode: ${slot.mode}`);
        if (!['svg', 'png'].includes(format)) throw new Error(`Unverified source image format: ${asset.format}`);
        if (view) {
          rules.set(`${ruleSelector}::before`, `content:"";display:block;width:${px(asset.width)};height:${px(asset.height)};background-image:url(${JSON.stringify(asset.publicPath)});background-size:100% 100%;background-repeat:no-repeat`);
          return '';
        }
        return `<span ${attributes}><img class="sa-button-glyph" src="${escape(asset.publicPath)}" alt="" width="${asset.width}" height="${asset.height}" draggable="false"></span>`;
      }
      const occurrences = new Map();
      const contents = node.type === 'TEXT' ? escape(replacement ?? s.characters) : node.children.map(child => {
        const role = JSON.stringify([child.type, child.name]);
        const occurrence = occurrences.get(role) || 0;
        occurrences.set(role, occurrence + 1);
        return element(child, node, values, view, `${path}/${role}/${occurrence}`, path);
      }).join('');
      if (record && node.type === 'TEXT') {
        if (record.text !== null && record.text !== contents) throw new Error(`State content differs at logical text slot: ${node.id}`);
        record.text = contents;
      }
      return `<span ${attributes}>${contents}</span>`;
    }

    const output = requested.map(variant => {
      const peers = statePeers(variant.id);
      const native = Boolean(variant.props.State);
      const values = options.instanceValues || {};
      if (!native) return `<span class="sa-button-art" data-sa-source="${escape(variant.id)}">${element(roots.get(variant.id), null, values)}</span>`;
      function label(node) { if (node.style.visible === false) return ''; return node.type === 'TEXT' ? options.textSlots?.[node.id] ?? options.label ?? node.style.characters : node.children.map(label).filter(Boolean).join(' '); }
      const accessibleName = options.accessibleName || label(roots.get(variant.id)) || '[Cần nhãn hành động]';
      const forced = options.staticState ? ` data-sa-preview-state="${escape(variant.props.State)}"` : '';
      const available = peers.map(peer => peer.props.State);
      const base = available.includes('Default') ? 'Default' : variant.props.State;
      const attributes = `data-sa-variant="${escape(variant.id)}" data-sa-base="${escape(base)}" data-sa-states="${escape(available.join(' '))}" aria-label="${escape(accessibleName)}"${variant.props.State === 'Disable' ? ' disabled' : ''}`;
      // Source specimens retain their exact selected tree. Interactive output
      // has one logical content tree: CSS changes its measured properties,
      // rather than displaying copies of the button's label and icons.
      if (options.staticState) return `<button type="button" class="sa-button" ${attributes}${forced}><span class="sa-button-content" aria-hidden="true">${element(roots.get(variant.id), null, values)}</span></button>`;
      const group = `sa-button-g-${key(peers.find(peer => peer.props.State === base)?.id || variant.id)}-${optionKey(options)}`;
      const nodes = new Map();
      const textOverrides = new Map();
      function readTextOverrides(node, path = 'root') {
        if (node.type === 'TEXT' && options.textSlots?.[node.id] !== undefined) textOverrides.set(path, options.textSlots[node.id]);
        if (slots.has(node.id)) return;
        const occurrences = new Map();
        for (const child of node.children) {
          const role = JSON.stringify([child.type, child.name]);
          const occurrence = occurrences.get(role) || 0;
          occurrences.set(role, occurrence + 1);
          readTextOverrides(child, `${path}/${role}/${occurrence}`);
        }
      }
      if (options.textSlots) peers.forEach(peer => readTextOverrides(roots.get(peer.id)));
      const conditions = {
        Default: ':not(:hover):not(:focus-visible):not(:active):not(:disabled)',
        Hover: ':hover:not(:focus-visible):not(:active):not(:disabled)',
        Focus: ':focus-visible:not(:active):not(:disabled)',
        Press: ':active:not(:disabled)', Disable: ':disabled',
      };
      for (const peer of [...peers].sort((a, b) => Number(b.props.State === base) - Number(a.props.State === base))) {
        const condition = conditions[peer.props.State];
        if (!condition) throw new Error(`Unsupported native Button state: ${peer.props.State}`);
        element(roots.get(peer.id), null, values, { nodes, group, textOverrides, selector: `.${group}${condition}` });
      }
      function content(path) {
        const node = nodes.get(path);
        return `<span class="sa-button-node ${node.className}" data-sa-node="${escape(node.id)}">${node.text ?? [...node.children].map(content).join('')}</span>`;
      }
      interactionRules.push(`.${group} .sa-button-node{display:none}`);
      return `<button type="button" class="sa-button ${group}" ${attributes}><span class="sa-button-content" aria-hidden="true">${content('root')}</span></button>`;
    });
    const html = output.join('\n');
    const tokenCss = [...dependencies].map(([name, value]) => `${name}:${value}`).join(';');
    const baseCss = `.sa-button,.sa-button-art{${tokenCss};display:inline-flex;position:relative;vertical-align:middle;flex-shrink:0;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:initial;appearance:none;isolation:isolate}.sa-button{cursor:pointer}.sa-button:disabled{cursor:default}.sa-button:focus{outline:none}.sa-button-content{display:inline-flex;pointer-events:none}.sa-button-glyph{display:block;max-width:none;flex-shrink:0;pointer-events:none}.sa-button-node{border:0}`;
    const fontCss = [...usedFonts.values()].map(font => `@font-face{font-family:${JSON.stringify(font.family)};font-style:${font.style || 'normal'};font-weight:${font.weight};src:url(${JSON.stringify(font.publicPath)}) format(${JSON.stringify(font.format || 'truetype')});font-display:swap}`).join('\n');
    return { html, items: requested.map((variant, index) => ({ id: variant.id, html: output[index] })), css: `${fontCss}\n${baseCss}\n${interactionRules.join('\n')}\n${[...rules].map(([selector, value]) => `${selector}{${value}}`).join('\n')}`, js: '', assets: [...usedAssets.values()], fonts: [...usedFonts.values()], bindings: bindingTrace };
  }

  return { render, statePeers, booleanProperties, variants: [...variants.values()], nodeCount: families.reduce((sum, family) => sum + family.nodes.length, 0) };
}

export function renderButtonRecipe(renderer, items) {
  if (!Array.isArray(items) || !items.length) throw new Error('Missing source-based Button example items');
  const output = items.map(item => renderer.render(typeof item === 'string' ? item : item.id, typeof item === 'string' ? {} : item));
  return {
    html: `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">${output.map(item => item.html).join('\n')}</div>`,
    css: [...new Set(output.flatMap(item => item.css.split('\n')))].join('\n'), js: '',
  };
}
