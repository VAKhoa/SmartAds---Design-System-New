import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import ComponentReference from './ComponentReference';

// Build-time read of the handoff copy inside the website (never the task folder).
const read = name => readFileSync(join(process.cwd(), 'src/lib/label/native', name), 'utf8').replace(/\r\n/g, '\n');

export default function LabelReference() {
  return <ComponentReference kind="label" id="components/label" suppliedSource={{ css: read('label.css'), js: read('label.js'), avatarCss: read('avatar.css') }}/>;
}
