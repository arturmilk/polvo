import { h } from './dom.js';

let current = null;

/** Bottom sheet. It takes one history entry, so the Android back button closes it. */
export function openSheet(content, { label = 'Detalhes' } = {}) {
  const reuseEntry = Boolean(current);
  current?.destroy();

  const layer = document.getElementById('overlay');
  const backdrop = h('div', { class: 'backdrop' });
  const sheet = h(
    'div',
    { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': label, tabindex: '-1' },
    h('div', { class: 'sheet-grip', 'aria-hidden': 'true' }),
    content,
  );
  const previousFocus = document.activeElement;
  layer.append(backdrop, sheet);
  if (!reuseEntry) history.pushState({ sheet: true }, '');

  const handle = {
    el: sheet,
    pending: null,
    close(then) {
      if (current !== handle) return then?.();
      handle.pending = then ?? null;
      history.back();
    },
    destroy() {
      if (current !== handle) return;
      current = null;
      for (const el of [backdrop, sheet]) el.classList.add('closing');
      setTimeout(() => {
        backdrop.remove();
        sheet.remove();
      }, 220);
      previousFocus?.focus?.({ preventScroll: true });
      const next = handle.pending;
      handle.pending = null;
      next?.();
    },
  };

  backdrop.addEventListener('click', () => handle.close());
  current = handle;
  sheet.focus({ preventScroll: true });
  return handle;
}

export const closeSheet = (then) => (current ? current.close(then) : then?.());

addEventListener('popstate', () => current?.destroy());
addEventListener('keydown', (event) => {
  if (event.key === 'Escape') current?.close();
});

/** A short message; with `action`, it stays longer so it can be tapped (used for undo). */
export function toast(message, { action, onAction, ms = 2600 } = {}) {
  const box = document.getElementById('toasts');
  const el = h('div', { class: 'toast' }, h('span', null, message));
  if (action) {
    el.append(h('button', { class: 'toast-action', type: 'button', onclick: () => { el.remove(); onAction(); } }, action));
  }
  box.replaceChildren(el);
  setTimeout(() => {
    el.classList.add('closing');
    setTimeout(() => el.remove(), 200);
  }, action ? 6000 : ms);
}

export function confirmSheet({ title, text, yes, no = 'Cancelar', danger = false, onYes }) {
  const sheet = openSheet(
    h(
      'div',
      { class: 'stack' },
      h('h2', null, title),
      h('p', null, text),
      h('button', { class: `btn ${danger ? 'danger' : ''}`, type: 'button', onclick: () => sheet.close(onYes) }, yes),
      h('button', { class: 'btn secondary', type: 'button', onclick: () => sheet.close() }, no),
    ),
    { label: title },
  );
  return sheet;
}
