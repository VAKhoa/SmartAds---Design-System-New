import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import ComponentReference from './ComponentReference';

// Build-time read of the handoff copy inside the website (never the task folder).
const read = name => readFileSync(join(process.cwd(), 'src/lib/button-group/native', name), 'utf8').replace(/\r\n/g, '\n');

export default function ButtonGroupReference() {
  return <ComponentReference kind="button-group" id="components/button-group" suppliedSource={{ css: read('button-group.css'), html: read('button-group.html'), js: read('button-group.js'), slotCss: read('button-slot.css'), slotHtml: read('button-slot.html') }}/>;
}
