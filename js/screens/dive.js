// The dive: runs a lesson, the daily challenge, the abyss or a workshop session, step by step.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { composer, shake, bar } from '../ui/components.js';
import { confirmSheet, toast } from '../ui/overlay.js';
import { sound, buzz, bubbles } from '../ui/fx.js';
import { buildStep, TECHNIQUE_NAMES } from '../data/curriculum.js';
import { HATS, CHAOS, HINTS } from '../data/banks.js';
import { checkIdea, isCommon, wordCount } from '../core/text.js';
import { scoreIdea, zoneFor, metersFor, starsFor, ZONES } from '../core/scoring.js';
import { finishSession, addDrafts } from '../core/game.js';
import { dayKey } from '../core/dates.js';
import { pick } from '../core/rng.js';

export const DRAFT_KEY = 'polvo:draft';

const PROBLEMS = {
  curta: 'Escreva só um pouquinho mais.',
  ruido: 'Isso parece um polvo digitando. Tente de novo.',
  repetida: 'Essa você já mandou. Gire um pouco.',
};

export function diveScreen(ctx, dive, { kind }) {
  const steps = dive.steps.map((s) => buildStep(s, Math.random));
  const run = { ideas: [], quizXp: 0, hats: new Set(), current: null, finished: false };
  let index = -1;
  let timer = null;

  const progress = h('div', { class: 'dive-progress' });
  const xpChip = h('span', { class: 'xp-chip', 'aria-label': 'XP deste mergulho' });
  const body = h('div', { class: 'dive-body' });
  const root = h(
    'div',
    { class: 'dive', 'data-zone': 'superficie' },
    h(
      'header',
      { class: 'dive-top' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Sair do mergulho', onclick: () => leave() }, icon('close')),
      progress,
      xpChip,
    ),
    body,
  );

  const home = kind === 'tool' ? '#/oficina' : '#/';
  const totalXp = () => run.quizXp + run.ideas.reduce((n, i) => n + i.xp, 0);
  const inStep = () => run.ideas.filter((i) => i.step === index);

  function header() {
    fill(progress, bar(Math.max(0, index) / steps.length, 'Progresso'));
    fill(xpChip, icon('bolt', 16), totalXp());
  }

  function saveDraft() {
    const ideas = run.ideas.map(({ text, type, label }) => ({ text, type, label }));
    if (ideas.length) localStorage.setItem(DRAFT_KEY, JSON.stringify({ ideas }));
    else localStorage.removeItem(DRAFT_KEY);
  }

  function leave(next = home) {
    const quit = () => {
      run.finished = true;
      localStorage.removeItem(DRAFT_KEY);
      ctx.router.clearGuard();
      ctx.router.go(next, { replace: true });
    };
    if (!run.ideas.length) return quit();
    confirmSheet({
      title: 'Sair do mergulho?',
      text: 'Suas ideias vão para o banco, mas este mergulho não vale XP nem ofensiva.',
      yes: 'Sair e guardar as ideias',
      no: 'Continuar mergulhando',
      onYes: () => {
        ctx.store.set(addDrafts(ctx.store.get(), run.ideas));
        quit();
        toast(run.ideas.length === 1 ? 'Ideia guardada no banco' : `${run.ideas.length} ideias guardadas no banco`);
      },
    });
  }

  ctx.router.setGuard((next) => {
    if (run.finished || !run.ideas.length) return true;
    queueMicrotask(() => leave(next)); // after the router has put the URL back
    return false;
  });

  const stopTimer = () => {
    clearInterval(timer);
    timer = null;
  };

  // ---- shared pieces ----

  /** Validates and scores one idea against the exercise it belongs to. */
  function accept(raw, step, siblings, { text } = {}) {
    const verdict = checkIdea(raw, siblings.map((i) => i.raw));
    if (!verdict.ok) return { error: PROBLEMS[verdict.reason] };
    if (step.rule?.strict && !step.rule.check(raw)) return { error: step.rule.fail(raw) };

    const chaos = run.current;
    const idea = {
      step: index,
      raw,
      text: text ?? (step.starter ? `${step.starter} ${raw}` : raw),
      words: wordCount(raw),
      common: step.common ? isCommon(raw, step.common) : null,
      chaos: Boolean(chaos),
      rule: chaos ? (chaos.check ? chaos.check(raw) : true) : null,
      type: step.type ?? dive.type,
      label: step.title,
    };
    idea.xp = scoreIdea({ text: raw, position: inStep().length + 1, common: idea.common, constraintMet: idea.rule === true }).xp;
    return { idea };
  }

  function removeIdea(idea) {
    run.ideas.splice(run.ideas.indexOf(idea), 1);
    inStep().forEach((i, at) => {
      i.xp = scoreIdea({ text: i.raw, position: at + 1, common: i.common, constraintMet: i.rule === true }).xp;
    });
    saveDraft();
    header();
  }

  function ideaItem(idea, onRemove, fresh) {
    const tag =
      idea.common === true
        ? h('span', { class: 'tag obvious' }, 'todo mundo pensa nisso')
        : idea.common === false
          ? h('span', { class: 'tag fresh' }, 'original')
          : idea.rule === true
            ? h('span', { class: 'tag fresh' }, 'na regra')
            : null;
    return h(
      'li',
      { class: fresh ? 'idea new' : 'idea' },
      h('span', { class: 'idea-text' }, idea.text),
      h('span', { class: 'idea-meta' }, tag, h('b', null, `+${idea.xp}`)),
      h('button', { type: 'button', class: 'idea-remove', 'aria-label': `Apagar: ${idea.text}`, onclick: onRemove }, icon('close', 14)),
    );
  }

  function gauge() {
    const rail = h('span', { class: 'gauge-rail' }, h('span', { class: 'gauge-marker' }, mascot({ size: 30 })));
    const meters = h('strong', null, '0 m');
    const note = h('span', null);
    const el = h(
      'div',
      { class: 'gauge' },
      h('div', { class: 'gauge-track' }, ZONES.map((z) => h('span', { class: `gauge-zone z-${z.id}` }, z.name)), rail),
      h('div', { class: 'gauge-info', 'aria-live': 'polite' }, meters, note),
    );
    function update(count) {
      root.dataset.zone = zoneFor(Math.max(1, count)).id;
      rail.style.setProperty('--p', String(Math.min(count / 12, 1)));
      meters.textContent = `${metersFor(count)} m`;
      const below = ZONES.find((z) => z.from > count);
      note.textContent = !count
        ? 'Quanto mais ideias, mais fundo.'
        : below
          ? `Mais ${below.from - count} para o ${below.name}`
          : 'Abismo: cada ideia vale o triplo.';
    }
    update(0);
    return { el, update };
  }

  function startClock(seconds, el) {
    let left = seconds;
    const paint = () => {
      el.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Tempo! Feche quando quiser.';
    };
    stopTimer();
    timer = setInterval(() => {
      left -= 1;
      paint();
      if (left <= 0) {
        stopTimer();
        buzz([60, 80, 60]);
        sound.wrong();
      }
    }, 1000);
  }

  const footer = (...children) => h('footer', { class: 'dive-footer' }, children);
  const mainButton = (text, onclick, extra = {}) => h('button', { class: 'btn', type: 'button', onclick, ...extra }, text);

  // ---- step kinds ----

  function quizStep(step) {
    let chosen = null;
    let answered = false;
    const check = mainButton('Conferir', verify, { disabled: true });
    const options = step.options.map((text, i) =>
      h('button', { type: 'button', class: 'option', 'aria-pressed': 'false', onclick: () => choose(i) }, text),
    );
    const bottom = footer(check);
    fill(body, h('div', { class: 'step' }, h('h2', { class: 'prompt' }, step.title), h('div', { class: 'options' }, options)), bottom);

    function choose(i) {
      if (answered) return;
      chosen = i;
      options.forEach((o, j) => o.setAttribute('aria-pressed', String(i === j)));
      check.disabled = false;
    }

    function verify() {
      answered = true;
      const right = chosen === step.answer;
      options[step.answer].classList.add('right');
      if (right) {
        run.quizXp += 10;
        sound.right();
        buzz(20);
      } else {
        options[chosen].classList.add('wrong');
        sound.wrong();
        buzz([30, 40, 30]);
      }
      header();
      const next = mainButton('Continuar', advance);
      fill(
        bottom,
        h('div', { class: `verdict ${right ? 'good' : 'bad'}`, role: 'status' }, h('strong', null, right ? 'Isso! +10 XP' : 'Quase.'), h('p', null, step.why)),
        next,
      );
      next.focus({ preventScroll: true });
    }
  }

  function listStep(step, { onDone = advance, doneText = 'Concluir' } = {}) {
    const list = h('ol', { class: 'ideas', 'aria-label': 'Suas ideias' });
    const depth = gauge();
    const chaosBox = h('div', { class: 'chaos', role: 'status', hidden: true });
    const nudge = h('p', { class: 'nudge', role: 'status' });
    const done = mainButton(doneText, onDone);
    const clock = step.timer && h('span', { class: 'clock' }, `${Math.floor(step.timer / 60)}:${String(step.timer % 60).padStart(2, '0')}`);
    const box = composer({ placeholder: step.placeholder, onSubmit: add, onHint: () => (nudge.textContent = pick(Math.random, HINTS)) });
    let card = 0;
    const deck =
      step.cards &&
      h('button', { type: 'button', class: 'deck', onclick: (e) => { card = (card + 1) % step.cards.length; e.currentTarget.firstChild.textContent = step.cards[card]; } },
        h('span', null, step.cards[0]), h('small', null, 'toque para a próxima alavanca'));

    fill(
      body,
      h(
        'div',
        { class: 'step' },
        h('h2', { class: 'prompt' }, step.title),
        step.hint && h('p', { class: 'hint' }, step.hint),
        step.starter && h('p', { class: 'starter' }, `${step.starter}…`),
        step.rule && h('p', { class: 'rule-chip' }, step.rule.text),
        deck,
        depth.el,
        chaosBox,
        list,
      ),
      footer(nudge, box.el, h('div', { class: 'footer-row' }, clock, done)),
    );
    if (clock) box.input.addEventListener('focus', () => startClock(step.timer, clock), { once: true });
    refresh();

    function refresh(added) {
      const mine = inStep();
      fill(list, mine.map((idea) => ideaItem(idea, () => { removeIdea(idea); refresh(); }, idea === added)));
      depth.update(mine.length);
      const missing = step.min - mine.length;
      done.disabled = missing > 0;
      done.textContent = missing > 0 ? `${doneText} (faltam ${missing})` : mine.length < step.goal ? `${doneText} (meta: ${step.goal})` : doneText;
      header();
    }

    function add(raw) {
      if (!raw) return box.input.focus();
      const { idea, error } = accept(raw, step, inStep());
      if (error) {
        nudge.textContent = error;
        shake(box.el);
        buzz([20, 30, 20]);
        return;
      }
      run.ideas.push(idea);
      box.input.value = '';
      nudge.textContent = idea.rule === false ? 'Essa não seguiu a regra nova, mas conta.' : '';
      const count = inStep().length;
      sound.drop(count);
      buzz(10);
      bubbles(box.el, count >= 11 ? 10 : 5);
      if (step.chaos && count === 4 && !run.current && ctx.store.get().settings.chaos) surprise(chaosBox);
      saveDraft();
      refresh(idea);
      list.lastElementChild.scrollIntoView({ block: 'nearest' });
    }
  }

  function surprise(el) {
    run.current = pick(Math.random, CHAOS);
    el.hidden = false;
    fill(el, h('strong', null, 'Correnteza!'), h('span', null, run.current.text), h('small', null, 'Cada ideia que obedecer vale +5 XP.'));
    buzz([40, 60, 40]);
    sound.wrong();
  }

  function flipStep(step) {
    listStep(step, { onDone: () => flipBack(step), doneText: 'Virar do avesso' });
  }

  function flipBack(step) {
    const originals = inStep();
    const flipped = [];
    const need = Math.min(2, originals.length);
    let selected = null;
    const list = h('ol', { class: 'ideas' });
    const nudge = h('p', { class: 'nudge', role: 'status' }, 'Toque em um item e escreva a versão do avesso.');
    const done = mainButton('Concluir', advance);
    const chips = originals.map((idea) =>
      h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', onclick: () => select(idea) }, idea.raw),
    );
    const box = composer({ placeholder: 'Do avesso, isso vira…', onSubmit: add });
    fill(
      body,
      h('div', { class: 'step' }, h('h2', { class: 'prompt' }, step.flipTitle), h('div', { class: 'chips' }, chips), list),
      footer(nudge, box.el, h('div', { class: 'footer-row' }, done)),
    );
    refresh();

    function select(idea) {
      selected = idea;
      chips.forEach((c, i) => c.setAttribute('aria-pressed', String(originals[i] === idea)));
      nudge.textContent = '';
      box.input.focus();
    }

    function refresh(added) {
      fill(list, flipped.map((idea) => ideaItem(idea, () => { flipped.splice(flipped.indexOf(idea), 1); removeIdea(idea); refresh(); }, idea === added)));
      done.disabled = flipped.length < need;
      done.textContent = done.disabled ? `Concluir (faltam ${need - flipped.length})` : 'Concluir';
      header();
    }

    function add(raw) {
      if (!selected) {
        nudge.textContent = 'Primeiro toque em um item acima.';
        return shake(box.el);
      }
      if (!raw) return box.input.focus();
      const { idea, error } = accept(raw, { ...step, common: null }, flipped, { text: `${raw} (o avesso de “${selected.raw}”)` });
      if (error) {
        nudge.textContent = error;
        return shake(box.el);
      }
      run.ideas.push(idea);
      flipped.push(idea);
      box.input.value = '';
      chips[originals.indexOf(selected)].classList.add('used');
      sound.drop(inStep().length);
      buzz(10);
      bubbles(box.el);
      saveDraft();
      refresh(idea);
    }
  }

  function fieldsStep(step) {
    const list = h('ol', { class: 'ideas' });
    const nudge = h('p', { class: 'nudge', role: 'status' });
    const done = mainButton('Concluir', advance);
    const last = step.fields.length - 1;
    const inputs = step.fields.map((f, i) =>
      h('input', {
        type: 'text', class: 'field-input', placeholder: f.placeholder, maxlength: '200', autocomplete: 'off',
        autocapitalize: step.labeled ? 'none' : 'sentences', enterkeyhint: i === last ? 'done' : 'next',
        onkeydown: (e) => {
          if (e.key !== 'Enter' || i === last) return;
          e.preventDefault();
          inputs[i + 1].focus();
        },
      }),
    );
    const form = h(
      'form',
      { class: 'fields', onsubmit: save },
      step.fields.map((f, i) => h('label', { class: 'field' }, h('span', null, f.label), inputs[i])),
      h('button', { class: 'btn secondary', type: 'submit' }, 'Guardar esta'),
    );
    fill(
      body,
      h('div', { class: 'step' }, h('h2', { class: 'prompt' }, step.title), step.hint && h('p', { class: 'hint' }, step.hint), list, form),
      footer(nudge, h('div', { class: 'footer-row' }, done)),
    );
    refresh();

    function refresh(added) {
      fill(list, inStep().map((idea) => ideaItem(idea, () => { removeIdea(idea); refresh(); }, idea === added)));
      const missing = step.min - inStep().length;
      done.disabled = missing > 0;
      done.textContent = missing > 0 ? `Concluir (faltam ${missing})` : inStep().length < step.goal ? `Concluir (meta: ${step.goal})` : 'Concluir';
      header();
    }

    function save(event) {
      event.preventDefault();
      const values = inputs.map((x) => x.value.trim());
      const empty = values.findIndex((v) => v.length < 2);
      if (empty >= 0) {
        inputs[empty].focus();
        nudge.textContent = 'Falta preencher um campo.';
        return shake(form);
      }
      const text = step.labeled
        ? step.fields.map((f, i) => `${f.label.replace('…', '')} ${values[i].replace(/[.!?]+$/, '')}.`).join(' ')
        : `${step.title}: ${values.join(', ')}.`;
      const { idea, error } = accept(text, step, inStep());
      if (error) {
        nudge.textContent = error;
        return shake(form);
      }
      run.ideas.push(idea);
      for (const input of inputs) input.value = '';
      nudge.textContent = '';
      sound.drop(inStep().length);
      buzz(10);
      bubbles(form);
      saveDraft();
      refresh(idea);
    }
  }

  function hatsStep(step) {
    let at = 0;
    let question = 0;
    show();

    function show() {
      const hat = HATS.find((x) => x.id === step.hats[at]);
      root.dataset.hat = hat.id;
      const notes = () => inStep().filter((i) => i.hat === hat.id);
      const list = h('ol', { class: 'ideas' });
      const nudge = h('p', { class: 'nudge', role: 'status' });
      const isLast = at === step.hats.length - 1;
      const next = mainButton(isLast ? 'Concluir' : 'Próximo chapéu', () => {
        if (isLast) return advance();
        at += 1;
        question = 0;
        show();
      });
      const ask = h('button', { type: 'button', class: 'question', onclick: () => { question = (question + 1) % hat.questions.length; ask.firstChild.textContent = hat.questions[question]; } },
        h('span', null, hat.questions[question]), h('small', null, 'toque para outra pergunta'));
      const box = composer({ placeholder: `Pensando em ${hat.focus.toLowerCase()}…`, onSubmit: add });

      fill(
        body,
        h(
          'div',
          { class: 'step' },
          h('p', { class: 'dilemma' }, step.dilemma),
          h('div', { class: 'hat-dots', 'aria-hidden': 'true' }, step.hats.map((id, i) => h('i', { class: i === at ? 'on' : i < at ? 'past' : '', style: { '--hat': HATS.find((x) => x.id === id).color } }))),
          h('div', { class: 'hat-head' }, mascot({ hat: `chapeu-${hat.id}`, size: 96 }), h('div', null, h('h2', null, `Chapéu ${hat.name.toLowerCase()}: ${hat.focus.toLowerCase()}`), h('p', null, hat.about))),
          ask,
          list,
        ),
        footer(nudge, box.el, h('div', { class: 'footer-row' }, next)),
      );
      refresh();

      function refresh(added) {
        const mine = notes();
        fill(list, mine.map((idea) => ideaItem(idea, () => { removeIdea(idea); refresh(); }, idea === added)));
        next.disabled = mine.length < step.perHat;
        header();
      }

      function add(raw) {
        if (!raw) return box.input.focus();
        const { idea, error } = accept(raw, step, notes());
        if (error) {
          nudge.textContent = error;
          return shake(box.el);
        }
        idea.hat = hat.id;
        idea.label = `Chapéu ${hat.name.toLowerCase()}: ${step.dilemma}`;
        run.ideas.push(idea);
        run.hats.add(hat.id);
        box.input.value = '';
        nudge.textContent = '';
        sound.drop(inStep().length);
        buzz(10);
        bubbles(box.el);
        saveDraft();
        refresh(idea);
      }
    }
  }

  const RENDER = { quiz: quizStep, list: listStep, flip: flipStep, fields: fieldsStep, hats: hatsStep };

  function advance() {
    stopTimer();
    index += 1;
    run.current = null;
    root.dataset.zone = 'superficie';
    delete root.dataset.hat;
    if (index >= steps.length) return finish();
    header();
    RENDER[steps[index].kind](steps[index]);
  }

  function finish() {
    run.finished = true;
    localStorage.removeItem(DRAFT_KEY);

    let min = 0;
    let goal = 0;
    let longest = 0;
    steps.forEach((s, i) => {
      if (s.kind === 'quiz') return;
      min += s.kind === 'hats' ? s.hats.length * s.perHat : s.min;
      goal += s.kind === 'hats' ? s.hats.length * 2 : s.goal;
      longest = Math.max(longest, run.ideas.filter((x) => x.step === i).length);
    });

    const state = ctx.store.get();
    const replayedDaily = kind === 'daily' && state.daily.done && state.daily.day === dayKey();
    const bonus = replayedDaily ? 0 : dive.bonusXp ?? 0;
    const result = {
      kind,
      lessonId: kind === 'lesson' ? dive.id : null,
      technique: dive.technique,
      ideas: run.ideas.map(({ text, xp, words, type, label }) => ({ text, xp, words, type, label })),
      meters: metersFor(longest),
      longestDive: longest,
      stars: Math.max(1, starsFor({ count: run.ideas.length, min, goal: goal || 1 })),
      checked: run.ideas.filter((i) => i.common !== null).length,
      original: run.ideas.filter((i) => i.common === false).length,
      bonusXp: run.quizXp + bonus,
      chaos: run.ideas.some((i) => i.chaos && i.rule === true),
      hatsFull: run.hats.size === HATS.length,
    };
    const outcome = finishSession(state, result, new Date());
    ctx.store.set(outcome.state);
    navigator.storage?.persist?.();
    ctx.lastResult = {
      kind,
      dive,
      result,
      bonus,
      quizXp: run.quizXp,
      rewards: outcome.rewards,
      ideas: run.ideas.map((idea, i) => ({ ...idea, id: outcome.rewards.ideaIds[i] })),
      dilemma: steps.find((s) => s.kind === 'hats')?.dilemma,
    };
    ctx.router.clearGuard();
    ctx.router.go('#/resultado', { replace: true });
  }

  function intro() {
    header();
    const technique = TECHNIQUE_NAMES[dive.technique];
    fill(
      body,
      h(
        'div',
        { class: 'step intro' },
        mascot({ mood: 'think', size: 150, hat: ctx.store.get().shop.wearing }),
        h('h1', null, dive.title),
        technique !== dive.title && h('p', { class: 'intro-technique' }, `Técnica: ${technique.toLowerCase()}`),
        h('p', { class: 'intro-tip' }, dive.tip),
      ),
      footer(mainButton('Mergulhar', advance)),
    );
  }

  if (dive.skipIntro) queueMicrotask(advance);
  else intro();

  return { el: root, cleanup: stopTimer };
}
