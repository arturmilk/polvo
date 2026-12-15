// Exercises that end in something made: a rated idea, a rewrite, a blackout poem, a drawing.
import { h, fill } from '../../ui/dom.js';
import { icon } from '../../ui/icons.js';
import { shake, rich } from '../../ui/components.js';
import { buzz } from '../../ui/fx.js';
import { valueScore, sumScore, weakest, tokens, keptPhrase, blackoutClass } from '../../core/play.js';

export function rateStep(step, api) {
  const values = step.criteria.map(() => 0);
  const name = h('input', { type: 'text', class: 'field-input', maxlength: '80', autocomplete: 'off', placeholder: 'Uma ideia ou um produto', oninput: refresh });
  const nudge = h('p', { class: 'nudge', role: 'status' });
  const next = api.mainButton('Ver o diagnóstico', diagnose, { disabled: true });
  const total = () => (step.formula === 'value' ? valueScore(values) : sumScore(values));

  const scales = step.criteria.map((criterion, i) => {
    const buttons = [1, 2, 3, 4, 5].map((n) =>
      h('button', {
        type: 'button', 'aria-pressed': 'false', 'aria-label': `${criterion.name}: ${n} de 5`,
        onclick: () => {
          values[i] = n;
          buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === n - 1)));
          buzz(8);
          refresh();
        },
      }, n));
    return h('fieldset', { class: 'scale' },
      h('legend', null, criterion.name),
      h('div', { class: 'scale-row' }, buttons),
      h('div', { class: 'scale-ends' }, h('span', null, criterion.low), h('span', null, criterion.high)));
  });

  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('p', { class: 'hint' }, step.ask),
      h('label', { class: 'field' }, h('span', null, 'O que você vai avaliar'), name),
      scales,
    ],
    api.footer(nudge, next),
  );

  function refresh() {
    const rated = values.every(Boolean);
    next.disabled = !rated || name.value.trim().length < 2;
    nudge.textContent = rated ? `Nota: ${total()} de 100` : '';
  }

  function diagnose() {
    const subject = name.value.trim();
    const score = total();
    const low = step.criteria[weakest(values, step.formula)];
    const improvement = h('input', { type: 'text', class: 'field-input', maxlength: '160', autocomplete: 'off', placeholder: 'Uma mudança concreta' });
    const note = h('p', { class: 'nudge', role: 'status' });
    const form = h('form', { class: 'fields', onsubmit: save }, h('label', { class: 'field' }, h('span', null, 'Como você melhora esse ponto?'), improvement));
    api.show(
      [
        h('h2', { class: 'prompt' }, subject),
        h('div', { class: 'score' }, h('strong', null, score), h('span', null, 'de 100')),
        h('div', { class: 'weak-point' }, h('h3', null, `Ponto mais fraco: ${low.name.toLowerCase()}`), h('p', null, low.tip)),
        form,
      ],
      api.footer(note, api.mainButton('Guardar e continuar', () => form.requestSubmit()), api.mainButton('Pular', api.advance, { class: 'btn ghost' })),
    );

    function save(event) {
      event.preventDefault();
      const change = improvement.value.trim();
      const { idea, error } = api.accept(change, step, [], { text: `${subject}: ${score}/100. Melhorar “${low.name.toLowerCase()}”: ${change}` });
      if (error) {
        note.textContent = error;
        return shake(form);
      }
      api.keep(idea);
      api.advance();
    }
  }
}

export function rewriteStep(step, api) {
  const box = h('textarea', { class: 'idea-input', maxlength: '400', placeholder: 'Sua versão…', 'aria-label': 'Sua versão', oninput: () => (compare.disabled = box.value.trim().length < 8) });
  const nudge = h('p', { class: 'nudge', role: 'status' });
  const compare = api.mainButton('Comparar com exemplos', reveal, { disabled: true });
  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('blockquote', { class: 'weak' }, step.weak),
      h('ul', { class: 'checks' }, step.checks.map((check) => h('li', null, check))),
      box,
    ],
    api.footer(nudge, compare),
  );

  function reveal() {
    const { idea, error } = api.accept(box.value.trim(), step, []);
    if (error) {
      nudge.textContent = error;
      return shake(box);
    }
    api.show(
      [
        h('h2', { class: 'prompt' }, 'Compare'),
        h('blockquote', { class: 'mine' }, idea.raw),
        h('h3', null, step.examples.length > 1 ? 'Outras saídas' : 'Uma saída'),
        step.examples.map((example) => h('p', { class: 'example' }, rich(example))),
        h('p', { class: 'hint' }, 'Marque o que a sua versão já faz. O que ficar em branco é o próximo treino.'),
        step.checks.map((check) => h('label', { class: 'tick' }, h('input', { type: 'checkbox' }), h('span', null, check))),
      ],
      api.footer(api.mainButton('Guardar a minha versão', () => {
        api.keep(idea);
        api.advance();
      })),
    );
  }
}

