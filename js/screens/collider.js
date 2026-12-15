// Slot machine of premises: lock what you like, shake for the rest.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, segmented, shake } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz } from '../ui/fx.js';
import { REELS } from '../data/banks.js';
import { finishSession, addIdea } from '../core/game.js';
import { scoreIdea } from '../core/scoring.js';
import { checkIdea, wordCount } from '../core/text.js';
import { pick } from '../core/rng.js';
import { announce } from './results.js';

const KINDS = [['historia', 'História'], ['piada', 'Piada'], ['negocio', 'Negócio']];
const FROM_INTEREST = { historias: 'historia', piadas: 'piada', negocios: 'negocio' };
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export function sentence(kind, [a, b, c, d]) {
  if (kind === 'historia') return `${cap(a)} ${b} precisa ${c}. Porém, ${d}.`;
  if (kind === 'piada') return `Uma piada sobre ${a}, na voz de ${b}, com ${c}, em tom de ${d}.`;
  return `Um negócio para ${a} que ${b}. Formato: ${c}. Regra: ${d}.`;
}

export function colliderScreen(ctx) {
  let kind = FROM_INTEREST[ctx.store.get().profile.interest] ?? 'historia';
  let values = [];
  let locks = [];
  let spinning = [];
  let lastShake = 0;

  const reels = h('div', { class: 'reels' });
  const premise = h('p', { class: 'premise', 'aria-live': 'polite' });
  const idea = h('textarea', { class: 'idea-input', rows: '3', maxlength: '600', placeholder: 'O que sai daí?', 'aria-label': 'Sua ideia' });
  const tabs = h('div', null);

  const stopSpin = () => {
    spinning.forEach(clearInterval);
    spinning = [];
  };

  function paint() {
    fill(tabs, segmented(KINDS, kind, choose, 'Tipo de ideia'));
    fill(
      reels,
      REELS[kind].map((reel, i) =>
        h(
          'button',
          {
            type: 'button', class: 'reel', 'aria-pressed': String(Boolean(locks[i])),
            'aria-label': `${reel.label}: ${values[i]}. ${locks[i] ? 'Travado' : 'Toque para travar'}`,
            onclick: () => {
              locks[i] = !locks[i];
              buzz(10);
              paint();
            },
          },
          h('small', null, reel.label),
          h('span', { class: 'reel-value' }, values[i]),
          icon(locks[i] ? 'lock' : 'unlock', 18),
        ),
      ),
    );
    premise.textContent = sentence(kind, values);
  }

  function roll({ animate = true } = {}) {
    stopSpin();
    const next = REELS[kind].map((reel, i) => (locks[i] ? values[i] : pick(Math.random, reel.options)));
    values = next.slice();
    paint();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || calm || document.hidden) return;
    [...reels.children].forEach((node, i) => {
      if (locks[i]) return;
      const label = node.querySelector('.reel-value');
      let turns = 5 + i * 2;
      node.classList.add('rolling');
      const id = setInterval(() => {
        turns -= 1;
        label.textContent = turns > 0 ? pick(Math.random, REELS[kind][i].options) : next[i];
        if (turns > 0) return;
        clearInterval(id);
        node.classList.remove('rolling');
        sound.drop(i * 3 + 1);
      }, 70);
      spinning.push(id);
    });
    buzz([15, 30, 15]);
  }

  function choose(next) {
    if (next === kind) return;
    kind = next;
    values = [];
    locks = [];
    roll({ animate: false });
  }

  function save() {
    const text = idea.value.trim();
    const verdict = checkIdea(text);
    if (!verdict.ok) {
      toast('Escreva a sua ideia primeiro.');
      return shake(idea);
    }
    const xp = scoreIdea({ text, position: 1 }).xp;
    const { state, rewards } = finishSession(ctx.store.get(), {
      kind: 'tool', technique: 'colisor',
      ideas: [{ text, xp, words: wordCount(text), type: kind, label: sentence(kind, values), fav: true }],
    });
    ctx.store.set(state);
    idea.value = '';
    sound.right();
    buzz(20);
    toast(`Guardada no banco. +${rewards.xp} XP`);
    announce(rewards.achievements);
  }

  function keepPremise() {
    const { state, achievements } = addIdea(ctx.store.get(), { text: sentence(kind, values), type: kind, source: 'colisor', label: 'Premissa do colisor' });
    ctx.store.set(state);
    sound.pearl();
    toast('Premissa guardada');
    announce(achievements);
  }

  // shaking the phone re-rolls
  function onMotion(event) {
    const a = event.accelerationIncludingGravity;
    if (!a) return;
    const force = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
    if (force > 24 && Date.now() - lastShake > 900) {
      lastShake = Date.now();
      roll();
    }
  }
  addEventListener('devicemotion', onMotion);

  const el = h(
    'div',
    { class: 'page collider' },
    screenHeader('Colisor', { back: () => ctx.router.go('#/oficina') }),
    tabs,
    reels,
    h('button', { type: 'button', class: 'btn', onclick: () => roll() }, icon('shuffle', 20), 'Sortear'),
    h('p', { class: 'muted small center' }, 'Toque numa peça para travar. No celular, pode chacoalhar.'),
    premise,
    idea,
    h('button', { type: 'button', class: 'btn pearl', onclick: save }, 'Guardar minha ideia'),
    h('button', { type: 'button', class: 'btn ghost', onclick: keepPremise }, 'Guardar só a premissa'),
  );
  roll({ animate: false });

  return {
    el,
    cleanup() {
      stopSpin();
      removeEventListener('devicemotion', onMotion);
    },
  };
}
