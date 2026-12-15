// Exercises whose prompt is drawn from the word banks, so no two visits are alike.
// Each takes a seeded random generator and returns a ready step.
import { pick, sample } from '../core/rng.js';
import { wordCount, normalize } from '../core/text.js';
import { list, scamperList } from './steps.js';
import * as B from './banks.js';

const SIX_WORDS = { text: 'Exatamente seis palavras.', check: (t) => wordCount(t) === 6, strict: true, fail: (t) => `Essa tem ${wordCount(t)}. Precisa de seis.` };
const upper = (text) => text[0].toUpperCase() + text.slice(1);
/** Capitalizes "um clube…" but leaves brand names such as iFood alone. */
const article = (text) => (/^(um|uma) /.test(text) ? upper(text) : text);
const NO_A = { text: 'Sem a letra A.', check: (t) => !normalize(t).includes('a'), strict: true, fail: () => 'Tem letra A aí. Tente outra.' };

export const uses = (opts) => (rng) => {
  const object = pick(rng, B.OBJECTS);
  return list({ title: `Para que mais serve ${object.name}?`, hint: 'Vale uso impossível.', common: object.common, placeholder: 'Um uso…', ...opts });
};

export const lightning = (opts) => (rng) =>
  list({ title: pick(rng, B.LIGHTNING), hint: 'A primeira que vier. Depois a próxima.', min: 4, goal: 8, timer: 90, ...opts });

export const randomEntry = (rng) => {
  const word = pick(rng, B.WORDS);
  return list({ title: `Melhore ${pick(rng, B.CONTEXTS)} com uma ideia tirada de “${word}”`, hint: `Pense na forma, no som, no cheiro e no uso de “${word}”.` });
};

export const badNames = (rng) =>
  list({ title: `Nomes péssimos para ${pick(rng, B.WORST_TARGETS)}`, hint: 'Quanto pior, melhor. O crítico está de folga.', min: 3, goal: 8, type: 'piada' });

export const greenList = (rng) =>
  list({ title: `Chapéu verde: outras formas de “${pick(rng, B.DILEMMAS)}”`, hint: 'Alternativas, desvios, versões malucas. Nada é vetado.', min: 4, goal: 9 });

export const setup = (rng) =>
  list({ title: 'Termine do jeito que ninguém espera', starter: pick(rng, B.SETUPS), min: 2, goal: 5, type: 'piada', placeholder: 'O final…' });

export const three = (rng) => ({
  kind: 'fields',
  title: pick(rng, B.THREES),
  hint: 'Duas normais criam o ritmo. A terceira derruba.',
  fields: [
    { label: 'Primeira: normal', placeholder: 'Algo esperado' },
    { label: 'Segunda: normal', placeholder: 'No mesmo trilho' },
    { label: 'Terceira: o tombo', placeholder: 'O que ninguém espera' },
  ],
  min: 1,
  goal: 3,
  type: 'piada',
});

export const exaggeration = (rng) =>
  list({ title: 'Exagere até quebrar', starter: pick(rng, B.EXAGGERATIONS), hint: 'Mostre uma consequência concreta.', min: 3, goal: 6, type: 'piada', placeholder: '…o quê?' });

export const voice = (rng) =>
  list({ title: pick(rng, B.VOICES), hint: 'Fale como se fosse a coisa: o que ela vê, sente e reclama?', type: 'piada', placeholder: 'Uma fala…' });

export const premise = (rng) =>
  list({ title: `${pick(rng, B.PREMISES)}. Se isso é verdade, o que mais é?`, hint: 'Aceite a regra e siga a lógica até o fim.', min: 3, goal: 8, type: 'piada' });

export const whatIf = (rng) =>
  list({ title: 'Invente perguntas “E se…?”', hint: `Exemplo: E se ${pick(rng, B.SEEDS)}?`, starter: 'E se', type: 'historia', placeholder: '…o quê?' });

export const desire = (rng) => {
  const who = pick(rng, B.REELS.historia[0].options);
  return list({ title: `${upper(who)} precisa ${pick(rng, B.REELS.historia[2].options)}. O que atrapalha?`, hint: 'Obstáculos de fora, de dentro e de quem ama.', type: 'historia', placeholder: 'Um obstáculo…' });
};

export const spine = (rng) => ({
  kind: 'fields',
  title: `Uma história com ${pick(rng, B.REELS.historia[0].options)} ${pick(rng, B.REELS.historia[1].options)}`,
  hint: 'Uma frase por linha basta.',
  fields: [
    { label: 'Era uma vez…', placeholder: 'Quem e onde' },
    { label: 'Todos os dias…', placeholder: 'A rotina' },
    { label: 'Até que um dia…', placeholder: 'A quebra' },
    { label: 'Por causa disso…', placeholder: 'A consequência' },
    { label: 'Até que finalmente…', placeholder: 'A virada' },
  ],
  labeled: true,
  min: 1,
  goal: 1,
  type: 'historia',
});

export const cliche = (rng) =>
  list({ title: `Vire do avesso: ${pick(rng, B.CLICHES)}`, hint: 'Troque quem faz, o motivo ou o resultado.', min: 2, goal: 6, type: 'historia', placeholder: 'A versão ao contrário…' });

