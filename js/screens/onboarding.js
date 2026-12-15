// Three short questions, then straight into the water.
import { h, fill } from '../ui/dom.js';
import { mascot } from '../ui/mascot.js';
import { bar } from '../ui/components.js';
import { trackForInterest, firstLesson } from '../data/curriculum.js';

export function onboardingScreen(ctx) {
  const answers = { name: '', interest: 'tudo', goal: 60 };
  let step = 0;
  const body = h('div', { class: 'dive-body' });
  const progress = h('div', { class: 'dive-progress' });

  const choice = (text, about, onPick) =>
    h('button', { type: 'button', class: 'option', onclick: onPick }, h('strong', null, text), about && h('span', null, about));

  const next = () => {
    step += 1;
    paint();
  };

  function start() {
    const state = ctx.store.get();
    const track = trackForInterest(answers.interest);
    ctx.store.set({ ...state, profile: { ...state.profile, ...answers, onboarded: true, track } });
    ctx.router.go('#/', { replace: true });
    ctx.router.go(`#/licao/${firstLesson(track).id}`);
  }

  const SCREENS = [
    () => {
      const name = h('input', { type: 'text', class: 'field-input', maxlength: '30', autocomplete: 'given-name', enterkeyhint: 'next', 'aria-label': 'Seu nome', placeholder: 'Seu nome (se quiser)' });
      return [
        h('div', { class: 'step intro' },
          mascot({ size: 190 }),
          h('h1', null, 'Oi! Eu sou o Nanquim.'),
          h('p', { class: 'intro-tip' }, 'Dois terços dos meus neurônios ficam nos braços. Por isso penso em várias direções ao mesmo tempo, e vou te ensinar.'),
          h('form', { class: 'fields', onsubmit: (e) => { e.preventDefault(); answers.name = name.value.trim(); next(); } }, name, h('button', { type: 'submit', class: 'btn' }, 'Vamos'))),
      ];
    },
    () => [
      h('div', { class: 'step' },
        h('h2', { class: 'prompt' }, 'O que você mais quer criar?'),
        h('div', { class: 'options' },
          choice('Histórias', 'premissas, personagens, viradas', () => { answers.interest = 'historias'; next(); }),
          choice('Piadas', 'quebra de expectativa, exagero', () => { answers.interest = 'piadas'; next(); }),
          choice('Negócios', 'achar oportunidade, vender, prospectar', () => { answers.interest = 'negocios'; next(); }),
          choice('Arte e projetos', 'roubar ideias com critério e mostrar o trabalho', () => { answers.interest = 'artista'; next(); }),
          choice('Um pouco de tudo', null, () => { answers.interest = 'tudo'; next(); }))),
    ],
    () => [
      h('div', { class: 'step' },
        h('h2', { class: 'prompt' }, 'Quanto você quer mergulhar por dia?'),
        h('div', { class: 'options' },
          choice('Marolinha', '30 XP, uns 3 minutos', () => { answers.goal = 30; next(); }),
          choice('Correnteza', '60 XP, uns 5 minutos', () => { answers.goal = 60; next(); }),
          choice('Maré alta', '120 XP, uns 10 minutos', () => { answers.goal = 120; next(); }),
          choice('Tsunami', '200 XP, para quem vive disso', () => { answers.goal = 200; next(); }))),
    ],
    () => [
      h('div', { class: 'step intro' },
        mascot({ mood: 'wow', size: 170 }),
        h('h1', null, 'A regra do mergulho'),
        h('p', { class: 'intro-tip' }, 'As primeiras ideias ficam na superfície: todo mundo pensa nelas. Quanto mais você insiste, mais fundo vai, e cada ideia passa a valer o dobro, depois o triplo.')),
      h('footer', { class: 'dive-footer' }, h('button', { type: 'button', class: 'btn', onclick: start }, 'Primeiro mergulho')),
    ],
  ];

  function paint() {
    fill(progress, bar((step + 1) / SCREENS.length, 'Começo'));
    fill(body, SCREENS[step]());
  }

  paint();
  return { el: h('div', { class: 'dive', 'data-zone': 'superficie' }, h('header', { class: 'dive-top' }, progress), body) };
}
