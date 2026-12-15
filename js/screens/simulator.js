// The phone-call simulator: pick someone to call, then answer what they say. Every person is invented.
import { h } from '../ui/dom.js';
import { screenHeader } from '../ui/components.js';
import { SCENARIOS } from '../data/scenarios.js';
import { talk } from '../data/steps.js';

const ABBREVIATION = /\b(?:Dra?|Sra?|Prof)\.$/;

/** The first sentence of the scene, for the list: a full stop after "Dr." does not end it. */
function blurb(scene) {
  const [first, ...rest] = scene.split(/(?<=\.)\s+/);
  let text = first;
  while (ABBREVIATION.test(text) && rest.length) text += ` ${rest.shift()}`;
  return text.length > 120 ? `${text.slice(0, 117).replace(/\s+\S*$/, '')}…` : text;
}

export function simulatorScreen(ctx) {
  function call(scenario) {
    ctx.pendingDive = {
      id: `ligacao-${scenario.id}`, title: scenario.title, technique: 'ligacao', type: 'negocio', tip: scenario.scene,
      steps: [talk(scenario.id)],
    };
    ctx.router.go('#/mergulho');
  }

  const people = SCENARIOS.map((s) =>
    h('button', { type: 'button', class: 'option call', onclick: () => call(s) },
      h('span', { class: 'avatar', 'aria-hidden': 'true' }, s.persona.face),
      h('span', { class: 'call-text' }, h('strong', null, s.title), h('span', null, blurb(s.scene)))),
  );

  const el = h(
    'div',
    { class: 'page' },
    screenHeader('Simulador de ligação', { back: () => ctx.router.go('#/oficina') }),
    h('p', { class: 'lead' }, 'Ensaie a conversa antes de ligar de verdade. Cada resposta recebe uma nota e um motivo, e uma ligação perfeita rende uma conquista.'),
    h('div', { class: 'options' }, people),
    h('p', { class: 'muted small' }, 'As pessoas e os negócios são inventados. As regras de contato por telefone e de proteção de dados mudam: confira as atuais antes de ligar para clientes de verdade.'),
  );
  return { el };
}
