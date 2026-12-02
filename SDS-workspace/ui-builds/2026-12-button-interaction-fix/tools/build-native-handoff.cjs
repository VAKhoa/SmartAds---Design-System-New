// Generate the new interactive handoff from the canonical Builder renderer.
// Requires an explicit stable renderer hash; never rewrites the earlier task.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');

const task = path.resolve(__dirname, '..');
const repo = path.resolve(task, '../../..');
const previous = path.resolve(task, '../2026-11-button-component/out');
const out = path.join(task, 'out');
const native = path.join(out, 'native');
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const write = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value); };

(async () => {
  const expected = process.argv[process.argv.indexOf('--renderer-sha') + 1];
  if (!process.argv.includes('--renderer-sha') || !/^[a-f\d]{64}$/i.test(expected || '')) throw new Error('Supply --renderer-sha <stable canonical SHA256>');
  const modulePath = path.join(repo, 'SDS-docs/website/src/lib/button-component.js');
  if (hash(modulePath) !== expected.toLowerCase()) throw new Error('Canonical renderer changed; wait for Builder stable checkpoint');
  const baseFile = path.join(previous, 'button-source.json');
  const overlayFile = path.join(task, 'source/button-recipes.json');
  const source = JSON.parse(fs.readFileSync(baseFile, 'utf8'));
  const overlay = JSON.parse(fs.readFileSync(overlayFile, 'utf8'));
  if (hash(baseFile) !== overlay.meta.baseSourceSha256) throw new Error('Immutable full source hash differs from recipe baseline');
  const { createButtonRenderer } = await import(pathToFileURL(modulePath));
  const renderer = createButtonRenderer(source);
  const groups = [
    ...overlay.examples.map(example => ({ title: example.title, caption: example.caption, items: example.items })),
    { title: 'Do · Nhãn rõ hành động', caption: `${overlay.guidelineCaptions.context}. ${overlay.guidelineCaptions.do}`, items: overlay.guidelines.do },
    { title: "Don't · Nhãn mơ hồ", caption: `${overlay.guidelineCaptions.context}. ${overlay.guidelineCaptions.dont}`, items: overlay.guidelines.dont },
  ];
  const results = [];
  for (const group of groups) {
    group.outputs = group.items.map(item => {
      const rendered = renderer.render(item.id, item);
      if ((rendered.html.match(/<button\b/g) || []).length !== 1) throw new Error(`Expected one native button for ${item.id}`);
      if ((rendered.html.match(/\bsa-button-content\b/g) || []).length !== 1) throw new Error(`Expected one interactive content tree for ${item.id}`);
      if (rendered.html.includes('data-sa-preview-state')) throw new Error(`Static source forcing leaked into interactive handoff: ${item.id}`);
      results.push(rendered);
      return rendered;
    });
  }
  const html = results.map(result => result.html).join('\n');
  const css = [...new Set(results.flatMap(result => result.css.split('\n')))].join('\n');
  const js = [...new Set(results.map(result => result.js).filter(Boolean))].join('\n');
  write(path.join(native, 'button.html'), html);
  write(path.join(native, 'button.css'), css);
  if (js) write(path.join(native, 'button.js'), js);
  else if (fs.existsSync(path.join(native, 'button.js'))) fs.unlinkSync(path.join(native, 'button.js'));
  write(path.join(native, 'button-component.js'), fs.readFileSync(modulePath));
  write(path.join(out, 'button-recipes.json'), fs.readFileSync(overlayFile));

  const dependencies = [];
  for (const dependency of [...source.assets, ...source.fonts]) {
    if (!dependency.file || !dependency.publicPath?.startsWith('/')) throw new Error('Missing exact dependency source/public path');
    const input = path.resolve(previous, dependency.file);
    const output = path.resolve(out, `.${dependency.publicPath}`);
    if (!input.startsWith(`${previous}${path.sep}`) || !output.startsWith(`${out}${path.sep}`)) throw new Error('Dependency escapes handoff root');
    if (hash(input) !== dependency.sha256) throw new Error(`Dependency hash mismatch: ${dependency.file}`);
    write(output, fs.readFileSync(input));
    dependencies.push({ publicPath: dependency.publicPath, sha256: hash(output) });
  }
  const license = path.join(previous, 'fonts/public-sans/OFL.txt');
  if (!fs.existsSync(license)) throw new Error('Public Sans license missing');
  write(path.join(out, 'fonts/public-sans/OFL.txt'), fs.readFileSync(license));
  dependencies.push({ publicPath: '/fonts/public-sans/OFL.txt', sha256: hash(license) });
  write(path.join(native, 'demo.css'), 'body{margin:0;padding:32px;background:#fff;color:#1f1f1f;font:16px/1.6 "Public Sans",sans-serif}main{max-width:1100px;margin:auto}section{margin-block:32px}.samples{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:24px;border:1px solid #EAECF0;border-radius:12px}h1{font-size:24px}h2{font-size:20px}');
  const sections = groups.map(group => `<section><h2>${escape(group.title)}</h2><p>${escape(group.caption)}</p><div class="samples">${group.outputs.map(output => output.html).join('\n')}</div></section>`).join('\n');
  write(path.join(native, 'index.html'), `<!doctype html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Button — interactive native handoff</title><link rel="stylesheet" href="button.css"><link rel="stylesheet" href="demo.css"></head><body><main><h1>Button — interactive native handoff</h1><p>Ví dụ minh họa; source27/11, supplement30/11, text slots01/12. Không phải workflow sản phẩm đã duyệt.</p>${sections}</main>${js ? '<script src="button.js"></script>' : ''}</body></html>`);
  const report = {
    status: 'GENERATED-AWAITING-INDEPENDENT-INTERACTION-VERIFICATION',
    sourceSha256: hash(baseFile), recipeSha256: hash(overlayFile), canonicalModuleSha256: hash(modulePath),
    interactiveButtonCount: results.length, recipeIds: [...new Set(groups.flatMap(group => group.items.map(item => item.id)))],
    htmlSha256: hash(path.join(native, 'button.html')), cssSha256: hash(path.join(native, 'button.css')),
    jsSha256: js ? hash(path.join(native, 'button.js')) : null,
    staticMatrixIncluded: false, forcedPreviewStateIncluded: false, dependencies,
    files: ['native/index.html', 'native/button.html', 'native/button.css', ...(js ? ['native/button.js'] : []), 'native/demo.css', 'native/button-component.js', 'button-recipes.json'],
  };
  write(path.join(out, 'native-handoff-check.json'), JSON.stringify(report, null, 2));
  write(path.join(out, 'README.md'), '# Button interactive native handoff\n\nServe **out** as the HTTP root; open `/native/`. Do not use file://.\n\n- Copy `native/button.html` with `native/button.css` and `button.js` when emitted; preserve `/figma/button/` and `/fonts/public-sans/` exact assets/font/OFL. No framework runtime is needed. `demo.css` only styles the demonstration host.\n- Five native examples use the same canonical renderer as the website: Lưu/Hủy, icon-only, Do Lưu thay đổi and Don\'t OK. Text and context are illustrative slots, not a released SmartAds workflow.\n- Interactive output uses the same button/content through hover, focus and press. The unchanged3.045-row source matrix is separate; forced static-state markup is not copied into this handoff.\n- Reproduce with this task\'s `tools/build-native-handoff.cjs --renderer-sha <stable SHA256>`, the immutable earlier source manifest and `source/button-recipes.json`. The module copy records the canonical compiler; it is not a published component package.\n- Source values27/11/2026, icon/layout supplement30/11/2026. Source/native/UI tests have separate scopes; see this task\'s qa report for current verification.\n');
  console.log(JSON.stringify({ ...report, dependencies: dependencies.length, htmlBytes: Buffer.byteLength(html), cssBytes: Buffer.byteLength(css) }));
})();
