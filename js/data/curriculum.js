// The dive: six sea zones, five lessons each, then the endless abyss.
import { pick, sample, seeded } from '../core/rng.js';
import { wordCount, normalize } from '../core/text.js';
import * as B from './banks.js';

export const TECHNIQUE_NAMES = {
  usos: 'Usos alternativos', lista: 'Lista relâmpago', aleatorio: 'Palavra intrusa', divergir: 'Divergir e escolher',
  folego: 'Fôlego longo', chapeus: 'Seis chapéus', expectativa: 'Quebra de expectativa', tres: 'Regra de três',
  exagero: 'Exagero', olhar: 'Ponto de vista', premissa: 'Se isso é verdade', ese: 'E se…?', desejo: 'Desejo e obstáculo',
  espinha: 'Espinha da história', cliche: 'Clichê ao avesso', seis: 'Seis palavras', chatice: 'Caça-chatices',
  contra: 'Brainstorm do contra', scamper: 'SCAMPER', xy: 'X para Y', cem: 'Teste de R$ 100', po: 'Provocação PO',
  conexao: 'Conexão forçada', inversao: 'Inversão de regras', restricao: 'Restrição criativa', garrafa: 'Garrafas',
  colisor: 'Colisor', conselho: 'Conselho dos doidos', casamento: 'Casamento de ideias',
};

const quiz = (title, options, answer, why) => ({ kind: 'quiz', title, options, answer, why });
const listStep = (fields) => ({ kind: 'list', min: 3, goal: 7, placeholder: 'Sua ideia…', ...fields });

const SIX_WORDS = { text: 'Exatamente seis palavras.', check: (t) => wordCount(t) === 6, strict: true, fail: (t) => `Essa tem ${wordCount(t)}. Precisa de seis.` };
const NO_A = { text: 'Sem a letra A.', check: (t) => !normalize(t).includes('a'), strict: true, fail: () => 'Tem letra A aí. Tente outra.' };

// ---- step generators: each takes a seeded rng and returns a ready step ----

const uses = (opts) => (rng) => {
  const object = pick(rng, B.OBJECTS);
  return listStep({ title: `Para que mais serve ${object.name}?`, hint: 'Vale uso impossível.', common: object.common, placeholder: 'Um uso…', ...opts });
};

const lightning = (opts) => (rng) =>
  listStep({ title: pick(rng, B.LIGHTNING), hint: 'A primeira que vier. Depois a próxima.', min: 4, goal: 8, timer: 90, ...opts });

const randomEntry = (rng) => {
  const word = pick(rng, B.WORDS);
  return listStep({ title: `Melhore ${pick(rng, B.CONTEXTS)} inspirado em “${word}”`, hint: `Pense na forma, no som, no cheiro e no uso de “${word}”.` });
};

const badNames = (rng) =>
  listStep({ title: `Nomes péssimos para ${pick(rng, B.WORST_TARGETS)}`, hint: 'Quanto pior, melhor. O crítico está de folga.', min: 3, goal: 8, type: 'piada' });

const hats = (ids, perHat = 1) => (rng) => ({
  kind: 'hats',
  title: 'Um chapéu de cada vez',
  dilemma: pick(rng, B.DILEMMAS),
  hats: ids,
  perHat,
});

const greenList = (rng) =>
  listStep({ title: `Chapéu verde: outras formas de “${pick(rng, B.DILEMMAS)}”`, hint: 'Alternativas, desvios, versões malucas. Nada é vetado.', min: 4, goal: 9 });

const setup = (rng) =>
  listStep({ title: 'Termine do jeito que ninguém espera', starter: pick(rng, B.SETUPS), min: 2, goal: 5, type: 'piada', placeholder: 'O final…' });