export const sixWords = (rng) =>
  list({ title: `Histórias de seis palavras sobre ${pick(rng, B.SIX_WORD_THEMES)}`, hint: 'Uma vida inteira cabe em seis palavras.', rule: SIX_WORDS, min: 2, goal: 5, type: 'historia', placeholder: 'Seis palavras…' });

export const annoyances = (rng) =>
  list({ title: `Chatices da semana de ${pick(rng, B.AUDIENCES)}`, hint: 'Pequenas e repetidas valem ouro.', min: 4, goal: 9, type: 'negocio', placeholder: 'Uma chatice…' });

export const worst = (rng) => ({
  kind: 'flip',
  title: `Como fazer de ${pick(rng, B.WORST_TARGETS)} a pior experiência possível?`,
  hint: 'Seja cruel. Isso vai virar ouro em seguida.',
  flipTitle: 'Agora vire do avesso: cada horror vira uma vantagem',
  min: 3,
  goal: 6,
  type: 'negocio',
  placeholder: 'Um horror…',
});

export const scamper = (rng) => scamperList(`Reinvente ${pick(rng, B.PRODUCTS)}`, { type: 'negocio' });

export const xForY = (rng) =>
  list({ title: `${article(pick(rng, B.BRANDS))} para ${pick(rng, B.AUDIENCES)}: que negócios saem daí?`, hint: 'Copie o mecanismo, não o produto.', type: 'negocio', placeholder: 'Um negócio…' });

export const hundred = (rng) =>
  list({ title: `Negócios para testar no sábado com R$ 100, para ${pick(rng, B.AUDIENCES)}`, hint: 'Se precisa de mais, encolha a ideia.', type: 'negocio', placeholder: 'Um teste…' });

export const provocation = (rng) =>
  list({ title: `PO: ${pick(rng, B.PROVOCATIONS)}`, hint: 'Não julgue a frase. O que ela faz você pensar? O que mudaria?', placeholder: 'Uma ideia que saiu daí…' });

export const forced = (opts) => (rng) => {
  const [a, b] = sample(rng, B.WORDS, 2);
  return list({ title: `Invente algo juntando “${a}” e “${b}”`, hint: 'Produto, cena, piada: tudo vale.', min: 3, goal: 8, ...opts });
};

export const rules = (rng) => ({
  kind: 'flip',
  title: `O que “todo mundo sabe” sobre ${pick(rng, B.CONTEXTS)}?`,
  hint: 'Liste regras que ninguém questiona.',
  flipTitle: 'Quebre uma de cada vez: e se fosse o contrário?',
  min: 3,
  goal: 6,
  placeholder: 'Uma regra…',
});

export const noA = (rng) =>
  list({ title: `Nomes para ${pick(rng, B.WORST_TARGETS)} sem usar a letra A`, rule: NO_A, min: 3, goal: 6, placeholder: 'Um nome…' });

// ---- comedy ----

export const expected = (rng) =>
  list({ title: `${pick(rng, B.SITUATIONS)}: o que todo mundo espera que aconteça?`, hint: 'Liste o óbvio. É o caminho que a piada vai trair.', min: 3, goal: 6, type: 'piada', placeholder: 'O esperado…' });

export const unexpected = (rng) =>
  list({ title: `${pick(rng, B.SITUATIONS)}: agora, o que ninguém espera?`, hint: 'Pense no contrário, no exagero, no detalhe errado.', min: 3, goal: 7, type: 'piada', placeholder: 'A surpresa…' });

export const puns = (rng) => {
  const word = pick(rng, B.PUNS);
  return list({ title: `Frases que usam “${word}” em dois sentidos`, hint: 'Comece por um sentido e deixe o outro aparecer no fim.', min: 2, goal: 5, type: 'piada', placeholder: 'Uma frase…' });
};

export const specific = (rng) =>
  list({ title: `Deixe específico: “${pick(rng, B.VAGUE)}”`, hint: 'Número, marca, cheiro, hora, nome próprio.', min: 3, goal: 7, type: 'piada', placeholder: 'A versão com imagem…' });

export const compare = (rng) =>
  list({ title: `Compare ${pick(rng, B.REELS.piada[0].options)} com “${pick(rng, B.WORDS)}”`, hint: 'Sempre diga o porquê: “é tipo…, porque…”.', min: 2, goal: 5, type: 'piada', placeholder: 'É tipo…' });

export const tags = (rng) =>
  list({ title: `Três tags para: “${pick(rng, B.TAG_BASES)}”`, hint: 'Sem nova premissa: só o “e o que mais?”.', min: 3, goal: 6, type: 'piada', placeholder: 'E…' });

export const habits = (rng) =>
  list({ title: `Manias de quem está ${pick(rng, B.MOMENTS)}`, hint: 'O que todo mundo faz e ninguém comenta?', min: 3, goal: 7, type: 'piada', placeholder: 'Uma mania…' });

// ---- creative theft ----

export const retell = (rng) =>
  list({ title: `Recrie algo que você ama como se fosse ${pick(rng, B.ART_WORLDS)}`, hint: 'Leve o coração, troque o resto.', min: 3, goal: 6, placeholder: 'Se fosse…' });

export const hobbyMix = (rng) =>
  list({ title: `Junte um hobby seu com ${pick(rng, B.CONTEXTS)}`, hint: 'O que um empresta para o outro?', min: 3, goal: 7, placeholder: 'Uma mistura…' });
