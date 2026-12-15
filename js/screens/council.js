// Strange people asking strange questions, and PO provocations.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, segmented, composer, shake } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz, bubbles } from '../ui/fx.js';
import { PERSONAS, PROVOCATIONS } from '../data/banks.js';
import { finishSession } from '../core/game.js';
import { scoreIdea } from '../core/scoring.js';
import { checkIdea, wordCount } from '../core/text.js';
import { pick } from '../core/rng.js';
import { pickFromBank } from './hatsroom.js';
import { announce } from './results.js';

export function councilScreen(ctx) {
  let mode = 'conselho';
  let persona = pick(Math.random, PERSONAS);
  let question = pick(Math.random, persona.questions);
  let provocation = pick(Math.random, PROVOCATIONS);
  const answered = [];

  const subject = h('textarea', { class: 'idea-input', rows: '2', maxlength: '300', 'aria-label': 'Sobre qual ideia', placeholder: 'Sobre qual ideia? (pode deixar em branco)' });
  subject.value = ctx.councilSubject ?? '';
  ctx.councilSubject = null;

  const tabs = h('div');
  const stage = h('div', { class: 'stage' });
  const list = h('ol', { class: 'ideas' });
  const box = composer({ placeholder: 'Sua resposta…', onSubmit: answer });

  const other = (current, list) => {
    let next = current;
    while (next === current) next = pick(Math.random, list);
    return next;
  };

  function paint() {
    fill(tabs, segmented([['conselho', 'Conselho'], ['po', 'Provocação']], mode, (m) => { mode = m; paint(); }, 'Modo'));
    if (mode === 'conselho') {
      fill(
        stage,
        h('div', { class: 'persona' }, h('span', { class: 'face', 'aria-hidden': 'true' }, persona.face), h('strong', null, persona.name), h('p', { class: 'ask' }, question)),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn small secondary', onclick: () => { question = other(question, persona.questions); paint(); } }, 'Outra pergunta'),
          h('button', { type: 'button', class: 'btn small secondary', onclick: () => { persona = other(persona, PERSONAS); question = pick(Math.random, persona.questions); paint(); } }, 'Chamar outra pessoa')),
      );
    } else {
      fill(
        stage,
        h('div', { class: 'persona po' }, h('p', { class: 'ask' }, `PO: ${provocation}`), h('p', null, 'Não precisa ser verdade nem fazer sentido. O que essa frase puxa?')),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn small secondary', onclick: () => { provocation = other(provocation, PROVOCATIONS); paint(); } }, 'Outra provocação')),
      );
    }
  }

  function answer(raw) {
    if (!raw) return box.input.focus();
    if (!checkIdea(raw, answered).ok) {
      toast('Essa não valeu. Tente outra.');
      return shake(box.el);
    }
    const about = subject.value.trim();
    const from = mode === 'conselho' ? `${persona.name}: “${question}”` : `PO: ${provocation}`;
    const xp = scoreIdea({ text: raw, position: answered.length + 1 }).xp;
    const { state, rewards } = finishSession(ctx.store.get(), {
      kind: 'tool', technique: mode === 'conselho' ? 'conselho' : 'po',
      ideas: [{ text: raw, xp, words: wordCount(raw), type: 'livre', label: about ? `${from} Sobre: ${about}` : from, fav: true }],
    });
    ctx.store.set(state);
    answered.push(raw);
    box.input.value = '';
    sound.drop(answered.length);
    buzz(10);
    bubbles(box.el);
    list.prepend(h('li', { class: 'idea new' }, h('span', { class: 'idea-text' }, raw), h('span', { class: 'idea-meta' }, h('b', null, `+${rewards.xp}`))));
    announce(rewards.achievements);
  }

  const el = h(
    'div',
    { class: 'page council' },
    screenHeader('Conselho dos doidos', { back: () => ctx.router.go('#/oficina') }),
    tabs,
    subject,
    h('button', { type: 'button', class: 'btn small ghost', onclick: () => pickFromBank(ctx, (text) => (subject.value = text)) }, icon('bottle', 18), 'Pegar do meu banco'),
    stage,
    box.el,
    list,
    h('p', { class: 'muted small center' }, 'Cada resposta vai direto para o seu banco de ideias.'),
  );
  paint();
  return { el };
}
