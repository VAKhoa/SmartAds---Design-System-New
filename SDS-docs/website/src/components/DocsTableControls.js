'use client';

import { useEffect } from 'react';

// Progressive enhancement shared by authored Markdown and React tables.
// No table content is copied or rewritten. Each toolbar is removed on route cleanup.
export default function DocsTableControls({ pageId }) {
  useEffect(() => {
    const cleanups = [];
    document.querySelectorAll('#main-content :is(.sa-table-scroll, .sa-wf-table-wrap, .sa-spacing-table-wrap)').forEach((region, index) => {
      const table = region.querySelector('table');
      if (!table || table.querySelectorAll('tbody tr').length < 8) return;
      const toolbar = document.createElement('div');
      toolbar.className = 'sa-table-toolbar';
      const label = document.createElement('span');
      label.textContent = 'Mật độ bảng';
      const group = document.createElement('div');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', `Mật độ bảng ${index + 1}`);
      const buttons = ['Thoáng', 'Gọn'].map((name, i) => {
        const button = document.createElement('button');
        button.type = 'button'; button.textContent = name;
        button.setAttribute('aria-pressed', String(i === 0));
        button.addEventListener('click', () => {
          region.dataset.density = i ? 'compact' : 'normal';
          buttons.forEach((item, j) => item.setAttribute('aria-pressed', String(i === j)));
        });
        group.append(button); return button;
      });
      toolbar.append(label, group);
      region.before(toolbar);
      region.classList.add('sa-table-managed');
      cleanups.push(() => { toolbar.remove(); region.classList.remove('sa-table-managed'); delete region.dataset.density; });
    });
    return () => cleanups.forEach(cleanup => cleanup());
  }, [pageId]);
  return null;
}
