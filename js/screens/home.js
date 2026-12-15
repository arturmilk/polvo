// The dive trail: six sea zones going down, then the endless abyss.
import { h, fill, fromMarkup } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { starRow } from '../ui/components.js';
import { openSheet, confirmSheet } from '../ui/overlay.js';
import { CURRICULUM, isUnlocked, isZoneOpen, nextLesson, dailyDive, TECHNIQUE_NAMES } from '../data/curriculum.js';
import { weekVsLast } from '../core/metrics.js';
import { liveStreak } from '../core/streak.js';
import { dayKey } from '../core/dates.js';
import { bottleIdeas } from './bottles.js';

const STEP = 112;
const WIDTH = 320;
const SWAY = [0, 64, 88, 34, -34];

function greeting(ctx, state, today) {
  const todayXp = state.days[today]?.xp ?? 0;
  const streak = liveStreak(state.streak, today);
  const { current, previous } = weekVsLast(state.sessions, today);
  if (!state.sessions.length) return { text: 'Comece pela superfície. As primeiras ideias são fáceis, as boas vêm depois.' };
  if (streak.atRisk && streak.count > 0 && !streak.buoy)
    return { mood: 'sad', text: `Sua ofensiva de ${streak.count} ${streak.count === 1 ? 'dia' : 'dias'} apaga à meia-noite. Um mergulho salva.` };
  if (bottleIdeas(state, today).length)
    return { mood: 'wow', text: 'Chegou uma garrafa na praia: uma ideia sua quer voltar.', to: '#/garrafas' };
  if (todayXp >= state.profile.goal) return { mood: 'wow', text: 'Meta de hoje batida. O abismo continua aberto.' };
  if (previous.xp > current.xp)
    return { mood: 'think', text: `Seu eu da semana passada fez ${previous.xp} XP. Faltam ${previous.xp - current.xp + 1} para passar.` };
  if (previous.xp > 0 && current.xp > previous.xp) return { text: 'Você está na frente do seu eu da semana passada.' };
  return { text: `Faltam ${state.profile.goal - todayXp} XP para a meta de hoje.` };
}

