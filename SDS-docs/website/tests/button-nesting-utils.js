import { expect } from '@playwright/test';

// The embedded Button is one native <button>; every interaction state is CSS on that element.
const look = locator => locator.evaluate(element => {
  const pick = (pseudo, names) => { const style = getComputedStyle(element, pseudo); return names.map(name => style.getPropertyValue(name)); };
  return JSON.stringify([
    pick(null, ['background-color', 'background-image', 'color', 'border-color', 'box-shadow', 'opacity', 'outline-style']),
    pick('::before', ['background-color', 'background-image', 'opacity', 'box-shadow']),
    pick('::after', ['box-shadow', 'border-color', 'opacity', 'content']),
    [...element.children].map(child => { const style = getComputedStyle(child); return [style.color, style.opacity, style.backgroundColor]; }),
  ]);
});

export async function expectNestedButton(page, button) {
  const anatomy = await button.evaluate(element => ({
    tag: element.tagName,
    nested: element.querySelectorAll('button, .sa-button-frame, [class*="sa-button-n-"]').length,
    data: [...element.querySelectorAll('*'), element].flatMap(node => node.getAttributeNames()).filter(name => /^data-sa-(variant|source|node|state|states|base)$/.test(name)),
    children: [...element.children].map(child => child.className),
  }));
  expect(anatomy.tag).toBe('BUTTON');
  expect(anatomy.nested).toBe(0);
  expect(anatomy.data).toEqual([]);
  expect(anatomy.children.every(name => /^sa-button__(label|icon)/.test(name))).toBe(true);
  await button.evaluate(element => { element.ownerDocument.head.insertAdjacentHTML('beforeend', '<style data-test>*,*::before,*::after{transition:none!important}</style>'); });
  await page.mouse.move(1, 1);
  const rest = await look(button);
  await button.hover();
  const hover = await look(button);
  expect(hover, 'hover changes the button itself').not.toBe(rest);
  await page.mouse.down();
  expect(await look(button), 'active changes the button itself').not.toBe(hover);
  // Swallow the click, so releasing does not dismiss the toast.
  await button.evaluate(element => element.ownerDocument.addEventListener('click', event => { event.stopImmediatePropagation(); event.preventDefault(); }, { capture: true, once: true }));
  await page.mouse.up();
  await page.mouse.move(1, 1);
  await button.evaluate(element => element.blur());
  await page.keyboard.press('Shift');
  await button.evaluate(element => element.focus({ focusVisible: true }));
  expect(await button.evaluate(element => element.matches(':focus-visible'))).toBe(true);
  expect(await look(button), 'focus-visible changes the button itself').not.toBe(rest);
  await button.evaluate(element => { element.blur(); element.disabled = true; });
  expect(await look(button), 'disabled changes the button itself').not.toBe(rest);
  expect(await button.evaluate(element => getComputedStyle(element).cursor)).toBe('default');
  await button.evaluate(element => { element.disabled = false; });
}

export const oldButtonMarkup = /sa-button-frame|sa-button-n-|data-sa-(?:variant|source|node)|\d{3,}:\d+/;
