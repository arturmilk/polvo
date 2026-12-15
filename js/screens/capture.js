// Catch an idea before it swims away: one sheet, reachable from anywhere.
import { h, fill } from '../ui/dom.js';
import { segmented, shake } from '../ui/components.js';
import { openSheet, toast } from '../ui/overlay.js';
import { sound, buzz } from '../ui/fx.js';
import { addIdea } from '../core/game.js';
import { checkIdea } from '../core/text.js';
import { announce } from './results.js';

export const IDEA_TYPES = [['livre', 'Solta'], ['historia', 'História'], ['piada', 'Piada'], ['negocio', 'Negócio']];

export function openCapture(ctx, { text = '', onSaved } = {}) {
  let type = 'livre';
  const input = h('textarea', { class: 'idea-input', rows: '4', maxlength: '2000', placeholder: 'Antes que ela nade embora…', 'aria-label': 'Ideia' });
  input.value = text;
  const tabs = h('div');
  const paint = () => fill(tabs, segmented(IDEA_TYPES, type, (t) => { type = t; paint(); }, 'Tipo'));
  paint();

  function save() {
    const value = input.value.trim();
    if (!checkIdea(value).ok) {
      input.focus();
      return shake(input);
    }
    const { state, achievements } = addIdea(ctx.store.get(), { text: value, type, source: 'captura' });
    ctx.store.set(state);
    sound.pearl();
    buzz(20);
    sheet.close(() => {
      toast('Ideia guardada');
      announce(achievements);
      onSaved?.();
    });
  }

  const sheet = openSheet(
    h('div', { class: 'stack' }, h('h2', null, 'Capturar ideia'), input, tabs, h('button', { type: 'button', class: 'btn', onclick: save }, 'Guardar')),
    { label: 'Capturar ideia' },
  );
  input.focus();
  return sheet;
}
