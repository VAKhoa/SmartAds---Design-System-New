import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import ComponentReference from './ComponentReference';

// Build-time read of the handoff copy inside the website (never the task folder).
const read = name => readFileSync(join(process.cwd(), 'src/lib/alert/native', name), 'utf8').replace(/\r\n/g, '\n');

export default function AlertReference() {
  return <ComponentReference kind="alert" id="components/alert" suppliedSource={{ css: read('alert.css'), html: read('alert.html'), js: read('alert.js'), slotCss: read('button-slot.css'), slotHtml: read('button-slot.html') }}/>;
}
