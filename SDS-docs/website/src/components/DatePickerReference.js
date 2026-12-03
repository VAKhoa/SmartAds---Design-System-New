import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import ComponentReference from './ComponentReference';

const read = name => readFileSync(join(process.cwd(), 'src/lib/date-picker/native', name), 'utf8').replace(/\r\n/g, '\n');
export default function DatePickerReference() {
  return <ComponentReference kind="date-picker" id="components/date-picker" suppliedSource={{ css: read('date-picker.css'), js: read('date-picker.js') }}/>;
}
