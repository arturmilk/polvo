import { CURRICULUM } from './curriculum.js';

const zonesDone = (s) => CURRICULUM.filter((z) => z.lessons.every((l) => s.lessons[l.id])).length;
const favorites = (s, type) => s.ideas.filter((i) => i.fav && i.type === type).length;
const totalIdeas = (s) => Object.values(s.days).reduce((n, d) => n + d.ideas, 0);

export const ACHIEVEMENTS = [
  { id: 'primeiro', name: 'Molhou os tentáculos', about: 'Concluiu o primeiro mergulho', test: (s) => s.sessions.length >= 1 },
  { id: 'abissal', name: 'Abissal', about: '11 ideias num só mergulho', test: (s) => s.records.ideas >= 11 },
  { id: 'fossa', name: 'Fossa das Marianas', about: '20 ideias num só mergulho', test: (s) => s.records.ideas >= 20 },
  { id: 'cardume', name: 'Cardume', about: '100 ideias geradas', test: (s) => totalIdeas(s) >= 100 },
  { id: 'mare', name: 'Maré cheia', about: '500 ideias geradas', test: (s) => totalIdeas(s) >= 500 },
  { id: 'ofensiva3', name: 'Três marés', about: '3 dias seguidos', test: (s) => s.streak.best >= 3 },
  { id: 'ofensiva7', name: 'Semana submersa', about: '7 dias seguidos', test: (s) => s.streak.best >= 7 },
  { id: 'ofensiva30', name: 'Morador do fundo', about: '30 dias seguidos', test: (s) => s.streak.best >= 30 },
  { id: 'humorista', name: 'Humorista de bolso', about: '10 piadas guardadas', test: (s) => favorites(s, 'piada') >= 10 },
  { id: 'causos', name: 'Contador de causos', about: '10 histórias guardadas', test: (s) => favorites(s, 'historia') >= 10 },
  { id: 'tubarao', name: 'Faro de tubarão', about: '10 negócios guardados', test: (s) => favorites(s, 'negocio') >= 10 },
  { id: 'chapeleiro', name: 'Chapeleiro', about: 'Pensou uma ideia com os seis chapéus', test: (s) => s.counters.hatsFull >= 1 },
  { id: 'correnteza', name: 'Contra a corrente', about: 'Seguiu uma regra surpresa', test: (s) => s.counters.chaos >= 1 },
  { id: 'naufrago', name: 'Náufrago', about: 'Abriu 5 garrafas', test: (s) => s.counters.bottles >= 5 },
  { id: 'cupido', name: 'Cupido', about: 'Casou 5 pares de ideias', test: (s) => s.counters.marriages >= 5 },
  { id: 'antena', name: 'Antena ligada', about: '20 ideias capturadas na hora', test: (s) => s.counters.captures >= 20 },
  { id: 'madrugador', name: 'Peixe madrugador', about: 'Mergulhou antes das 7h', test: (s, c) => c.hour >= 4 && c.hour < 7 },
  { id: 'lanterna', name: 'Peixe-lanterna', about: 'Mergulhou depois da meia-noite', test: (s, c) => c.hour >= 0 && c.hour < 4 },
  { id: 'explorador', name: 'Explorador', about: 'Completou uma zona inteira', test: (s) => zonesDone(s) >= 1 },
  { id: 'kraken', name: 'Kraken', about: 'Completou as seis zonas', test: (s) => zonesDone(s) >= CURRICULUM.length },
];
