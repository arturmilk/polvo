// Two old ideas, one child.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, emptyState, shake } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz } from '../ui/fx.js';
import { finishSession } from '../core/game.js';
import { scoreIdea } from '../core/scoring.js';
import { checkIdea, wordCount } from '../core/text.js';
import { sample } from '../core/rng.js';
import { announce } from './results.js';

export function marryScreen(ctx) {
  const pool = ctx.store.get().ideas.filter((i) => i.fav && i.source !== 'chapeus');
  const back = () => ctx.router.go('#/oficina');

  if (pool.length < 2) {
    return {
      el: h('div', { class: 'page' }, screenHeader('Casamento de ideias', { back }),
        emptyState('Guarde pelo menos duas ideias para casar uma com a outra.',
          h('button', { type: 'button', class: 'btn', onclick: () => ctx.router.go('#/colisor') }, 'Criar no colisor'))),
    };
  }

  let pair = sample(Math.random, pool, 2);
  const couple = h('div', { class: 'couple' });
  const child = h('textarea', { class: 'idea-input', rows: '3', maxlength: '600', 'aria-label': 'A ideia que nasce', placeholder: 'O que nasce desse casamento?' });

  const paint = () =>
    fill(couple, h('p', { class: 'spouse' }, pair[0].text), h('span', { class: 'and', 'aria-label': 'com' }, '+'), h('p', { class: 'spouse' }, pair[1].text));

  function save() {
    const text = child.value.trim();
    if (!checkIdea(text, pair.map((p) => p.text)).ok) {
      toast('Escreva algo novo que junte as duas.');
      return shake(child);
    }
    const xp = scoreIdea({ text, position: 4 }).xp; // combining is already past the obvious
    const { state, rewards } = finishSession(ctx.store.get(), {
      kind: 'tool', technique: 'casamento', marriage: true,
      ideas: [{ text, xp, words: wordCount(text), type: pair[0].type, label: `${pair[0].text} + ${pair[1].text}`, fav: true }],
    });
    ctx.store.set(state);
    child.value = '';
    sound.finish();
    buzz([20, 40, 20]);
    toast(`Nasceu! Guardada no banco. +${rewards.xp} XP`);
    announce(rewards.achievements);
    pair = sample(Math.random, pool, 2);
    paint();
  }

  const el = h(
    'div',
    { class: 'page marry' },
    screenHeader('Casamento de ideias', { back }),
    couple,
    h('button', { type: 'button', class: 'btn secondary', onclick: () => { pair = sample(Math.random, pool, 2); paint(); buzz(10); } }, icon('shuffle', 20), 'Outro par'),
    child,
    h('button', { type: 'button', class: 'btn pearl', onclick: save }, 'Registrar o nascimento'),
  );
  paint();
  return { el };
}
