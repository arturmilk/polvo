// Boot: state, routes, top bar, tab bar, install, shortcuts and offline support.
import { h, fill, fromMarkup } from './ui/dom.js';
import { icon } from './ui/icons.js';
import { createRouter } from './ui/router.js';
import { toast } from './ui/overlay.js';
import { configureFx, buzz } from './ui/fx.js';
import { createStore } from './core/store.js';
import { addDrafts } from './core/game.js';
import { goalStatus } from './core/scoring.js';
import { liveStreak } from './core/streak.js';
import { dayKey } from './core/dates.js';
import { lessonById, isUnlocked, dailyDive, abyssDive } from './data/curriculum.js';
import { homeScreen } from './screens/home.js';
import { diveScreen, DRAFT_KEY } from './screens/dive.js';
import { resultsScreen } from './screens/results.js';
import { workshopScreen } from './screens/workshop.js';
import { libraryScreen } from './screens/library.js';
import { readerScreen } from './screens/reader.js';
import { simulatorScreen } from './screens/simulator.js';
import { colliderScreen } from './screens/collider.js';
import { hatsRoomScreen } from './screens/hatsroom.js';
import { councilScreen } from './screens/council.js';
import { marryScreen } from './screens/marry.js';
import { bottlesScreen } from './screens/bottles.js';
import { vaultScreen } from './screens/vault.js';
import { progressScreen } from './screens/progress.js';
import { shopScreen } from './screens/shop.js';
import { settingsScreen } from './screens/settings.js';
import { onboardingScreen } from './screens/onboarding.js';
import { openCapture } from './screens/capture.js';

const topbar = document.getElementById('topbar');
const screen = document.getElementById('screen');
const tabbar = document.getElementById('tabbar');

const store = createStore(localStorage, () => toast('Não consegui salvar: o armazenamento do aparelho está cheio.'));
const ctx = { store, router: null, lastResult: null, pendingDive: null, installPrompt: null, install };

configureFx(store.get().settings);

// ---- routes ----

const redirect = (to) => {
  queueMicrotask(() => ctx.router.go(to, { replace: true }));
  return { el: h('div') };
};

const ROUTES = {
  '': { screen: homeScreen, tab: 'mergulho' },
  oficina: { screen: workshopScreen, tab: 'oficina' },
  biblioteca: { screen: libraryScreen, tab: 'oficina' },
  ebook: { screen: readerScreen },
  simulador: { screen: simulatorScreen, tab: 'oficina' },
  colisor: { screen: colliderScreen, tab: 'oficina' },
  sala: { screen: hatsRoomScreen, tab: 'oficina' },
  conselho: { screen: councilScreen, tab: 'oficina' },
  casamento: { screen: marryScreen, tab: 'oficina' },
  garrafas: { screen: bottlesScreen, tab: 'oficina' },
  ideias: { screen: vaultScreen, tab: 'ideias' },
  progresso: { screen: progressScreen, tab: 'progresso' },
  loja: { screen: shopScreen, tab: 'mergulho' },
  ajustes: { screen: settingsScreen, tab: 'progresso' },
  'boas-vindas': { screen: onboardingScreen },
  resultado: { screen: resultsScreen },
  licao: {
    screen: (c, id) => {
      const lesson = lessonById(id);
      // a book's "practice" button, or a lesson resumed after being opened that way, may skip the trail's order
      const allowed = c.openAnyway === id || c.resumeNow === id || isUnlocked(c.store.get(), id);
      c.openAnyway = null;
      if (!lesson || !allowed) return redirect('#/');
      const skipIntro = c.introSeen === id;
      c.introSeen = null;
      return diveScreen(c, { ...lesson, skipIntro }, { kind: 'lesson' });
    },
  },
  desafio: { screen: (c) => diveScreen(c, dailyDive(dayKey(), c.store.get().profile.interest), { kind: 'daily' }) },
  // `#/abismo/negocios` draws from that trail; plain `#/abismo` from what the player said they want to create
  abismo: {
    screen: (c, trail) => diveScreen(c, abyssDive(Math.random, ['negocios', 'piadas', 'artista'].includes(trail) ? trail : c.store.get().profile.interest), { kind: 'abyss' }),
  },
  mergulho: { screen: (c) => (c.pendingDive ? diveScreen(c, c.pendingDive, { kind: 'tool' }) : redirect('#/sala')) },
};

let cleanup = null;
let routeName = '';

function render(path) {
  cleanup?.();
  cleanup = null;
  const [, name = '', param = ''] = path.split('/');
  routeName = ROUTES[name] ? name : '';
  if (!store.get().profile.onboarded && routeName !== 'boas-vindas') {
    queueMicrotask(() => ctx.router.go('#/boas-vindas', { replace: true }));
    return;
  }
  const route = ROUTES[routeName];
  const view = route.screen(ctx, param);
  cleanup = view.cleanup ?? null;
  view.el.classList.toggle('enter', !route.tab);
  fill(screen, view.el);
  paintChrome();
  screen.scrollTop = 0;
  view.mounted?.();
}

// ---- top bar and tab bar ----

const ring = (value) => {
  const arc = `<circle class="value" cx="12" cy="12" r="9" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - Math.min(1, value) * 100}"/>`;
  return fromMarkup(`<svg class="ring" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <circle class="track" cx="12" cy="12" r="9"/>${value > 0 ? arc : ''}</svg>`);
};

