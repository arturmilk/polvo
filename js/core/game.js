// Every change to the player's state goes through here. Functions never mutate their input.
import { dayKey } from './dates.js';
import { applyActivity } from './streak.js';
import { levelFor } from './levels.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { SHOP, MAX_BUOYS } from '../data/shop.js';

const ACHIEVEMENT_PEARLS = 15;
const SESSION_PEARLS = { daily: 10, abyss: 4, tool: 2 };
const MAX_SESSIONS = 600;
const MAX_LOOSE_IDEAS = 4000;
const MAX_MISSIONS = 10;
export const MISSION_XP = 25;
const MISSION_PEARLS = 3;

export function createState(now = new Date()) {
  return {
    v: 1,
    createdAt: now.toISOString(),
    profile: { name: '', interest: 'tudo', goal: 60, onboarded: false, track: 'criatividade' },
    settings: { sound: true, haptics: true, chaos: true },
    xp: 0,
    pearls: 0,
    streak: { count: 0, best: 0, lastDay: null, freezes: 0 },
    days: {},
    lessons: {},
    jumps: [],
    techniques: {},
    ideas: [],
    sessions: [],
    achievements: {},
    shop: { owned: ['nenhum'], wearing: 'nenhum' },
    counters: { captures: 0, bottles: 0, marriages: 0, chaos: 0, hatsFull: 0, dailies: 0, calls: 0, missions: 0, books: 0 },
    records: { depth: 0, ideas: 0 },
    daily: { day: null, done: false },
    missions: [],
    reading: {},
    seq: 0,
  };
}

const emptyDay = () => ({ xp: 0, ideas: 0, sessions: 0, goalReached: false, frozen: false, chest: false });

/** Unlocks on the state passed in (already a private copy) and returns the new ids. */
function unlock(state, now, context = {}) {
  const today = dayKey(now);
  const fresh = [];
  for (const a of ACHIEVEMENTS) {
    if (state.achievements[a.id] || !a.test(state, context)) continue;
    state.achievements[a.id] = today;
    state.pearls += ACHIEVEMENT_PEARLS;
    fresh.push(a.id);
  }
  return fresh;
}

function newIdea(state, fields, now) {
  state.seq += 1;
  return { id: `i${state.seq}`, type: 'livre', label: '', fav: false, createdAt: now.toISOString(), ...fields };
}

function trimIdeas(state) {
  let loose = 0;
  state.ideas = state.ideas.filter((i) => i.fav || (loose += 1) <= MAX_LOOSE_IDEAS);
}

export function finishSession(state, result, now = new Date()) {
  const next = structuredClone(state);
  const today = dayKey(now);
  const ideas = result.ideas ?? [];
  const meters = result.meters ?? 0;
  const xp = ideas.reduce((total, i) => total + i.xp, 0) + (result.bonusXp ?? 0);
  const levelBefore = levelFor(next.xp).number;
  const pearlsBefore = next.pearls;

  const activity = applyActivity(next.streak, today);
  next.streak = activity.streak;
  for (const day of activity.frozenDays) next.days[day] = { ...emptyDay(), ...next.days[day], frozen: true };

  next.xp += xp;
  const day = (next.days[today] = { ...emptyDay(), ...next.days[today] });
  day.xp += xp;
  day.ideas += ideas.length;
  day.sessions += 1;
  const goalReached = !day.goalReached && day.xp >= next.profile.goal;
  if (goalReached) day.goalReached = true;

  const saved = ideas.map((i) =>
    newIdea(next, { text: i.text, type: i.type ?? 'livre', label: i.label ?? result.label ?? '', source: result.kind, fav: Boolean(i.fav) }, now),
  );
  next.ideas.unshift(...saved);
  trimIdeas(next);

  if (result.lessonId) {
    const before = next.lessons[result.lessonId] ?? { stars: 0, times: 0, meters: 0 };
    next.lessons[result.lessonId] = {
      stars: Math.max(before.stars, result.stars ?? 1),
      times: before.times + 1,
      meters: Math.max(before.meters, meters),
    };
  }
  next.techniques[result.technique] = (next.techniques[result.technique] ?? 0) + ideas.length;
  next.records.ideas = Math.max(next.records.ideas, result.longestDive ?? ideas.length);
  next.records.depth = Math.max(next.records.depth, meters);
  if (result.chaos) next.counters.chaos += 1;
  if (result.hatsFull) next.counters.hatsFull += 1;
  if (result.marriage) next.counters.marriages += 1;
  if (result.bottle) next.counters.bottles += 1;
  if (result.perfectCall) next.counters.calls += 1;
  if (result.kind === 'daily') {
    next.daily = { day: today, done: true };
    next.counters.dailies += 1;
  }

  next.sessions.push({
    at: now.toISOString(),
    day: today,
    kind: result.kind,
    technique: result.technique,
    ideas: ideas.length,
    words: ideas.reduce((total, i) => total + (i.words ?? 0), 0),
    meters,
    original: result.original ?? 0,
    checked: result.checked ?? 0,
    xp,
  });
  if (next.sessions.length > MAX_SESSIONS) next.sessions.splice(0, next.sessions.length - MAX_SESSIONS);

  next.pearls += result.kind === 'lesson' ? 5 + 2 * (result.stars ?? 1) : SESSION_PEARLS[result.kind] ?? 2;
  const achievements = unlock(next, now, { hour: now.getHours() });
  const level = levelFor(next.xp);

  return {
    state: next,
    rewards: {
      xp,
      pearls: next.pearls - pearlsBefore,
      streak: next.streak.count,
      streakExtended: activity.extended,
      streakLost: activity.lost,
      buoysUsed: activity.frozenDays.length,
      goalReached,
      achievements,
      levelUp: level.number > levelBefore ? level : null,
      ideaIds: saved.map((i) => i.id),
    },
  };
}

