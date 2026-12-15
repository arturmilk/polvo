// The four trails (creativity, business, comedy, the artist's studio), plus the daily dive and the abyss.
import { pick, seeded } from '../core/rng.js';
import * as g from './generators.js';
import { choose } from './steps.js';
import { criatividade } from './tracks/criatividade.js';
import { negocios } from './tracks/negocios.js';
import { piadas } from './tracks/piadas.js';
import { artista } from './tracks/artista.js';

export const TECHNIQUE_NAMES = {
  // creativity
  usos: 'Usos alternativos', lista: 'Lista relâmpago', aleatorio: 'Palavra intrusa', divergir: 'Divergir e escolher',
  folego: 'Fôlego longo', chapeus: 'Seis chapéus', expectativa: 'Quebra de expectativa', tres: 'Regra de três',
  exagero: 'Exagero', olhar: 'Ponto de vista', premissa: 'Se isso é verdade', ese: 'E se…?', desejo: 'Desejo e obstáculo',
  espinha: 'Espinha da história', cliche: 'Clichê ao avesso', seis: 'Seis palavras', chatice: 'Caça-chatices',
  contra: 'Brainstorm do contra', scamper: 'SCAMPER', xy: 'X para Y', cem: 'Teste de R$ 100', po: 'Provocação PO',
  conexao: 'Conexão forçada', inversao: 'Inversão de regras', restricao: 'Restrição criativa', garrafa: 'Garrafas',
  colisor: 'Colisor', conselho: 'Conselho dos doidos', casamento: 'Casamento de ideias',
  // business
  oceano: 'Mercado faminto', dor: 'Dor que paga', fontes: 'Onde nascem ideias', teste: 'Testar antes de construir',
  valor: 'Equação do valor', oferta: 'Montar a oferta', destaque: 'Destacar-se', preco: 'Preço e garantia',
  retorno: 'A segunda venda', caminhos: 'Quatro caminhos', isca: 'A isca honesta', frio: 'Abordagem fria',
  regra100: 'Regra dos 100', ligacao: 'Primeira ligação', perguntas: 'Perguntas que vendem', objecoes: 'Objeções',
  fechamento: 'Fechamento',
  // comedy
  surpresa: 'Caminho e surpresa', enxugar: 'Soco no fim', duplo: 'Duplo sentido', detalhe: 'Detalhe específico',
  comparacao: 'Comparação maluca', observacao: 'Humor de observação', persona: 'Persona', callback: 'Callback',
  tags: 'Tags', set: 'Primeiro set',
  // the artist's studio
  roubo: 'Roubo criativo', imitar: 'Imitar e emular', ler: 'A obra que falta', maos: 'Use as mãos',
  paralelo: 'Projetos de lado', mostrar: 'Mostrar o trabalho', lugar: 'Seu lugar, seu mundo', gentileza: 'Gentileza',
  chato: 'Rotina calma', subtracao: 'Subtração',
};

export const TRACKS = [
  { id: 'criatividade', name: 'Criatividade', short: 'Criar', about: 'Chuva de ideias, chapéus, piadas, histórias e negócios', ebooks: ['polvo-criativo'], zones: criatividade },
  { id: 'negocios', name: 'Negócios', short: 'Negócios', about: 'Achar uma oportunidade, montar a oferta, prospectar e fechar', ebooks: ['oceano-faminto', 'oferta', 'alo'], zones: negocios },
  { id: 'piadas', name: 'Comédia', short: 'Piadas', about: 'Como uma piada funciona e como montar o seu primeiro set', ebooks: ['piada'], zones: piadas },
  { id: 'artista', name: 'Roube como um artista', short: 'Ateliê', about: 'Para quem já leu o livro: um princípio por fase, com prática', ebooks: ['roube'], zones: artista },
];

/** The first trail keeps its old name: achievements and older code ask for it. */
export const CURRICULUM = TRACKS[0].zones;

export const allZones = () => TRACKS.flatMap((t) => t.zones);
export const allLessons = () => allZones().flatMap((z) => z.lessons);
export const lessonById = (id) => allLessons().find((l) => l.id === id);
export const zoneOfLesson = (id) => allZones().find((z) => z.lessons.some((l) => l.id === id));
export const trackById = (id) => TRACKS.find((t) => t.id === id) ?? TRACKS[0];
export const trackOfLesson = (id) => TRACKS.find((t) => t.zones.some((z) => z.lessons.some((l) => l.id === id)));
export const firstLesson = (trackId) => trackById(trackId).zones[0].lessons[0];
export const buildStep = (step, rng) => (typeof step === 'function' ? step(rng) : step);

/** A newcomer starts on the trail closest to what they want to create. */
const TRACK_FOR_INTEREST = { piadas: 'piadas', negocios: 'negocios', artista: 'artista' };
export const trackForInterest = (interest) => TRACK_FOR_INTEREST[interest] ?? 'criatividade';

// ---- how long a step takes, so the intro can say how long a lesson is ----

