// Builders for the kinds of step a lesson is made of. Anything that should differ from one visit
// to the next is a function of the random generator; the rest is a plain object.
import { pick, sample, shuffle } from '../core/rng.js';
import { SCENARIOS } from './scenarios.js';
import { SCAMPER } from './banks.js';

export const lesson = (id, title, technique, type, tip, steps) => ({ id, title, technique, type, tip, steps });

export const learn = (title, body, example) => ({ kind: 'learn', title, body, ...(example && { example }) });

/** Options are reshuffled every visit, so the right place is never memorised. */
export const quiz = (title, options, answer, why) => (rng) => {
  const order = shuffle(rng, options.map((_, i) => i));
  return { kind: 'quiz', title, options: order.map((i) => options[i]), answer: order.indexOf(answer), why };
};

/** items: [text, bucket index, why]. Each visit draws `show` of them. */
export const sort = (title, buckets, items, show = 6) => (rng) => ({
  kind: 'sort',
  title,
  buckets,
  items: sample(rng, items, Math.min(show, items.length)).map(([text, bucket, why]) => ({ text, bucket, why })),
});

export const match = (title, pairs, show = 4) => (rng) => ({ kind: 'match', title, pairs: sample(rng, pairs, Math.min(show, pairs.length)) });

/** items come in the right order; the screen shuffles them. */
export const order = (title, items, why) => ({ kind: 'order', title, items, why });

/** text has one "___" per answer; `groups` lists blanks whose order does not matter. */
export const fill = (title, text, answers, distractors, why, groups) => ({ kind: 'fill', title, text, answers, distractors, why, ...(groups && { groups }) });

export const list = (options) => ({ kind: 'list', min: 3, goal: 7, placeholder: 'Sua ideia…', ...options });

/** A list whose question is drawn on each visit: a set of titles, or a function of the generator. */
export const drawn = (title, options) => (rng) =>
  list({ ...options, title: typeof title === 'function' ? title(rng) : pick(rng, [title].flat()) });

export const flip = (title, hint, flipTitle, options) => ({ kind: 'flip', title, hint, flipTitle, min: 3, goal: 6, placeholder: 'Um item…', ...options });

/** labels: [label, placeholder]. `template` joins the answers, with {0}, {1}… for each field. */
export const fields = (title, labels, options) => ({
  kind: 'fields',
  title,
  fields: labels.map(([label, placeholder]) => ({ label, placeholder })),
  min: 1,
  goal: 1,
  ...options,
});

export const hats = (ids, dilemmas) => (rng) => ({ kind: 'hats', title: 'Um chapéu de cada vez', dilemma: pick(rng, dilemmas), hats: ids, perHat: 1 });

/** criteria: [name, low end, high end, what to do if it is the weak one]. */
export const rate = (title, ask, formula, criteria, options) => ({
  kind: 'rate',
  title,
  ask,
  formula,
  criteria: criteria.map(([name, low, high, tip]) => ({ name, low, high, tip })),
  ...options,
});

export const VALUE_CRITERIA = [
  ['Resultado dos sonhos', 'um detalhe', 'muda a vida', 'Fale do depois que a pessoa quer, não do seu produto.'],
  ['Chance de dar certo', 'duvido', 'certeza', 'Mostre provas: casos, demonstração, teste ou garantia.'],
  ['Demora até o resultado', 'na hora', 'meses', 'Entregue uma primeira vitória rápida, mesmo pequena.'],
  ['Esforço do cliente', 'quase nada', 'muito', 'Faça partes por ele: modelos prontos, lembretes, “fazemos juntos”.'],
];

/** variants: [weak version, better version, …]. */
export const rewrite = (title, variants, checks) => (rng) => {
  const [weak, ...examples] = pick(rng, variants);
  return { kind: 'rewrite', title, weak, examples, checks };
};

/** Keep words from a passage, or with mode 'cut' strike out the ones that are not needed. */
export const blackout = (title, passages, options) => (rng) => ({ kind: 'blackout', title, passage: pick(rng, passages), min: 4, mode: 'keep', ...options });

export const sketch = (titles, ask, options) => (rng) => ({ kind: 'sketch', title: pick(rng, [titles].flat()), ask, ...options });

export const talk = (...ids) => (rng) => {
  const wanted = pick(rng, ids);
  const { title, scene, persona, start, nodes } = SCENARIOS.find((s) => s.id === wanted);
  return { kind: 'talk', title: `Ligação: ${title}`, scene, persona, start, nodes };
};

export const choose = (prompt = 'Qual é o menor primeiro passo para a sua favorita?') => ({ kind: 'choose', title: 'Escolha as que valem ouro', prompt });

export const mission = (...options) => (rng) => ({ kind: 'mission', title: 'Leve para a vida real', options: sample(rng, options, Math.min(3, options.length)) });

/** A list with the seven SCAMPER levers on a card to flip through. */
export const scamperList = (title, options) => list({ title, cards: SCAMPER.map((s) => `${s.verb}: ${s.ask}`), ...options });
