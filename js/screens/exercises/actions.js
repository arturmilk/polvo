// Exercises about doing: a branching phone call, choosing the keepers and a task for real life.
import { h, fill } from '../../ui/dom.js';
import { icon } from '../../ui/icons.js';
import { buzz } from '../../ui/fx.js';
import { toast } from '../../ui/overlay.js';
import { gradeCall } from '../../core/play.js';
import { shuffle } from '../../core/rng.js';

const VERDICT = {
  mestre: ['Ligação de mestre', 'Você perguntou mais do que falou e deixou um próximo passo marcado.'],
  bom: ['Boa ligação', 'Veja nas notas onde dava para perguntar antes de oferecer.'],
  treino: ['Vale ligar de novo', 'Tente começar pelo problema da pessoa e faça uma pergunta por vez.'],
};

export function talkStep(step, api) {
  let node = step.start;
  let scores = [];
  let replay = false;
  const chat = h('div', { class: 'chat', 'aria-live': 'polite' });
  const choices = h('div', { class: 'options' });
  const bottom = api.footer();
  api.show([h('h2', { class: 'prompt' }, step.title), h('p', { class: 'hint' }, step.scene), chat, choices], bottom);
  say();

  function say() {
    const current = step.nodes[node];
    const line = h('div', { class: 'turn' },
      h('span', { class: 'avatar', 'aria-hidden': 'true' }, step.persona.face),
      h('p', { class: 'bubble them' }, h('b', null, step.persona.name), current.them));
    chat.append(line);
    if (current.end) return hangUp();
    fill(choices, shuffle(Math.random, current.options).map((option) => h('button', { type: 'button', class: 'option', onclick: () => answer(option) }, option.text)));
    if (scores.length) line.scrollIntoView({ block: 'start' });
  }

  function answer(option) {
    scores.push(option.score);
    fill(choices);
    chat.append(h('p', { class: 'bubble me' }, option.text), h('p', { class: `feedback s${option.score}` }, option.feedback));
    if (option.score === 2) api.cheer();
    else if (option.score === 0) api.boo();
    else buzz(10);
    if (!replay) api.award(option.score * 3);
    node = option.next;
    const next = api.mainButton('Ouvir a resposta', () => {
      fill(bottom);
      say();
    });
    fill(bottom, next);
    chat.lastElementChild.scrollIntoView({ block: 'nearest' });
    next.focus({ preventScroll: true });
  }

  function hangUp() {
    const { score, max, rank } = gradeCall(scores);
    if (!replay) api.tally(score / 2, scores.length);
    if (score === max) api.run.perfectCall = true;
    const [title, text] = VERDICT[rank];
    const again = h('button', {
      type: 'button', class: 'btn secondary',
      onclick: () => {
        node = step.start;
        scores = [];
        replay = true;
        fill(chat);
        fill(bottom);
        say();
      },
    }, 'Ligar de novo');
    const next = api.mainButton('Continuar', api.advance);
    fill(bottom, api.verdict(rank !== 'treino', `${title}: ${score} de ${max}`, text), again, next);
    chat.lastElementChild.scrollIntoView({ block: 'nearest' });
  }
}

export function chooseStep(step, api) {
  const { ideas } = api.run;
  if (!ideas.length) return api.advance();
  const stars = ideas.map((idea) => {
    const button = h('button', {
      type: 'button', class: 'keep', 'aria-pressed': String(Boolean(idea.fav)),
      onclick: () => {
        idea.fav = !idea.fav;
        button.setAttribute('aria-pressed', String(idea.fav));
        buzz(12);
        api.saveDraft();
      },
    }, icon('star', 20), h('span', null, idea.text));
    return h('li', null, button);
  });
  const first = h('input', { type: 'text', class: 'field-input', maxlength: '140', autocomplete: 'off', placeholder: 'Ex.: mandar para um amigo ainda hoje' });
  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('p', { class: 'hint' }, 'Toque na estrela do que merece voltar. O que você marcar fica em Guardadas, no banco.'),
      h('ul', { class: 'keepers' }, stars),
      h('label', { class: 'field' }, h('span', null, step.prompt), first),
    ],
    api.footer(api.mainButton('Concluir', () => {
      const task = first.value.trim();
      if (task.length > 3) api.mission(task);
      api.advance();
    })),
  );
}

export function missionStep(step, api) {
  let chosen = null;
  const take = api.mainButton('Aceitar missão', () => {
    api.mission(chosen);
    toast('Missão anotada na tela inicial');
    api.advance();
  }, { disabled: true });
  const options = step.options.map((text) => {
    const button = h('button', {
      type: 'button', class: 'option', 'aria-pressed': 'false',
      onclick: () => {
        chosen = text;
        options.forEach((o) => o.setAttribute('aria-pressed', String(o === button)));
        take.disabled = false;
      },
    }, text);
    return button;
  });
  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('p', { class: 'hint' }, 'Escolha uma para fazer fora do app. Ela espera na tela inicial e vale 25 XP quando você marcar como feita.'),
      h('div', { class: 'options' }, options),
    ],
    api.footer(take, api.mainButton('Agora não', api.advance, { class: 'btn ghost' })),
  );
}
