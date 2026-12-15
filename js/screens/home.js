// The home: the trail of the chosen track, what is waiting (a paused lesson, missions) and its books.
import { h, fill, fromMarkup } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { starRow, bar } from '../ui/components.js';
import { openSheet, confirmSheet, toast } from '../ui/overlay.js';
import { TRACKS, trackById, lessonById, isUnlocked, isZoneOpen, nextLesson, trackStats, dailyDive, buildStep, stepMinutes, TECHNIQUE_NAMES } from '../data/curriculum.js';
import { ebookById } from '../data/ebooks.js';
import { weekVsLast } from '../core/metrics.js';
import { liveStreak } from '../core/streak.js';
import { dayKey } from '../core/dates.js';
import { seeded } from '../core/rng.js';
import { completeMission, dropMission, MISSION_XP } from '../core/game.js';
import { bottleIdeas } from './bottles.js';
import { readResume } from './dive.js';
import { announce } from './results.js';
import { bookCover } from './library.js';

const STEP = 124; // room for a two-line name under a station, so a node never touches the next one
const WIDTH = 320;
const SWAY = [0, 64, 88, 34, -34];
const ABYSS_OF = { negocios: ' de negócios', piadas: ' de piadas', artista: ' do ateliê' };

function greeting(ctx, state, today) {
  const todayXp = state.days[today]?.xp ?? 0;
  const streak = liveStreak(state.streak, today);
  const { current, previous } = weekVsLast(state.sessions, today);
  if (!state.sessions.length) return { text: 'Comece pela primeira fase. As primeiras ideias são fáceis, as boas vêm depois.' };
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

const lessonMinutes = (lesson) => Math.max(1, Math.round(lesson.steps.reduce((total, s) => total + stepMinutes(buildStep(s, seeded(lesson.id))), 0)));

export function homeScreen(ctx) {
  const state = ctx.store.get();
  const today = dayKey();
  const line = greeting(ctx, state, today);
  const daily = dailyDive(today, state.profile.interest);
  const dailyDone = state.daily.done && state.daily.day === today;
  const name = state.profile.name;
  let track = trackById(state.profile.track);
  let currentNode = null;
  let currentAt = 0;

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
    h('span', { class: 'daily-text' }, h('strong', null, dailyDone ? 'Desafio de hoje feito' : 'Desafio do dia, +50 XP'), h('span', null, daily.headline ?? daily.steps[0].title)),
  );

  const install = ctx.installPrompt && !localStorage.getItem('polvo:hide-install') && h(
    'div',
    { class: 'install' },
    h('p', null, h('strong', null, 'Instale o Polvo no celular'), ' e abra direto da tela inicial, mesmo sem internet.'),
    h('div', { class: 'row' },
      h('button', { type: 'button', class: 'btn small', onclick: () => ctx.install() }, 'Instalar'),
      h('button', { type: 'button', class: 'btn small ghost', onclick: (e) => { localStorage.setItem('polvo:hide-install', '1'); e.currentTarget.closest('.install').remove(); } }, 'Agora não')),
  );

  // ---- a lesson left in the middle ----

  const saved = readResume();
  const resume = saved && lessonById(saved.lessonId) && h(
    'button',
    { type: 'button', class: 'resume', onclick: () => { ctx.resumeNow = saved.lessonId; ctx.router.go(`#/licao/${saved.lessonId}`); } },
    h('span', { class: 'resume-icon' }, icon('dive', 26)),
    h('span', { class: 'daily-text' }, h('strong', null, 'Continuar de onde parou'), h('span', null, `${saved.title}, passo ${saved.index + 1} de ${saved.stepCount}`)),
  );

  // ---- real-life missions taken in lessons ----

  const missionsBox = h('div', { class: 'missions-box' });

  function paintMissions() {
    const missions = ctx.store.get().missions;
    fill(
      missionsBox,
      missions.length > 0 && h('section', { class: 'missions', 'aria-label': 'Missões da vida real' },
        h('h2', null, 'Missões da vida real'),
        h('p', { class: 'muted small' }, `Cada uma paga ${MISSION_XP} XP quando você cumpre fora do app.`),
        h('ul', null, missions.map((m) =>
          h('li', { class: 'mission' },
            h('div', null, h('p', null, m.text), m.source && h('small', { class: 'muted' }, `Da fase: ${lessonById(m.source)?.title ?? m.source}`)),
            h('div', { class: 'mission-actions' },
              h('button', { type: 'button', class: 'btn small', onclick: () => done(m) }, 'Feita!'),
              h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Descartar missão', onclick: () => drop(m) }, icon('close', 20))))))),
    );
  }

  function done(mission) {
    const result = completeMission(ctx.store.get(), mission.id);
    ctx.store.set(result.state);
    toast(`+${result.xp} XP por cumprir a missão${result.goalReached ? '. Meta de hoje batida!' : ''}`);
    if (result.achievements.length) setTimeout(() => announce(result.achievements), 2800);
    paintMissions();
  }

  function drop(mission) {
    ctx.store.set(dropMission(ctx.store.get(), mission.id));
    paintMissions();
  }

  // ---- the trail ----

  function station(zone, lesson, i, current) {
    const s = ctx.store.get();
    const record = s.lessons[lesson.id];
    const unlocked = isUnlocked(s, lesson.id);
    const isCurrent = current?.id === lesson.id;
    const boss = i === zone.lessons.length - 1;
    const status = record ? 'done' : isCurrent ? 'current' : unlocked ? 'open' : 'locked';
    const glyph = record ? 'check' : !unlocked ? 'lock' : boss ? 'crown' : 'dive';
    const x = WIDTH / 2 + SWAY[i] * zone.direction;

    const node = h(
      'li',
      { class: `node ${status}${boss ? ' boss' : ''}`, style: { left: `${x}px`, top: `${i * STEP}px` } },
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
        h('p', { class: 'muted' }, `${TECHNIQUE_NAMES[lesson.technique]}, ${lesson.steps.length} passos, uns ${lessonMinutes(lesson)} minutos`),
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

  function trail(zone, current) {
    const n = zone.lessons.length;
    const points = zone.lessons.map((_, i) => [WIDTH / 2 + SWAY[i] * zone.direction, i * STEP + 36]);
    const d = points.map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = points[i - 1];
      return `C${px} ${py + STEP / 2} ${x} ${y - STEP / 2} ${x} ${y}`;
    }).join(' ');
    const rope = fromMarkup(`<svg class="rope" viewBox="0 0 ${WIDTH} ${STEP * n}" width="${WIDTH}" height="${STEP * n}" aria-hidden="true"><path d="${d}"/></svg>`);
    return h('ol', { class: 'trail', style: { height: `${STEP * n}px` } }, rope, zone.lessons.map((l, i) => station(zone, l, i, current)));
  }

  function zoneView(z, at, current) {
    const s = ctx.store.get();
    const zone = { ...z, direction: at % 2 ? -1 : 1 };
    const open = isZoneOpen(s, zone.id);
    const finished = zone.lessons.filter((l) => s.lessons[l.id]).length;
    return h(
      'section',
      { class: `zone zone-${zone.id}`, 'aria-label': zone.name },
      h('header', { class: 'zone-head' },
        h('h2', null, zone.theme),
        h('p', null, `${zone.name}, ${zone.depth}. ${finished} de ${zone.lessons.length} lições.`)),
      trail(zone, current),
      !open && h('button', {
        type: 'button', class: 'btn secondary jump',
        onclick: () => confirmSheet({
          title: `Pular para ${zone.theme.toLowerCase()}?`,
          text: 'A primeira lição desta zona abre agora. As anteriores continuam esperando você.',
          yes: 'Pular para cá',
          onYes: () => {
            const latest = ctx.store.get();
            ctx.store.set({ ...latest, jumps: [...latest.jumps, zone.id] });
            paintTrack();
          },
        }),
      }, icon('unlock', 20), 'Pular direto para cá'),
    );
  }

  // ---- track chips, books and zones: repainted in place, so switching keeps the scroll ----

  const chips = h('div', { class: 'tracks', role: 'group', 'aria-label': 'Trilhas' });
  const view = h('div', { class: 'track-view' });

  function paintChips() {
    const s = ctx.store.get();
    fill(chips, TRACKS.map((t) => {
      const stats = trackStats(s, t);
      return h('button', { type: 'button', class: 'track-chip', 'aria-pressed': String(t.id === track.id), onclick: () => choose(t.id) },
        h('strong', null, t.short), h('span', null, `${stats.done} de ${stats.total}`));
    }));
  }

  function choose(id) {
    if (id === track.id) return;
    const s = ctx.store.get();
    ctx.store.set({ ...s, profile: { ...s.profile, track: id } });
    track = trackById(id);
    paintTrack();
    chips.scrollIntoView({ block: 'start' });
  }

  function paintTrack() {
    const s = ctx.store.get();
    const stats = trackStats(s, track);
    const current = nextLesson(s, track.id);
    currentNode = null;
    paintChips();

    const books = track.ebooks.map(ebookById).filter(Boolean);
    fill(
      view,
      h('header', { class: 'track-head' },
        h('h2', null, track.name),
        h('p', null, track.about),
        bar(stats.done / stats.total, `Progresso em ${track.name}`),
        h('p', { class: 'track-count' }, `${stats.done} de ${stats.total} fases feitas`)),
      books.length > 0 && h('section', { class: 'reads', 'aria-label': 'Para ler' },
        h('div', { class: 'reads-head' }, h('h3', null, 'Para ler'),
          h('button', { type: 'button', class: 'btn small ghost', onclick: () => ctx.router.go('#/biblioteca') }, 'Biblioteca')),
        h('div', { class: 'reads-row' }, books.map((b) =>
          h('button', { type: 'button', class: 'read', onclick: () => ctx.router.go(`#/ebook/${b.id}`) },
            bookCover(b, 'w'), h('strong', null, b.title), h('small', null, `${b.minutes} min`))))),
      track.zones.map((z, at) => zoneView(z, at, current)),
      h('section', { class: 'zone zone-infinito' },
        h('button', { type: 'button', class: 'btn pearl', onclick: () => ctx.router.go(`#/abismo/${track.id}`) }, 'Abismo sem fim'),
        h('p', null, `Um desafio${ABYSS_OF[track.id] ?? ''} sorteado a cada descida.`)),
    );
    currentAt = current ? track.zones.flatMap((z) => z.lessons).findIndex((l) => l.id === current.id) : 0;
  }

  paintMissions();
  paintTrack();

  const el = h(
    'div',
    { class: 'home' },
    h('h1', { class: 'sr-only' }, 'Mergulho'),
    h('div', { class: 'home-top' }, hello, install, resume, challenge, missionsBox),
    chips,
    view,
  );

  return {
    el,
    mounted() {
      // open on the lesson in progress once it is below the first screen
      if (currentNode && currentAt > 1) currentNode.scrollIntoView({ block: 'center' });
    },
  };
}
