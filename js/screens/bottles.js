// Old ideas wash ashore after a few days, asking to be changed.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, emptyState, shake } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz } from '../ui/fx.js';
import { SCAMPER } from '../data/banks.js';
import { finishSession, updateIdea } from '../core/game.js';
import { scoreIdea } from '../core/scoring.js';
import { checkIdea, wordCount } from '../core/text.js';
import { dayKey, daysBetween } from '../core/dates.js';
import { pick } from '../core/rng.js';
import { announce } from './results.js';

const AGE = 3;
const REST = 7;

export function bottleIdeas(state, today) {
  const age = (iso) => daysBetween(dayKey(new Date(iso)), today);
  return state.ideas.filter(
    (i) => i.fav && i.source !== 'chapeus' && age(i.createdAt) >= AGE && (!i.revisitedAt || age(i.revisitedAt) >= REST),
  );
}

export function bottlesScreen(ctx) {
  const back = () => ctx.router.go('#/oficina');
  const body = h('div', { class: 'stack' });
  const el = h('div', { class: 'page bottles' }, screenHeader('Garrafas na praia', { back }), body);

  function show() {
    const ready = bottleIdeas(ctx.store.get(), dayKey());
    if (!ready.length) {
      fill(body, emptyState('Nenhuma garrafa na areia hoje. Ideias guardadas voltam depois de três dias.',
        h('button', { type: 'button', class: 'btn', onclick: back }, 'Voltar à oficina'), 'sleep'));
      return;
    }
    const old = pick(Math.random, ready);
    const lever = pick(Math.random, SCAMPER);
    const days = daysBetween(dayKey(new Date(old.createdAt)), dayKey());
    const next = h('textarea', { class: 'idea-input', rows: '3', maxlength: '600', 'aria-label': 'A nova versão', placeholder: 'A nova versão…' });
    const markSeen = () => ctx.store.set(updateIdea(ctx.store.get(), old.id, { revisitedAt: new Date().toISOString() }));

    fill(
      body,
      h('div', { class: 'message' }, icon('bottle', 32), h('p', { class: 'muted' }, `Há ${days} dias você escreveu:`), h('p', { class: 'old-idea' }, old.text)),
      h('p', { class: 'lever' }, h('strong', null, `${lever.verb}. `), lever.ask),
      next,
      h('button', { type: 'button', class: 'btn pearl', onclick: save }, 'Guardar a nova versão'),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => { markSeen(); show(); } }, 'Devolver ao mar'),
    );

    function save() {
      const text = next.value.trim();
      if (!checkIdea(text, [old.text]).ok) {
        toast('Mude alguma coisa de verdade.');
        return shake(next);
      }
      const xp = scoreIdea({ text, position: 4 }).xp;
      markSeen();
      const { state, rewards } = finishSession(ctx.store.get(), {
        kind: 'tool', technique: 'garrafa', bottle: true,
        ideas: [{ text, xp, words: wordCount(text), type: old.type, label: `Nova versão de: ${old.text}`, fav: true }],
      });
      ctx.store.set(state);
      sound.finish();
      buzz([20, 40, 20]);
      toast(`Guardada. +${rewards.xp} XP`);
      announce(rewards.achievements);
      show();
    }
  }

  show();
  return { el };
}
