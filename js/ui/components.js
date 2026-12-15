import { h } from './dom.js';
import { icon } from './icons.js';
import { toast } from './overlay.js';
import { mascot } from './mascot.js';
import { inline } from '../core/markdown.js';

// pointerdown would move focus off the input and drop the phone keyboard.
const keepKeyboard = (event) => event.preventDefault();

export function composer({ placeholder = 'Sua ideia…', onSubmit, onHint, label }) {
  const input = h('input', {
    type: 'text', class: 'composer-input', placeholder, autocomplete: 'off', enterkeyhint: 'send',
    autocapitalize: 'sentences', maxlength: '240', 'aria-label': label ?? placeholder,
  });
  const el = h(
    'form',
    { class: 'composer', onsubmit: (e) => { e.preventDefault(); onSubmit(input.value.trim()); } },
    onHint && h('button', { type: 'button', class: 'btn round secondary', 'aria-label': 'Travei: me dá uma pista', onpointerdown: keepKeyboard, onclick: onHint }, icon('bulb')),
    input,
    h('button', { type: 'submit', class: 'btn round', 'aria-label': 'Enviar', onpointerdown: keepKeyboard }, icon('send')),
  );
  return { el, input };
}

export function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth; // restart the animation
  el.classList.add('shake');
}

export function starRow(count, { size = 20, animate = false } = {}) {
  return h(
    'span',
    { class: `stars ${animate ? 'stars-in' : ''}`, role: 'img', 'aria-label': `${count} de 3 estrelas` },
    [1, 2, 3].map((n) => h('span', { class: n <= count ? 'star on' : 'star', style: { '--i': n } }, icon('star', size))),
  );
}

export function bar(value, label) {
  const pct = Math.max(0, Math.min(1, value));
  return h(
    'div',
    { class: 'bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct * 100)), 'aria-label': label },
    h('i', { style: { transform: `scaleX(${pct})` } }),
  );
}

export async function copyText(text, message = 'Copiado') {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast('Não consegui copiar neste navegador.');
  }
}

export async function shareText(text) {
  if (!navigator.share) return copyText(text, 'Copiado para você colar onde quiser');
  try {
    await navigator.share({ text });
  } catch {
    // the player closed the share menu
  }
}

export const screenHeader = (title, { back, right } = {}) =>
  h(
    'header',
    { class: 'screen-header' },
    back && h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Voltar', onclick: back }, icon('back')),
    h('h1', null, title),
    right,
  );

export const emptyState = (text, action, mood = 'think') =>
  h('div', { class: 'empty' }, mascot({ mood, size: 120 }), h('p', null, text), action);

export const segmented = (options, selected, onPick, label) =>
  h(
    'div',
    { class: 'segmented', role: 'group', 'aria-label': label },
    options.map(([value, text]) =>
      h('button', { type: 'button', 'aria-pressed': String(value === selected), onclick: () => onPick(value) }, text),
    ),
  );

/** Parsed inline segments (see core/markdown.js) as text and elements, never as markup. */
export const segments = (parts) => parts.map((part) => (part.t === 'text' ? part.v : h(part.t === 'b' ? 'strong' : 'em', null, part.v)));

/** **bold** and *italic* from content files, as elements. */
export const rich = (text) => segments(inline(text));