const MINUTES = {
  learn: 0.7, quiz: 0.3, sort: 0.8, match: 0.6, order: 0.6, fill: 0.4, list: 2, flip: 2.5, fields: 1.5, hats: 0.8,
  rate: 1.5, rewrite: 1.5, blackout: 1.5, sketch: 2, talk: 3, choose: 0.6, mission: 0.4,
};

export const stepMinutes = (step) => (step.kind === 'hats' && step.hats ? MINUTES.hats * step.hats.length : MINUTES[step.kind] ?? 1);

// ---- what is open ----

/** A zone is open when it begins its trail, was jumped into, or the zone before it is finished. */
export function isZoneOpen(state, zoneId) {
  const track = TRACKS.find((t) => t.zones.some((z) => z.id === zoneId));
  if (!track) return false;
  const at = track.zones.findIndex((z) => z.id === zoneId);
  if (at === 0 || state.jumps?.includes(zoneId)) return true;
  return track.zones[at - 1].lessons.every((l) => state.lessons[l.id]);
}

export function isUnlocked(state, id) {
  const zone = zoneOfLesson(id);
  if (!zone) return false;
  if (state.lessons[id]) return true;
  const position = zone.lessons.findIndex((l) => l.id === id);
  return position === 0 ? isZoneOpen(state, zone.id) : Boolean(state.lessons[zone.lessons[position - 1].id]);
}

export const nextLesson = (state, trackId = 'criatividade') =>
  trackById(trackId).zones.flatMap((z) => z.lessons).find((l) => !state.lessons[l.id] && isUnlocked(state, l.id)) ?? null;

export function trackStats(state, track) {
  const lessons = track.zones.flatMap((z) => z.lessons);
  return { done: lessons.filter((l) => state.lessons[l.id]).length, total: lessons.length };
}

// ---- daily dive and endless abyss ----

const POOLS = {
  historias: [['ese', 'historia', g.whatIf], ['desejo', 'historia', g.desire], ['seis', 'historia', g.sixWords], ['cliche', 'historia', g.cliche]],
  piadas: [
    ['exagero', 'piada', g.exaggeration], ['expectativa', 'piada', g.setup], ['olhar', 'piada', g.voice], ['premissa', 'piada', g.premise],
    ['tres', 'piada', g.three], ['surpresa', 'piada', g.unexpected], ['duplo', 'piada', g.puns], ['detalhe', 'piada', g.specific],
    ['comparacao', 'piada', g.compare], ['tags', 'piada', g.tags], ['observacao', 'piada', g.habits],
  ],
  negocios: [['chatice', 'negocio', g.annoyances], ['xy', 'negocio', g.xForY], ['scamper', 'negocio', g.scamper], ['cem', 'negocio', g.hundred], ['contra', 'negocio', g.worst]],
  artista: [['roubo', 'livre', g.retell], ['paralelo', 'livre', g.hobbyMix], ['inversao', 'livre', g.rules], ['conexao', 'livre', g.forced()], ['aleatorio', 'livre', g.randomEntry]],
  geral: [['lista', 'livre', g.lightning()], ['usos', 'livre', g.uses({ min: 4, goal: 9 })], ['conexao', 'livre', g.forced()], ['po', 'livre', g.provocation], ['aleatorio', 'livre', g.randomEntry]],
};

function pickFromInterest(rng, interest) {
  const all = Object.values(POOLS).flat();
  if (!POOLS[interest]) return pick(rng, all);
  return pick(rng, rng() < 0.7 ? POOLS[interest] : POOLS.geral);
}

const warmUp = g.lightning({ min: 3, goal: 6, timer: 60, type: 'livre' });

/** A warm-up, the day's challenge and a pick of the best: about eight minutes. */
export function dailyDive(dateKey, interest = 'tudo') {
  const rng = seeded(`daily:${dateKey}:${interest}`);
  const [technique, type, generator] = pickFromInterest(rng, interest);
  const main = generator(rng);
  return {
    id: 'daily',
    title: 'Desafio do dia',
    technique,
    type,
    headline: main.title,
    bonusXp: 50,
    tip: 'O mesmo desafio o dia inteiro. Aquecimento, desafio e escolha das melhores. Vale um bônus de 50 XP.',
    steps: [warmUp(rng), main, choose()],
  };
}

/** Two different challenges, each with a surprise rule when it can have one, and a pick of the best. */
export function abyssDive(rng, interest = 'tudo') {
  const [technique, type, generator] = pickFromInterest(rng, interest);
  const surprise = (step) => (step.kind === 'list' && !step.rule ? { ...step, chaos: true } : step);
  let other = pick(rng, POOLS.geral);
  for (let tries = 0; other[0] === technique && tries < 8; tries += 1) other = pick(rng, POOLS.geral);
  return {
    id: 'abyss',
    title: 'Abismo sem fim',
    technique,
    type,
    tip: 'Cada descida é diferente. A correnteza pode mudar as regras.',
    steps: [surprise(generator(rng)), surprise(other[2](rng)), choose()],
  };
}