export function openChest(state, now = new Date(), rng = Math.random) {
  const today = dayKey(now);
  const day = state.days[today];
  if (!day?.goalReached || day.chest) return { state, pearls: 0 };
  const next = structuredClone(state);
  const pearls = 10 + Math.floor(rng() * 16);
  next.days[today].chest = true;
  next.pearls += pearls;
  return { state: next, pearls };
}

export function buy(state, id) {
  const item = SHOP.find((i) => i.id === id);
  if (!item) return { state, ok: false, reason: 'inexistente' };
  const owned = item.kind === 'hat' && state.shop.owned.includes(id);
  if (item.kind === 'buoy' && state.streak.freezes >= MAX_BUOYS) return { state, ok: false, reason: 'cheio' };
  if (!owned && state.pearls < item.price) return { state, ok: false, reason: 'perolas' };

  const next = structuredClone(state);
  if (!owned) next.pearls -= item.price;
  if (item.kind === 'buoy') next.streak.freezes += 1;
  else {
    if (!owned) next.shop.owned.push(id);
    next.shop.wearing = id;
  }
  return { state: next, ok: true };
}

export function addIdea(state, { text, type = 'livre', source = 'captura', label = '', fav = true }, now = new Date()) {
  const next = structuredClone(state);
  const idea = newIdea(next, { text: text.trim(), type, source, label, fav }, now);
  next.ideas.unshift(idea);
  if (source === 'captura') next.counters.captures += 1;
  return { state: next, idea, achievements: unlock(next, now) };
}

/** Ideas from a dive that didn't finish still belong to the person: bank them as drafts, in order. */
export function addDrafts(state, ideas, now = new Date()) {
  return [...ideas].reverse().reduce(
    (next, { text, type, label }) => addIdea(next, { text, type, label, source: 'rascunho', fav: false }, now).state,
    state,
  );
}

export function toggleFavorite(state, id, now = new Date()) {
  const next = structuredClone(state);
  const idea = next.ideas.find((i) => i.id === id);
  if (!idea) return { state, achievements: [] };
  idea.fav = !idea.fav;
  return { state: next, achievements: unlock(next, now) };
}

export function updateIdea(state, id, patch) {
  return { ...state, ideas: state.ideas.map((i) => (i.id === id ? { ...i, ...patch } : i)) };
}

export function removeIdea(state, id) {
  const index = state.ideas.findIndex((i) => i.id === id);
  if (index < 0) return { state, removed: null, index };
  const ideas = [...state.ideas];
  const [removed] = ideas.splice(index, 1);
  return { state: { ...state, ideas }, removed, index };
}

export function restoreIdea(state, idea, index) {
  const ideas = [...state.ideas];
  ideas.splice(index, 0, idea);
  return { ...state, ideas };
}

/** Real-world tasks taken in lessons. They wait on the home screen; doing one pays XP. */
export function addMission(state, { text, source = '' }, now = new Date()) {
  if (state.missions.some((m) => m.text === text)) return { state, added: false };
  const next = structuredClone(state);
  next.seq += 1;
  next.missions = [{ id: `m${next.seq}`, text, source, takenAt: now.toISOString() }, ...next.missions].slice(0, MAX_MISSIONS);
  return { state: next, added: true };
}

/** Pays XP and counts for the day, but the streak still belongs to training in the app. */
export function completeMission(state, id, now = new Date()) {
  if (!state.missions.some((m) => m.id === id)) return { state, xp: 0, achievements: [], goalReached: false };
  const next = structuredClone(state);
  const today = dayKey(now);
  next.missions = next.missions.filter((m) => m.id !== id);
  next.xp += MISSION_XP;
  next.pearls += MISSION_PEARLS;
  next.counters.missions += 1;
  const day = (next.days[today] = { ...emptyDay(), ...next.days[today] });
  day.xp += MISSION_XP;
  const goalReached = !day.goalReached && day.xp >= next.profile.goal;
  if (goalReached) day.goalReached = true;
  return { state: next, xp: MISSION_XP, achievements: unlock(next, now), goalReached };
}

export function dropMission(state, id) {
  return { ...state, missions: state.missions.filter((m) => m.id !== id) };
}

/** Where the person stopped in a book (the page, 0 for the opening), so it opens there next time. */
export function rememberPlace(state, bookId, at) {
  const before = state.reading[bookId];
  if (before?.at === at) return state;
  return { ...state, reading: { ...state.reading, [bookId]: { ...before, at } } };
}

export function markRead(state, bookId, now = new Date()) {
  if (state.reading[bookId]?.done) return { state, achievements: [] };
  const next = structuredClone(state);
  next.reading[bookId] = { ...next.reading[bookId], done: true, day: dayKey(now) };
  next.counters.books += 1;
  return { state: next, achievements: unlock(next, now) };
}