export function homeScreen(ctx) {
  const state = ctx.store.get();
  const today = dayKey();
  const current = nextLesson(state);
  const line = greeting(ctx, state, today);
  const daily = dailyDive(today, state.profile.interest);
  const dailyDone = state.daily.done && state.daily.day === today;
  const name = state.profile.name;

  const hello = h(
    line.to ? 'button' : 'div',
    { class: 'hello', type: line.to ? 'button' : null, onclick: line.to ? () => ctx.router.go(line.to) : null },
    mascot({ mood: line.mood ?? 'happy', size: 92, hat: state.shop.wearing }),
    h('div', { class: 'speech' }, name && h('strong', null, `Oi, ${name}!`), h('p', null, line.text)),
  );

  const challenge = h(
    'button',
    { type: 'button', class: `daily ${dailyDone ? 'done' : ''}`, onclick: () => ctx.router.go('#/desafio') },
    h('span', { class: 'daily-icon' }, icon(dailyDone ? 'check' : 'bottle', 28)),
    h('span', { class: 'daily-text' }, h('strong', null, dailyDone ? 'Desafio de hoje feito' : 'Desafio do dia, +50 XP'), h('span', null, daily.steps[0].title)),
  );

  const install = ctx.installPrompt && !localStorage.getItem('polvo:hide-install') && h(
    'div',
    { class: 'install' },
    h('p', null, h('strong', null, 'Instale o Polvo no celular'), ' e abra direto da tela inicial, mesmo sem internet.'),
    h('div', { class: 'row' },
      h('button', { type: 'button', class: 'btn small', onclick: () => ctx.install() }, 'Instalar'),
      h('button', { type: 'button', class: 'btn small ghost', onclick: (e) => { localStorage.setItem('polvo:hide-install', '1'); e.currentTarget.closest('.install').remove(); } }, 'Agora não')),
  );

  let currentNode = null;

  function station(zone, lesson, i) {
    const record = state.lessons[lesson.id];
    const unlocked = isUnlocked(state, lesson.id);
    const isCurrent = current?.id === lesson.id;
    const boss = i === zone.lessons.length - 1;
    const status = record ? 'done' : isCurrent ? 'current' : unlocked ? 'open' : 'locked';
    const glyph = record ? 'check' : !unlocked ? 'lock' : boss ? 'crown' : 'dive';
    const x = WIDTH / 2 + SWAY[i] * zone.direction;

    const node = h(
      'li',
      { class: `node ${status}`, style: { left: `${x}px`, top: `${i * STEP}px` } },
      // the flag goes on the side with more room
      isCurrent && h('span', { class: `start-flag ${x > WIDTH / 2 ? 'left' : 'right'}`, 'aria-hidden': 'true' }, 'Começar'),
      h('button', {
        type: 'button', class: `station ${boss ? 'boss' : ''}`,
        'aria-label': `${lesson.title}. ${record ? `Feita, ${record.stars} estrelas` : unlocked ? 'Disponível' : 'Trancada'}`,
        onclick: () => openLesson(lesson, record, unlocked),
      }, icon(glyph, 30)),
      h('span', { class: 'node-name' }, lesson.title),
      record && starRow(record.stars, { size: 12 }),
    );
    if (isCurrent) currentNode = node;
    return node;
  }

  function openLesson(lesson, record, unlocked) {
    const sheet = openSheet(
      h(
        'div',
        { class: 'stack' },
        h('h2', null, lesson.title),
        h('p', { class: 'muted' }, `Técnica: ${TECHNIQUE_NAMES[lesson.technique].toLowerCase()}`),
        h('p', null, unlocked ? lesson.tip : 'Conclua a lição anterior para abrir esta.'),
        record && h('p', { class: 'row center' }, starRow(record.stars), h('span', { class: 'muted' }, `melhor mergulho: ${record.meters} m`)),
        unlocked
          ? h('button', {
              type: 'button',
              class: 'btn',
              onclick: () => sheet.close(() => {
                ctx.introSeen = lesson.id; // this sheet already said what the intro screen says
                ctx.router.go(`#/licao/${lesson.id}`);
              }),
            }, record ? 'Mergulhar de novo' : 'Mergulhar')
          : h('button', { type: 'button', class: 'btn secondary', onclick: () => sheet.close() }, 'Entendi'),
      ),
      { label: lesson.title },
    );
  }

  function trail(zone) {
    const points = zone.lessons.map((_, i) => [WIDTH / 2 + SWAY[i] * zone.direction, i * STEP + 36]);
    const d = points.map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = points[i - 1];
      return `C${px} ${py + STEP / 2} ${x} ${y - STEP / 2} ${x} ${y}`;
    }).join(' ');
    const line = fromMarkup(`<svg class="rope" viewBox="0 0 ${WIDTH} ${STEP * 5}" width="${WIDTH}" height="${STEP * 5}" aria-hidden="true"><path d="${d}"/></svg>`);
    return h('ol', { class: 'trail' }, line, zone.lessons.map((l, i) => station(zone, l, i)));
  }

  const zones = CURRICULUM.map((z, at) => {
    const zone = { ...z, direction: at % 2 ? -1 : 1 };
    const open = isZoneOpen(state, at);
    const done = zone.lessons.filter((l) => state.lessons[l.id]).length;
    return h(
      'section',
      { class: `zone zone-${zone.id}`, 'aria-label': zone.name },
      h('header', { class: 'zone-head' },
        h('h2', null, zone.theme),
        h('p', null, `${zone.name}, ${zone.depth}. ${done} de ${zone.lessons.length} lições.`)),
      trail(zone),
      !open && h('button', {
        type: 'button', class: 'btn secondary jump',
        onclick: () => confirmSheet({
          title: `Pular para ${zone.theme.toLowerCase()}?`,
          text: 'A primeira lição desta zona abre agora. As anteriores continuam esperando você.',
          yes: 'Pular para cá',
          onYes: () => {
            const s = ctx.store.get();
            ctx.store.set({ ...s, jumps: [...s.jumps, zone.id] });
            ctx.router.refresh();
          },
        }),
      }, icon('unlock', 20), 'Pular direto para cá'),
    );
  });

  const abyss = h(
    'section',
    { class: 'zone zone-infinito' },
    h('button', { type: 'button', class: 'btn pearl', onclick: () => ctx.router.go('#/abismo') }, 'Abismo sem fim'),
    h('p', null, 'Um desafio sorteado a cada descida.'),
  );

  const el = h('div', { class: 'home' }, h('h1', { class: 'sr-only' }, 'Mergulho'), h('div', { class: 'home-top' }, hello, install, challenge), zones, abyss);

  return {
    el,
    mounted() {
      // open on the lesson in progress once it is below the first screen
      if (currentNode && current.id > '1-2') currentNode.scrollIntoView({ block: 'center' });
    },
  };
}