export function blackoutStep(step, api) {
  const words = tokens(step.passage);
  const cutting = step.mode === 'cut';
  const picked = new Set();
  const preview = h('p', { class: 'preview', 'aria-live': 'polite' });
  const nudge = h('p', { class: 'nudge', role: 'status' });
  const done = api.mainButton('Guardar', save, { disabled: true });
  const passage = h('p', { class: blackoutClass(step.mode) }, words.map((word, i) => [
    h('button', {
      type: 'button', class: 'word', 'aria-pressed': 'false',
      onclick: (e) => {
        if (picked.has(i)) picked.delete(i);
        else picked.add(i);
        e.currentTarget.setAttribute('aria-pressed', String(picked.has(i)));
        buzz(6);
        refresh();
      },
    }, word),
    ' ',
  ]));

  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      h('p', { class: 'hint' }, step.hint ?? (cutting ? 'Toque nas palavras que podem sair.' : 'Toque nas palavras que ficam. O resto some.')),
      passage,
      preview,
    ],
    api.footer(nudge, done),
  );
  refresh();

  /** What is left: punctuation stays when cutting, goes when building a new phrase. */
  function result() {
    if (!cutting) return keptPhrase(step.passage, [...picked]);
    const left = words.filter((_, i) => !picked.has(i)).join(' ');
    return left.charAt(0).toUpperCase() + left.slice(1);
  }

  function refresh() {
    const missing = step.min - picked.size;
    done.disabled = missing > 0;
    done.textContent = missing > 0 ? `${cutting ? 'Cortar' : 'Escolher'} mais ${missing}` : 'Guardar';
    preview.textContent = result() || 'Seu texto aparece aqui.';
  }

  function save() {
    const { idea, error } = api.accept(result(), step, []);
    if (error) {
      nudge.textContent = error;
      return shake(preview);
    }
    api.keep(idea);
    api.advance();
  }
}

const INKS = [['#10163A', 'Tinta'], ['#C23A27', 'Coral'], ['#0F7F87', 'Água']];

export function sketchStep(step, api) {
  const canvas = h('canvas', { class: 'sketch', role: 'img', 'aria-label': 'Área de desenho. Desenhe com o dedo.' });
  const strokes = [];
  let ink = INKS[0][0];
  let current = null;

  const caption = h('input', { type: 'text', class: 'field-input', maxlength: '200', autocomplete: 'off', placeholder: 'Uma frase' });
  const nudge = h('p', { class: 'nudge', role: 'status' });
  const swatches = INKS.map(([color, name], i) =>
    h('button', {
      type: 'button', class: 'swatch', style: { '--ink-color': color }, 'aria-label': `Cor: ${name}`, 'aria-pressed': String(i === 0),
      onclick: () => {
        ink = color;
        swatches.forEach((s, k) => s.setAttribute('aria-pressed', String(k === i)));
      },
    }));
  const tool = (label, glyph, onclick) => h('button', { type: 'button', class: 'icon-btn', 'aria-label': label, onclick }, icon(glyph, 22));

  api.show(
    [
      h('h2', { class: 'prompt' }, step.title),
      step.hint && h('p', { class: 'hint' }, step.hint),
      canvas,
      h('div', { class: 'sketch-tools' }, swatches,
        tool('Desfazer', 'back', () => { strokes.pop(); draw(); }),
        tool('Limpar', 'trash', () => { strokes.length = 0; draw(); }),
        tool('Baixar o desenho', 'download', save)),
      h('label', { class: 'field' }, h('span', null, step.ask), caption),
    ],
    api.footer(nudge, api.mainButton('Concluir', finish)),
  );
  requestAnimationFrame(() => {
    const box = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
    draw();
  });

  // Points are kept as fractions of the canvas, so a redraw never depends on its size.
  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height];
  };
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    current = { ink, points: [point(event)] };
    strokes.push(current);
    draw();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!current) return;
    current.points.push(point(event));
    draw();
  });
  const lift = () => (current = null);
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);

  function draw() {
    const g = canvas.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = 3.5 * (window.devicePixelRatio || 1);
    for (const stroke of strokes) {
      g.strokeStyle = stroke.ink;
      g.beginPath();
      const [first] = stroke.points;
      g.moveTo(first[0] * canvas.width, first[1] * canvas.height);
      for (const [x, y] of stroke.points) g.lineTo(x * canvas.width, y * canvas.height);
      g.stroke();
    }
  }

  function save() {
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = h('a', { href: url, download: 'polvo-desenho.png' });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function finish() {
    const text = caption.value.trim();
    const { idea, error } = api.accept(text, step, [], { text: `Desenho: ${text}` });
    if (error) {
      nudge.textContent = text ? error : 'Dê um nome ao que você desenhou.';
      return shake(caption);
    }
    api.keep(idea);
    api.advance();
  }
}
