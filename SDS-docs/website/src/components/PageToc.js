'use client';

// "On this page" tree (approved by the user on 27/11/2026, see content/rules/website-ui-rules.md).
// Built from the rendered H2 (parent) and H3 (child) headings of the article, so Markdown pages
// and React reference pages share one source. Card/catalog headings and previews are skipped.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const IGNORED = [
  // Collapsed source/audit details stay out of the page outline, open or closed.
  'article article', 'li', 'figure', 'details', 'dialog', 'nav', 'aside', 'footer', 'button', 'a',
  '[hidden]', '[data-toc-ignore]', '.sa-ai-files', '.sa-title-block', '.sa-article-meta', '.sa-pagination',
].join(', ');
const slugify = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
const headingText = heading => heading.textContent.replace(/\s+/g, ' ').trim();

// Returns [{ id, text, children: [{ id, text }] }] and gives every used heading a stable, unique id.
function collect(root) {
  const tree = [];
  for (const heading of root.querySelectorAll('h2, h3')) {
    if (heading.parentElement?.closest(IGNORED) || !heading.getClientRects().length) continue;
    const text = headingText(heading);
    if (!text) continue;
    if (!heading.id) {
      const base = slugify(text);
      let id = base;
      for (let index = 1; document.getElementById(id); index += 1) id = `${base}-${index}`;
      heading.id = id;
    }
    const item = { id: heading.id, text, children: [] };
    if (heading.tagName === 'H3' && tree.length) tree[tree.length - 1].children.push(item);
    else tree.push(item);
  }
  return tree;
}

const flatten = tree => tree.flatMap(item => [item, ...item.children]);
const signature = tree => JSON.stringify(tree);
const anchorOffset = () => {
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sa-docs-header-height')) || 64;
  return header + 24;
};

export default function PageToc({ rootRef, onAvailabilityChange }) {
  const [tree, setTree] = useState([]);
  const [active, setActive] = useState('');
  const [rail, setRail] = useState(null);
  const listRef = useRef(null);
  const asideRef = useRef(null);
  const lock = useRef('');
  const flat = flatten(tree);
  const visible = flat.length >= 2;
  const group = tree.find(item => item.id === active || item.children.some(child => child.id === active))?.id || '';

  // Build (and rebuild when the article's DOM changes, e.g. catalog filters or late client rendering).
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let frame = 0;
    let previous = '';
    const build = () => {
      frame = 0;
      const next = collect(root);
      const key = signature(next);
      if (key !== previous) { previous = key; setTree(next); }
    };
    build();
    const observer = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(build); });
    observer.observe(root, { childList: true, subtree: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [rootRef]);

  useEffect(() => { onAvailabilityChange?.(visible); }, [visible, onAvailabilityChange]);
  useEffect(() => () => onAvailabilityChange?.(false), [onAvailabilityChange]);

  // Scroll-spy: the last heading whose top passed the fixed header is the one being read.
  useEffect(() => {
    if (!visible) return undefined;
    let frame = 0;
    const ids = flat.map(item => item.id);
    const update = () => {
      frame = 0;
      if (lock.current) { setActive(lock.current); return; }
      const offset = anchorOffset() + 8;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= offset) current = id; else break;
      }
      const scroller = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scroller.scrollHeight - 2) current = ids[ids.length - 1];
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const release = () => { if (lock.current) { lock.current = ''; schedule(); } };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(type, release, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.removeEventListener(type, release);
    };
  // flat is derived from tree; tree identity changes only when the headings change.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tree, visible]);

  // Green rail segment covers the active H2 group (the H2 and its H3 children).
  const measure = useCallback(() => {
    const list = listRef.current;
    const item = group && list?.querySelector(`[data-toc-group="${CSS.escape(group)}"]`);
    setRail(item ? { top: item.offsetTop, height: item.offsetHeight } : null);
  }, [group]);
  useIsoLayoutEffect(() => { measure(); }, [measure, tree, active]);
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure, visible]);

  // Keep the active entry inside the TOC's own scroll area without moving the page.
  useEffect(() => {
    const aside = asideRef.current;
    const link = active && aside?.querySelector(`a[href="#${CSS.escape(active)}"]`);
    if (!link || aside.scrollHeight <= aside.clientHeight) return;
    const box = aside.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.top < box.top + 40) aside.scrollTop -= box.top + 40 - target.top;
    else if (target.bottom > box.bottom - 24) aside.scrollTop += target.bottom - box.bottom + 24;
  }, [active]);

  function go(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || anchorOffset();
    lock.current = id;
    setActive(id);
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin), behavior: reduce ? 'auto' : 'smooth' });
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  if (!visible) return null;
  const link = item => <a href={`#${item.id}`} onClick={event => go(event, item.id)} aria-current={active === item.id ? 'location' : undefined}>{item.text}</a>;
  return <aside ref={asideRef} className="sa-page-toc">
    <nav aria-label="On this page">
      <p className="sa-page-toc-title" aria-hidden="true">On this page</p>
      <div ref={listRef} className="sa-page-toc-tree">
        <span className="sa-page-toc-indicator" aria-hidden="true" style={rail ? { top: rail.top, height: rail.height } : { opacity: 0 }}/>
        <ul className="sa-page-toc-list">
          {tree.map(item => <li key={item.id} data-toc-group={item.id} className={group === item.id ? 'sa-page-toc-group-active' : undefined}>
            {link(item)}
            {item.children.length > 0 && <ul>{item.children.map(child => <li key={child.id}>{link(child)}</li>)}</ul>}
          </li>)}
        </ul>
      </div>
    </nav>
  </aside>;
}
