// Exercises that teach and check: a short reading, sorting cards, pairs, sequences and blanks.
// Each renderer receives the step and the dive's `api` (see dive.js).
import { h, fill } from '../../ui/dom.js';
import { shake, rich } from '../../ui/components.js';
import { wrongBlanks } from '../../core/play.js';
import { shuffle } from '../../core/rng.js';

export function learnStep(step, api) {
  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('div', { class: 'lesson-text' }, step.body.map((paragraph) => h('p', null, rich(paragraph)))),
      step.example && h('p', { class: 'example' }, rich(step.example)),
    ],
    api.footer(api.mainButton('Entendi', api.advance)),
  );
}

export function sortStep(step, api) {
  let at = 0;
  let right = 0;
  show();

  function show() {
    const item = step.items[at];
    const last = at === step.items.length - 1;
    let answered = false;
    const bottom = api.footer();
    const buttons = step.buckets.map((name, i) => h('button', { type: 'button', class: 'option', onclick: () => answer(i) }, name));
    api.show(
      [
        h('h2', { class: 'prompt' }, step.title),
        h('p', { class: 'count' }, `${at + 1} de ${step.items.length}`),
        h('p', { class: 'card-item' }, item.text),
        h('div', { class: 'options' }, buttons),
      ],
      bottom,
    );

    function answer(i) {
      if (answered) return;
      answered = true;
      const ok = i === item.bucket;
      buttons[item.bucket].classList.add('right');
      if (ok) {
        right += 1;
        api.award(3);
        api.cheer();
      } else {
        buttons[i].classList.add('wrong');
        api.boo();
      }
      const next = api.mainButton(last ? 'Continuar' : 'Próximo', () => {
        if (!last) {
          at += 1;
          return show();
        }
        api.tally(right, step.items.length);
        api.advance();
      });
      fill(bottom, api.verdict(ok, ok ? 'Isso! +3 XP' : 'Quase.', item.why), next);
      next.focus({ preventScroll: true });
    }
  }
}

export function matchStep(step, api) {
  const side = (index) => shuffle(Math.random, step.pairs.map((pair, i) => ({ text: pair[index], i })));
  const missed = new Set();
  let picked = null;
  let solved = 0;
  const note = h('p', { class: 'nudge', role: 'status' }, 'Toque em um de cada lado.');
  const done = api.mainButton('Continuar', () => {
    api.tally(step.pairs.length - missed.size, step.pairs.length);
    api.advance();
  }, { disabled: true });

  const column = (name, items) =>
    h('div', { class: 'match-col' }, items.map((item) => {
      const button = h('button', { type: 'button', class: 'option match', 'aria-pressed': 'false', onclick: () => tap(name, item.i, button) }, item.text);
      return button;
    }));

  api.show(
    [h('h2', { class: 'prompt' }, step.title), h('div', { class: 'match-grid' }, column('left', side(0)), column('right', side(1)))],
    api.footer(note, done),
  );

  function tap(name, i, button) {
    if (!picked || picked.name === name) {
      const again = picked?.button === button;
      picked?.button.setAttribute('aria-pressed', 'false');
      picked = again ? null : { name, i, button };
      picked?.button.setAttribute('aria-pressed', 'true');
      return;
    }
    const other = picked;
    picked = null;
    other.button.setAttribute('aria-pressed', 'false');
    if (other.i !== i) {
      missed.add(name === 'left' ? i : other.i);
      shake(other.button);
      shake(button);
      api.boo();
      note.textContent = 'Esses não combinam.';
      return;
    }
    for (const b of [other.button, button]) {
      b.classList.add('right');
      b.disabled = true;
    }
    solved += 1;
    api.award(3);
    api.cheer();
    done.disabled = solved < step.pairs.length;
    note.textContent = done.disabled ? 'Isso! +3 XP' : 'Todos os pares certos.';
  }
}

