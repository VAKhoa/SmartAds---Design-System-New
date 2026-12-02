import ComponentReference from './ComponentReference';
import source from '../data/button-source.json';

export default function ButtonReference() {
  return <ComponentReference kind="button" id="components/button" suppliedSource={source}/>;
}
