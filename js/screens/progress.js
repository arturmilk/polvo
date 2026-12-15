// Tracking evolution: level, this week against last week, 14 days of XP, calendar and badges.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { screenHeader, bar } from '../ui/components.js';
import { levelFor } from '../core/levels.js';
import { weekVsLast } from '../core/metrics.js';
import { liveStreak } from '../core/streak.js';
import { dayKey, addDays } from '../core/dates.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { TECHNIQUE_NAMES } from '../data/curriculum.js';

const CHART_DAYS = 14;
const CALENDAR_WEEKS = 15;
const MASTERY = [[100, 'ouro'], [40, 'prata'], [10, 'bronze']];

const shortDate = (key) => new Date(`${key}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
const one = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

const METRICS = [
  { key: 'fluency', name: 'Fluência', about: 'ideias por mergulho', show: one },
  { key: 'persistence', name: 'Persistência', about: 'profundidade média', show: (v) => `${Math.round(v)} m` },
  { key: 'flexibility', name: 'Flexibilidade', about: 'técnicas diferentes', show: one },
  { key: 'elaboration', name: 'Elaboração', about: 'palavras por ideia', show: one },
  { key: 'originality', name: 'Originalidade', about: 'fora do óbvio', show: (v) => `${Math.round(v * 100)}%` },
];

function versus(current, previous) {
  // With nothing to compare against, bars would all be full and say nothing: show the numbers.
  const compare = previous.sessions > 0;
  return h(
    'div',
    { class: `versus ${compare ? '' : 'solo'}` },
    compare
      ? h('p', { class: 'legend' }, h('span', { class: 'key now' }), 'Últimos 7 dias', h('span', { class: 'key before' }), '7 dias antes')
      : h('p', { class: 'legend' }, 'Seus últimos 7 dias. Semana que vem aparece a comparação com estes.'),
    METRICS.map((m) => {
      const now = current[m.key];
      const before = compare ? previous[m.key] : null;
      const top = Math.max(now ?? 0, before ?? 0) || 1;
      const line = (value, cls) =>
        h('div', { class: `vs-line ${cls}` },
          compare && h('span', { class: 'vs-track' }, h('i', { style: { transform: `scaleX(${(value ?? 0) / top})` } })),
          h('b', null, value === null ? 'sem dados' : m.show(value)));
      return h('div', { class: 'vs-row' }, h('div', { class: 'vs-name' }, h('strong', null, m.name), h('span', null, m.about)), line(now, 'now'), compare && line(before, 'before'));
    }),
  );
}

function xpChart(state, today) {
  const days = Array.from({ length: CHART_DAYS }, (_, i) => addDays(today, i - CHART_DAYS + 1));
  const values = days.map((d) => state.days[d]?.xp ?? 0);
  const goal = state.profile.goal;
  const top = Math.max(goal * 1.25, ...values);
  const caption = h('p', { class: 'chart-caption', 'aria-live': 'polite' });
  const columns = days.map((day, i) =>
    h('button', {
      type: 'button', class: 'column', 'aria-label': `${shortDate(day)}: ${values[i]} XP`, 'aria-pressed': 'false',
      onclick: () => select(i),
    }, h('i', { style: { height: `${(values[i] / top) * 100}%` } })),
  );
  function select(at) {
    columns.forEach((c, i) => c.setAttribute('aria-pressed', String(i === at)));
    caption.textContent = `${at === CHART_DAYS - 1 ? 'Hoje' : shortDate(days[at])}: ${values[at]} XP`;
  }
  select(CHART_DAYS - 1);

  return h(
    'div',
    { class: 'chart' },
    caption,
    h('div', { class: 'plot' },
      h('div', { class: 'goal-line', style: { bottom: `${(goal / top) * 100}%` } }, h('span', null, `meta ${goal}`)),
      columns),
    h('div', { class: 'axis' }, h('span', null, shortDate(days[0])), h('span', null, shortDate(days[CHART_DAYS - 1]))),
  );
}

function calendar(state, today) {
  const goal = state.profile.goal;
  const weekday = new Date(`${today}T12:00:00`).getDay();
  const total = (CALENDAR_WEEKS - 1) * 7 + weekday + 1;
  const caption = h('p', { class: 'chart-caption', 'aria-live': 'polite' }, 'Toque num dia para ver.');
  const cells = Array.from({ length: total }, (_, i) => {
    const key = addDays(today, i - total + 1);
    const day = state.days[key];
    const xp = day?.xp ?? 0;
    const level = xp === 0 ? 0 : xp < goal / 2 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4;
    const text = day?.frozen ? `${shortDate(key)}: boia` : `${shortDate(key)}: ${xp} XP, ${day?.ideas ?? 0} ideias`;
    return h('button', { type: 'button', class: `cell l${level} ${day?.frozen ? 'frozen' : ''}`, 'aria-label': text, onclick: () => (caption.textContent = text) });
  });
  return h('div', { class: 'chart' }, h('div', { class: 'calendar' }, cells), caption,
    h('p', { class: 'legend' }, 'Menos', [0, 1, 2, 3, 4].map((l) => h('span', { class: `key cell l${l}` })), 'Mais'));
}

export function progressScreen(ctx) {
  const state = ctx.store.get();
  const today = dayKey();
  const level = levelFor(state.xp);
  const streak = liveStreak(state.streak, today);
  const { current, previous } = weekVsLast(state.sessions, today);
  const totalIdeas = Object.values(state.days).reduce((n, d) => n + d.ideas, 0);

  const stat = (value, label) => h('div', { class: 'stat' }, h('strong', null, value), h('span', null, label));

  const techniques = Object.entries(state.techniques)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([id, n]) => {
      const tier = MASTERY.find(([at]) => n >= at);
      const nextAt = [10, 40, 100].find((at) => n < at);
      return h('li', { class: 'technique' },
        h('span', { class: `medal ${tier?.[1] ?? 'none'}`, title: tier?.[1] ?? 'sem medalha' }),
        h('span', { class: 'technique-name' }, TECHNIQUE_NAMES[id] ?? id),
        h('span', { class: 'muted small' }, nextAt ? `${n} de ${nextAt}` : `${n} ideias`),
        bar(nextAt ? n / nextAt : 1, TECHNIQUE_NAMES[id] ?? id));
    });

  const el = h(
    'div',
    { class: 'page progress' },
    screenHeader('Evolução', {
      right: h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Ajustes', onclick: () => ctx.router.go('#/ajustes') }, icon('gear')),
    }),
    h('section', { class: 'level' },
      mascot({ hat: state.shop.wearing, size: 110 }),
      h('div', null,
        h('h2', null, level.name),
        h('p', { class: 'muted' }, `Nível ${level.number}, ${state.xp} XP`),
        bar(level.progress, 'Progresso para o próximo nível'),
        h('p', { class: 'muted small' }, `Faltam ${level.toNext} XP para subir.`))),
    h('div', { class: 'stats' },
      stat(streak.count, 'dias seguidos'),
      stat(state.streak.best, 'recorde'),
      stat(totalIdeas, 'ideias'),
      stat(`${state.records.depth} m`, 'mais fundo')),
    h('section', null, h('h2', null, 'Você contra você'), current.sessions || previous.sessions
      ? versus(current, previous)
      : h('p', { class: 'muted' }, 'Depois do primeiro mergulho, suas cinco medidas de criatividade aparecem aqui.')),
    h('section', null, h('h2', null, 'XP dos últimos 14 dias'), xpChart(state, today)),
    h('section', null, h('h2', null, 'Calendário de mergulhos'), calendar(state, today)),
    techniques.length > 0 && h('section', null, h('h2', null, 'Técnicas'), h('p', { class: 'muted small' }, 'Bronze com 10 ideias, prata com 40, ouro com 100.'), h('ul', { class: 'techniques' }, techniques)),
    h('section', null,
      h('h2', null, `Conquistas, ${Object.keys(state.achievements).length} de ${ACHIEVEMENTS.length}`),
      h('ul', { class: 'badges' }, ACHIEVEMENTS.map((a) => {
        const got = state.achievements[a.id];
        return h('li', { class: got ? 'badge got' : 'badge' }, icon(got ? 'star' : 'lock', 22), h('strong', null, a.name), h('span', null, a.about));
      }))),
  );
  return { el };
}