const TABS = [
  ['mergulho', '#/', 'dive', 'Mergulho'],
  ['oficina', '#/oficina', 'tools', 'Oficina'],
  null,
  ['ideias', '#/ideias', 'bottle', 'Ideias'],
  ['progresso', '#/progresso', 'chart', 'Evolução'],
];

function openTab(to) {
  const here = location.hash || '#/';
  if (here === to) return screen.scrollTo({ top: 0, behavior: 'smooth' });
  // Tabs don't pile up in history: the Android back button returns to the trail.
  if (to === '#/' && history.state?.fromHome) return history.back();
  if (here === '#/') ctx.router.go(to, { state: { fromHome: true } });
  else ctx.router.go(to, { replace: true, state: history.state });
}

function paintChrome() {
  const route = ROUTES[routeName];
  topbar.hidden = routeName !== '';
  tabbar.hidden = !route.tab;

  if (!topbar.hidden) {
    const state = store.get();
    const today = dayKey();
    const streak = liveStreak(state.streak, today);
    const xp = state.days[today]?.xp ?? 0;
    const goal = goalStatus(xp, state.profile.goal);
    fill(
      topbar,
      h('button', { type: 'button', class: `pill streak ${streak.count && !streak.atRisk ? 'lit' : ''}`, 'aria-label': `Ofensiva de ${streak.count} dias`, onclick: () => openTab('#/progresso') }, icon('flame', 20), streak.count),
      h('button', { type: 'button', class: 'pill pearls', 'aria-label': `${state.pearls} pérolas. Abrir a loja`, onclick: () => ctx.router.go('#/loja') }, icon('pearl', 18), state.pearls),
      h('button', { type: 'button', class: `pill goal ${goal.done ? 'done' : ''}`, 'aria-label': goal.label, onclick: () => openTab('#/progresso') }, ring(xp / state.profile.goal), goal.text),
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Ajustes', onclick: () => ctx.router.go('#/ajustes') }, icon('gear')),
    );
  }

  if (!tabbar.hidden) {
    fill(
      tabbar,
      TABS.map((tab) => {
        if (!tab) {
          return h('button', { type: 'button', class: 'capture', 'aria-label': 'Capturar uma ideia', onclick: () => { buzz(10); openCapture(ctx, { onSaved: () => routeName === 'ideias' && ctx.router.refresh() }); } },
            h('span', { class: 'fab' }, icon('plus', 30)), h('span', { class: 'capture-label' }, 'Capturar'));
        }
        const [id, to, glyph, label] = tab;
        return h('button', { type: 'button', 'aria-current': route.tab === id ? 'page' : null, onclick: () => openTab(to) }, icon(glyph), label);
      }),
    );
  }
}

store.subscribe((state) => {
  configureFx(state.settings);
  paintChrome();
});

// ---- install ----

async function install() {
  const prompt = ctx.installPrompt;
  if (!prompt) return;
  prompt.prompt();
  await prompt.userChoice;
  ctx.installPrompt = null;
  ctx.router.refresh();
}

addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  ctx.installPrompt = event;
  if (routeName === '' || routeName === 'ajustes') ctx.router.refresh();
});

// ---- launch: shortcuts, text shared from other apps, interrupted dives ----

function recoverDraft() {
  const raw = localStorage.getItem(DRAFT_KEY);
  if (!raw) return;
  localStorage.removeItem(DRAFT_KEY);
  try {
    const { ideas } = JSON.parse(raw);
    store.set(addDrafts(store.get(), ideas));
    toast(`Recuperei ${ideas.length} ${ideas.length === 1 ? 'ideia' : 'ideias'} de um mergulho interrompido`, {
      action: 'Ver',
      onAction: () => {
        ctx.vaultFilter = 'todas';
        ctx.router.go('#/ideias');
      },
    });
  } catch {
    // an unreadable draft is not worth interrupting the launch
  }
}

function handleLaunch() {
  const params = new URLSearchParams(location.search);
  const shared = ['titulo', 'texto', 'link'].map((k) => params.get(k)).filter(Boolean).join('\n');
  const action = params.get('acao');
  if (!shared && !action) return;
  history.replaceState(history.state, '', location.pathname + location.hash);
  if (action === 'desafio') ctx.router.go('#/desafio');
  else openCapture(ctx, { text: shared });
}

// ---- offline ----

function registerServiceWorker() {
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (!('serviceWorker' in navigator) || (local && !new URLSearchParams(location.search).has('sw'))) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    location.reload();
  });
  const offer = (worker) =>
    toast('Uma versão nova do Polvo está pronta', { action: 'Atualizar', onAction: () => worker.postMessage('skip') });
  navigator.serviceWorker.register('./sw.js').then((registration) => {
    if (registration.waiting && hadController) offer(registration.waiting);
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) offer(worker);
      });
    });
  }).catch(() => {
    // offline support is a bonus; the app still runs without it
  });
}

// A new day changes the trail, the daily dive and the streak.
let day = dayKey();
document.addEventListener('visibilitychange', () => {
  if (document.hidden || day === dayKey()) return;
  day = dayKey();
  if (ROUTES[routeName].tab) ctx.router.refresh();
});

ctx.router = createRouter(render);
registerServiceWorker();
recoverDraft();
ctx.router.start();
handleLaunch();