export function orderStep(step, api) {
  let pool = shuffle(Math.random, step.items.map((_, i) => i));
  if (pool.every((v, i) => v === i)) pool = [...pool.slice(1), pool[0]]; // never start solved
  let chosen = [];
  let tries = 0;
  let over = false;
  const answer = h('ol', { class: 'order-answer', 'aria-label': 'Sua ordem' });
  const bank = h('div', { class: 'options' });
  const check = api.mainButton('Conferir', verify, { disabled: true });
  const bottom = api.footer(check);
  api.show(
    [h('h2', { class: 'prompt' }, step.title), h('p', { class: 'hint' }, 'Toque na ordem certa. Toque de novo para tirar.'), answer, bank],
    bottom,
  );
  paint();

  function paint(wrongAt = []) {
    fill(answer, chosen.map((i, at) =>
      h('li', null, h('button', { type: 'button', class: `option numbered ${over ? 'right' : wrongAt.includes(at) ? 'wrong' : ''}`, onclick: () => take(i) },
        h('b', null, at + 1), h('span', null, step.items[i])))));
    fill(bank, pool.filter((i) => !chosen.includes(i)).map((i) => h('button', { type: 'button', class: 'option', onclick: () => put(i) }, step.items[i])));
    check.disabled = chosen.length < step.items.length;
  }

  function put(i) {
    if (over) return;
    chosen.push(i);
    paint();
  }

  function take(i) {
    if (over) return;
    chosen.splice(chosen.indexOf(i), 1);
    paint();
  }

  function verify() {
    tries += 1;
    const wrongAt = chosen.flatMap((i, at) => (i === at ? [] : [at]));
    if (!wrongAt.length) return finish(tries === 1 ? 15 : 5);
    api.boo();
    if (tries >= 2) {
      chosen = step.items.map((_, i) => i);
      return finish(0);
    }
    paint(wrongAt);
    fill(bottom, api.verdict(false, 'Quase.', 'Os marcados estão fora do lugar. Arrume e confira de novo.'), check);
  }

  function finish(xp) {
    over = true;
    if (xp) {
      api.award(xp);
      api.cheer();
    }
    api.tally(tries === 1 ? 1 : 0, 1);
    paint();
    const next = api.mainButton('Continuar', api.advance);
    fill(bottom, api.verdict(Boolean(xp), xp ? `Isso! +${xp} XP` : 'A ordem é esta.', step.why), next);
    next.focus({ preventScroll: true });
  }
}

export function fillStep(step, api) {
  const parts = step.text.split('___');
  const words = shuffle(Math.random, [...step.answers, ...step.distractors]);
  const filled = step.answers.map(() => null); // index into `words`
  let active = 0;
  let wrong = null; // set of wrong blanks, once checked
  const sentence = h('p', { class: 'fill-text' });
  const bank = h('div', { class: 'chips' });
  const check = api.mainButton('Conferir', verify, { disabled: true });
  const bottom = api.footer(check);
  api.show([h('h2', { class: 'prompt' }, step.title), sentence, bank], bottom);
  paint();

  function paint() {
    fill(sentence, parts.flatMap((part, i) => (i === parts.length - 1 ? [part] : [part, blank(i)])));
    fill(bank, words.map((word, k) => !filled.includes(k) && h('button', { type: 'button', class: 'chip', onclick: () => put(k) }, word)));
    check.disabled = Boolean(wrong) || filled.includes(null);
  }

  function blank(i) {
    const value = filled[i] === null ? '' : words[filled[i]];
    const state = wrong ? (wrong.has(i) ? 'wrong' : 'right') : i === active ? 'active' : '';
    return h('button', {
      type: 'button', class: `blank ${state}`, 'aria-label': value ? `Lacuna ${i + 1}: ${value}` : `Lacuna ${i + 1}, vazia`,
      onclick: () => {
        if (wrong) return;
        filled[i] = null;
        active = i;
        paint();
      },
    }, value || ' ');
  }

  function put(k) {
    if (wrong) return;
    const target = filled[active] === null ? active : filled.indexOf(null);
    if (target < 0) return;
    filled[target] = k;
    active = filled.indexOf(null);
    paint();
  }

  function verify() {
    wrong = new Set(wrongBlanks(step, filled.map((k) => words[k])));
    const ok = wrong.size === 0;
    api.tally(ok ? 1 : 0, 1);
    if (ok) {
      api.award(10);
      api.cheer();
    } else api.boo();
    paint();
    const solution = parts.map((part, i) => part + (step.answers[i] ?? '')).join('');
    const next = api.mainButton('Continuar', api.advance);
    fill(bottom, api.verdict(ok, ok ? 'Isso! +10 XP' : 'Quase.', ok ? step.why : `${solution} ${step.why}`), next);
    next.focus({ preventScroll: true });
  }
}
