// The workshop: tools for making real ideas, not just training.
import { h } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader } from '../ui/components.js';
import { HATS } from '../data/banks.js';
import { bottleIdeas } from './bottles.js';
import { dayKey } from '../core/dates.js';

export function workshopScreen(ctx) {
  const state = ctx.store.get();
  const bottles = bottleIdeas(state, dayKey()).length;
  const tool = (cls, to, art, title, text) =>
    h('button', { type: 'button', class: `tool ${cls}`, onclick: () => ctx.router.go(to) }, art, h('strong', null, title), h('span', null, text));

  const reels = h('span', { class: 'art-reels', 'aria-hidden': 'true' }, ['vovó hacker', 'num velório', 'e um papagaio'].map((w) => h('i', null, w)));
  const hats = h('span', { class: 'art-hats', 'aria-hidden': 'true' }, HATS.map((hat) => h('i', { style: { '--hat': hat.color } })));
  const faces = h('span', { class: 'art-faces', 'aria-hidden': 'true' }, ['👵', '👽', '🧐', '🧒'].map((f) => h('i', null, f)));
  const rings = h('span', { class: 'art-rings', 'aria-hidden': 'true' }, h('i'), h('i'));
  const bottle = h('span', { class: 'art-bottle', 'aria-hidden': 'true' }, icon('bottle', 36), bottles > 0 && h('b', null, bottles));

  const el = h(
    'div',
    { class: 'page workshop' },
    screenHeader('Oficina'),
    h('p', { class: 'lead' }, 'Aqui você cria ideias suas, para usar de verdade.'),
    h(
      'div',
      { class: 'tools' },
      tool('wide tool-collider', '#/colisor', reels, 'Colisor de ideias', 'Sorteie premissas de história, piada ou negócio. Trave o que gostar.'),
      tool('wide tool-hats', '#/sala', hats, 'Sala dos seis chapéus', 'Pense numa ideia sua em paralelo, um modo de cada vez.'),
      tool('tool-council', '#/conselho', faces, 'Conselho dos doidos', 'Perguntas que ninguém faria, e provocações.'),
      tool('tool-marry', '#/casamento', rings, 'Casamento de ideias', 'Junte duas do seu banco.'),
      tool('tool-bottle', '#/garrafas', bottle, 'Garrafas na praia', bottles ? 'Uma ideia antiga quer voltar.' : 'Ideias antigas voltam depois de uns dias.'),
      tool('tool-abyss', '#/abismo', h('span', { class: 'art-depth', 'aria-hidden': 'true' }, '∞'), 'Abismo sem fim', 'Treino sorteado, sempre diferente.'),
    ),
  );
  return { el };
}