const three = (rng) => ({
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

const exaggeration = (rng) =>
  listStep({ title: 'Exagere até quebrar', starter: pick(rng, B.EXAGGERATIONS), hint: 'Mostre uma consequência concreta.', min: 3, goal: 6, type: 'piada', placeholder: '…o quê?' });

const voice = (rng) =>
  listStep({ title: pick(rng, B.VOICES), hint: 'Fale como se fosse a coisa: o que ela vê, sente e reclama?', type: 'piada', placeholder: 'Uma fala…' });

const premise = (rng) =>
  listStep({ title: `${pick(rng, B.PREMISES)}. Se isso é verdade, o que mais é?`, hint: 'Aceite a regra e siga a lógica até o fim.', min: 3, goal: 8, type: 'piada' });

const whatIf = (rng) =>
  listStep({ title: 'Invente perguntas “E se…?”', hint: `Exemplo: E se ${pick(rng, B.SEEDS)}?`, starter: 'E se', type: 'historia', placeholder: '…o quê?' });

const desire = (rng) => {
  const who = pick(rng, B.REELS.historia[0].options);
  return listStep({ title: `${who[0].toUpperCase()}${who.slice(1)} precisa ${pick(rng, B.REELS.historia[2].options)}. O que atrapalha?`, hint: 'Obstáculos de fora, de dentro e de quem ama.', type: 'historia', placeholder: 'Um obstáculo…' });
};

const spine = (rng) => ({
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

const cliche = (rng) =>
  listStep({ title: `Vire do avesso: ${pick(rng, B.CLICHES)}`, hint: 'Troque quem faz, o motivo ou o resultado.', min: 2, goal: 6, type: 'historia', placeholder: 'A versão ao contrário…' });

const sixWords = (rng) =>
  listStep({ title: `Histórias de seis palavras sobre ${pick(rng, B.SIX_WORD_THEMES)}`, hint: 'Uma vida inteira cabe em seis palavras.', rule: SIX_WORDS, min: 2, goal: 5, type: 'historia', placeholder: 'Seis palavras…' });

const annoyances = (rng) =>
  listStep({ title: `Chatices que ${pick(rng, B.AUDIENCES)} enfrentam toda semana`, hint: 'Pequenas e repetidas valem ouro.', min: 4, goal: 9, type: 'negocio', placeholder: 'Uma chatice…' });

const worst = (rng) => ({
  kind: 'flip',
  title: `Como fazer de ${pick(rng, B.WORST_TARGETS)} a pior experiência possível?`,
  hint: 'Seja cruel. Isso vai virar ouro em seguida.',
  flipTitle: 'Agora vire do avesso: cada horror vira uma vantagem',
  min: 3,
  goal: 6,
  type: 'negocio',
});

const scamper = (rng) =>
  listStep({ title: `Reinvente ${pick(rng, B.PRODUCTS)}`, cards: B.SCAMPER.map((s) => `${s.verb}: ${s.ask}`), type: 'negocio' });

const xForY = (rng) =>
  listStep({ title: `${pick(rng, B.BRANDS)} para ${pick(rng, B.AUDIENCES)}: que negócios saem daí?`, hint: 'Copie o mecanismo, não o produto.', type: 'negocio', placeholder: 'Um negócio…' });

const hundred = (rng) =>
  listStep({ title: `Negócios para testar no sábado com R$ 100, para ${pick(rng, B.AUDIENCES)}`, hint: 'Se precisa de mais, encolha a ideia.', type: 'negocio', placeholder: 'Um teste…' });

const provocation = (rng) =>
  listStep({ title: `PO: ${pick(rng, B.PROVOCATIONS)}`, hint: 'Não julgue a frase. O que ela faz você pensar? O que mudaria?', placeholder: 'Uma ideia que saiu daí…' });

const forced = (opts) => (rng) => {
  const [a, b] = sample(rng, B.WORDS, 2);
  return listStep({ title: `Invente algo juntando “${a}” e “${b}”`, hint: 'Produto, cena, piada: tudo vale.', min: 3, goal: 8, ...opts });
};

const rules = (rng) => ({
  kind: 'flip',
  title: `O que “todo mundo sabe” sobre ${pick(rng, B.CONTEXTS)}?`,
  hint: 'Liste regras que ninguém questiona.',
  flipTitle: 'Quebre uma de cada vez: e se fosse o contrário?',
  min: 3,
  goal: 6,
});

const noA = (rng) =>
  listStep({ title: `Nomes para ${pick(rng, B.WORST_TARGETS)} sem usar a letra A`, rule: NO_A, min: 3, goal: 6, placeholder: 'Um nome…' });

// ---- lessons ----

const lesson = (id, title, technique, type, tip, steps) => ({ id, title, technique, type, tip, steps });

export const CURRICULUM = [
  {
    id: 'superficie', name: 'Superfície', theme: 'Soltar a cuca', depth: '0 a 200 m',
    lessons: [
      lesson('1-1', 'Primeiro mergulho', 'usos', 'livre', 'Quantidade vem antes de qualidade. As primeiras respostas são as que todo mundo daria. Continue, e as estranhas aparecem.', [
        quiz('Numa chuva de ideias, o que fazer primeiro?', ['Julgar cada ideia na hora', 'Juntar muitas e julgar depois', 'Esperar a ideia perfeita'], 1, 'Julgar enquanto cria trava a criação. Primeiro abra, depois escolha.'),
        uses({ min: 3, goal: 6 }),
      ]),
      lesson('1-2', 'Relâmpago', 'lista', 'livre', 'Com o relógio correndo, o crítico interno não tem tempo de falar.', [lightning()]),
      lesson('1-3', 'Palavra intrusa', 'aleatorio', 'livre', 'Uma palavra sorteada tira a cabeça do caminho de sempre. Force a ligação, por mais torta que pareça.', [randomEntry]),
      lesson('1-4', 'Abrir e fechar', 'divergir', 'livre', 'Divergir é abrir o leque. Convergir é escolher. São dois momentos, nunca ao mesmo tempo.', [
        quiz('Você tem 20 ideias na tela. Escolher a melhor é pensamento…', ['Divergente', 'Convergente', 'Aleatório'], 1, 'Convergir é reduzir: comparar, cortar, lapidar.'),
        badNames,
      ]),
      lesson('1-5', 'Fôlego longo', 'folego', 'livre', 'Hoje a meta é o Abismo: 11 ideias. Quando achar que acabou, espere dez segundos. Costuma vir mais uma.', [uses({ min: 5, goal: 11, chaos: true })]),
    ],
  },
  {
    id: 'recife', name: 'Recife dos Chapéus', theme: 'Pensamento paralelo', depth: '200 a 500 m',
    lessons: [
      lesson('2-1', 'Fatos e frio na barriga', 'chapeus', 'livre', 'Pensar em paralelo é olhar em uma direção por vez. Cada cor de chapéu é uma direção.', [
        quiz('No pensamento paralelo de Edward de Bono, o grupo…', ['Divide-se para defender lados opostos', 'Olha na mesma direção ao mesmo tempo', 'Pensa em dois assuntos juntos'], 1, 'Em vez de briga de opiniões, todos usam o mesmo chapéu de cada vez. Sozinho, funciona igual: um modo por vez.'),
        hats(['branco', 'vermelho']),
      ]),
      lesson('2-2', 'Nuvem e sol', 'chapeus', 'livre', 'Preto procura onde quebra. Amarelo procura o que há de bom. Os dois precisam de motivos.', [
        quiz('“Se chover no dia, o prejuízo é certo.” Que chapéu é esse?', ['Preto', 'Amarelo', 'Verde'], 0, 'O preto aponta riscos. É útil, desde que tenha a sua hora.'),
        hats(['preto', 'amarelo']),
      ]),
      lesson('2-3', 'Tudo verde', 'chapeus', 'livre', 'No chapéu verde ninguém critica. É só alternativa, desvio e maluquice.', [greenList]),
      lesson('2-4', 'O capitão', 'chapeus', 'livre', 'O azul cuida do processo: o que vamos pensar, o que aprendemos e o que fazer agora.', [
        quiz('Qual chapéu costuma abrir e fechar a conversa?', ['Vermelho', 'Azul', 'Branco'], 1, 'O azul organiza: define a pergunta no começo e o próximo passo no fim.'),
        hats(['branco', 'azul']),
      ]),
      lesson('2-5', 'Os seis de uma vez', 'chapeus', 'livre', 'Chefão do recife: passe a mesma ideia pelos seis modos.', [hats(['azul', 'branco', 'vermelho', 'amarelo', 'preto', 'verde'])]),
    ],
  },
  {
    id: 'piadas', name: 'Floresta de Algas', theme: 'Piadas', depth: '500 a 900 m',
    lessons: [
      lesson('3-1', 'O tombo', 'expectativa', 'piada', 'A piada leva o público para um lado e termina no outro. Quanto mais óbvio o caminho, maior o tombo.', [
        quiz('“Minha academia é tão boa que…” Qual final quebra a expectativa?', ['tem muitos aparelhos novos', 'eu já emagreci R$ 90 por mês', 'abre todos os dias'], 1, 'Você espera perder quilos; quem emagreceu foi a carteira.'),
        setup,
      ]),
      lesson('3-2', 'Um, dois, tropeço', 'tres', 'piada', 'Duas coisas criam um padrão. A terceira quebra. É a regra de três.', [three]),
      lesson('3-3', 'Aumenta que é pouco', 'exagero', 'piada', 'Exagero bom é específico: troque “muito caro” pelo que o preço fez acontecer.', [
        quiz('Qual exagero é mais engraçado?', ['A fila estava muito, muito grande', 'A fila era tão grande que o último já era bisneto do primeiro', 'A fila estava enorme mesmo'], 1, 'Uma consequência concreta vira imagem. “Muito” não vira nada.'),
        exaggeration,
      ]),
      lesson('3-4', 'Na pele do outro', 'olhar', 'piada', 'O assunto mais batido fica novo quando quem fala é um objeto, um bicho ou a pessoa errada.', [voice]),
      lesson('3-5', 'Levando a sério', 'premissa', 'piada', 'Aceite a premissa absurda e raciocine direito dentro dela: “se isso é verdade, o que mais é?”.', [
        quiz('Combinado: seu chefe é um ganso. Qual é o próximo passo bom?', ['“Então nada faz sentido”', '“Então a reunião tem pauta de migalhas”', 'Trocar para outro absurdo'], 1, 'Seguir a lógica da premissa rende muito mais do que somar absurdos soltos.'),
        premise,
      ]),
    ],
  },
  {
    id: 'historias', name: 'Naufrágio', theme: 'Histórias', depth: '900 a 1.400 m',
    lessons: [
      lesson('4-1', 'E se…?', 'ese', 'historia', 'Uma boa pergunta “E se” muda uma regra do mundo e o conflito nasce sozinho.', [
        quiz('Qual pergunta puxa mais história?', ['E se chovesse na terça?', 'E se toda mentira deixasse uma marca no rosto?', 'E se a casa fosse azul?'], 1, 'Ela muda as regras e coloca alguém em apuros na mesma hora.'),
        whatIf,
      ]),
      lesson('4-2', 'Querer e não poder', 'desejo', 'historia', 'História é alguém que quer algo e não consegue fácil.', [desire]),
      lesson('4-3', 'A espinha', 'espinha', 'historia', 'A “espinha da história”, de Kenn Adams, monta começo, meio e fim em poucas frases.', [spine]),
      lesson('4-4', 'Clichê ao avesso', 'cliche', 'historia', 'Clichê é atalho que o público conhece. Pegue o atalho e vire na contramão.', [cliche]),
      lesson('4-5', 'Seis palavras', 'seis', 'historia', 'Limite apertado obriga a escolher cada palavra. O que fica de fora também conta a história.', [sixWords]),
    ],
  },
  {
    id: 'negocios', name: 'Fendas do Tesouro', theme: 'Negócios', depth: '1.400 a 2.000 m',
    lessons: [
      lesson('5-1', 'Caça-chatices', 'chatice', 'negocio', 'Comece pelo problema. Incômodo que se repete é pista de que alguém pagaria.', [
        quiz('Onde costuma morar uma boa ideia de negócio?', ['Num produto bonito procurando comprador', 'Num incômodo que se repete e alguém já remenda', 'Na moda desta semana'], 1, 'Gambiarra é prova de dor: alguém já gasta tempo ou dinheiro para resolver.'),
        annoyances,
      ]),
      lesson('5-2', 'Do contra', 'contra', 'negocio', 'É mais fácil imaginar como estragar. Depois é só virar cada estrago do avesso.', [worst]),
      lesson('5-3', 'SCAMPER', 'scamper', 'negocio', 'Sete alavancas para mexer no que já existe: substituir, combinar, adaptar, modificar, outro uso, eliminar e reorganizar.', [scamper]),
      lesson('5-4', 'Uber de quê?', 'xy', 'negocio', 'Pegue o mecanismo de um negócio conhecido e plante em outro público.', [xForY]),
      lesson('5-5', 'Sábado com R$ 100', 'cem', 'negocio', 'Ideia boa dá para testar pequeno e logo.', [
        quiz('Antes de investir numa ideia, o melhor é…', ['Encomendar um logotipo', 'Oferecer para dez pessoas e ver quem paga', 'Alugar um ponto'], 1, 'Pagamento é a opinião que vale.'),
        hundred,
      ]),
    ],
  },
  {
    id: 'abismo', name: 'Abismo', theme: 'Pensamento lateral', depth: '2.000 m e além',
    lessons: [
      lesson('6-1', 'PO!', 'po', 'livre', 'PO marca uma provocação: uma frase que não precisa ser verdade, só precisa empurrar você para outro lugar.', [
        quiz('Para que serve uma provocação PO?', ['Provar que a frase é verdadeira', 'Saltar para fora do caminho de sempre', 'Encerrar a discussão'], 1, 'A frase é um trampolim. O que vale é onde você cai.'),
        provocation,
      ]),
      lesson('6-2', 'Cruzamento', 'conexao', 'livre', 'Duas coisas sem nada a ver. Sua cabeça é obrigada a construir a ponte.', [forced()]),
      lesson('6-3', 'Virando as regras', 'inversao', 'livre', 'Toda área tem regras que ninguém questiona. Liste e inverta.', [rules]),
      lesson('6-4', 'De mãos amarradas', 'restricao', 'livre', 'Restrição não atrapalha: ela fecha a porta óbvia e força outra.', [noA]),
      lesson('6-5', 'O Kraken', 'conexao', 'livre', 'Chefão final: conexão forçada, chapéus e correnteza.', [forced({ goal: 6 }), hats(['verde', 'preto']), lightning({ chaos: true })]),
    ],
  },
];

export const allLessons = () => CURRICULUM.flatMap((z) => z.lessons);
export const lessonById = (id) => allLessons().find((l) => l.id === id);
export const zoneOfLesson = (id) => CURRICULUM.find((z) => z.lessons.some((l) => l.id === id));
export const buildStep = (step, rng) => (typeof step === 'function' ? step(rng) : step);

export function isZoneOpen(state, zoneIndex) {
  if (zoneIndex === 0 || state.jumps?.includes(CURRICULUM[zoneIndex].id)) return true;
  return CURRICULUM[zoneIndex - 1].lessons.every((l) => state.lessons[l.id]);
}

export function isUnlocked(state, id) {
  const zoneIndex = CURRICULUM.findIndex((z) => z.lessons.some((l) => l.id === id));
  if (zoneIndex < 0) return false;
  if (state.lessons[id]) return true;
  const { lessons } = CURRICULUM[zoneIndex];
  const position = lessons.findIndex((l) => l.id === id);
  return position === 0 ? isZoneOpen(state, zoneIndex) : Boolean(state.lessons[lessons[position - 1].id]);
}

export const nextLesson = (state) => allLessons().find((l) => !state.lessons[l.id] && isUnlocked(state, l.id)) ?? null;

// ---- daily dive and endless abyss ----

const POOLS = {
  historias: [['ese', 'historia', whatIf], ['desejo', 'historia', desire], ['seis', 'historia', sixWords], ['cliche', 'historia', cliche]],
  piadas: [['exagero', 'piada', exaggeration], ['expectativa', 'piada', setup], ['olhar', 'piada', voice], ['premissa', 'piada', premise], ['tres', 'piada', three]],
  negocios: [['chatice', 'negocio', annoyances], ['xy', 'negocio', xForY], ['scamper', 'negocio', scamper], ['cem', 'negocio', hundred], ['contra', 'negocio', worst]],
  geral: [['lista', 'livre', lightning()], ['usos', 'livre', uses({ min: 4, goal: 9 })], ['conexao', 'livre', forced()], ['po', 'livre', provocation], ['aleatorio', 'livre', randomEntry]],
};

function pickFromInterest(rng, interest) {
  const all = Object.values(POOLS).flat();
  if (!POOLS[interest]) return pick(rng, all);
  return pick(rng, rng() < 0.7 ? POOLS[interest] : POOLS.geral);
}

export function dailyDive(dateKey, interest = 'tudo') {
  const rng = seeded(`daily:${dateKey}:${interest}`);
  const [technique, type, generator] = pickFromInterest(rng, interest);
  return {
    id: 'daily',
    title: 'Desafio do dia',
    technique,
    type,
    bonusXp: 50,
    tip: 'O mesmo desafio o dia inteiro. Vale um bônus de 50 XP.',
    steps: [generator(rng)],
  };
}

export function abyssDive(rng, interest = 'tudo') {
  const [technique, type, generator] = pickFromInterest(rng, interest);
  const step = generator(rng);
  const chaotic = step.kind === 'list' && !step.rule ? { ...step, chaos: true } : step;
  return { id: 'abyss', title: 'Abismo sem fim', technique, type, tip: 'Cada descida é diferente. A correnteza pode mudar as regras.', steps: [chaotic] };
}
