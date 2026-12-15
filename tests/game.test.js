import test from 'node:test';
import assert from 'node:assert/strict';
import { createState, finishSession, openChest, buy, addIdea, addDrafts, toggleFavorite, addMission, completeMission, dropMission, markRead, rememberPlace } from '../js/core/game.js';
import { createStore, KEY } from '../js/core/store.js';

const at = (day, hour = 12) => new Date(2026, 4, day, hour);

const result = (n, extra = {}) => ({
  kind: 'lesson',
  lessonId: '1-1',
  technique: 'usos',
  ideas: Array.from({ length: n }, (_, i) => ({ text: `ideia número ${i}`, xp: 10, words: 3, type: 'livre' })),
  meters: 50,
  checked: n,
  original: n,
  stars: 1,
  ...extra,
});

test('finishing a session adds XP, pearls, streak and day totals', () => {
  const { state, rewards } = finishSession(createState(at(1)), result(4), at(1));
  assert.equal(rewards.xp, 40);
  assert.equal(state.xp, 40);
  assert.equal(state.streak.count, 1);
  assert.equal(state.days['2026-05-01'].xp, 40);
  assert.equal(state.days['2026-05-01'].ideas, 4);
  assert.ok(rewards.pearls > 0);
  assert.ok(rewards.achievements.includes('primeiro'));
});

test('finishing a session does not change the previous state', () => {
  const before = createState(at(1));
  finishSession(before, result(4), at(1));
  assert.equal(before.xp, 0);
  assert.equal(before.ideas.length, 0);
});

test('the daily goal is reported exactly once', () => {
  const start = createState(at(1));
  start.profile.goal = 60;
  const first = finishSession(start, result(4), at(1));
  const second = finishSession(first.state, result(4), at(1));
  const third = finishSession(second.state, result(4), at(1));
  assert.equal(first.rewards.goalReached, false);
  assert.equal(second.rewards.goalReached, true);
  assert.equal(third.rewards.goalReached, false);
});

test('a lesson keeps its best stars', () => {
  const a = finishSession(createState(at(1)), result(8, { stars: 3 }), at(1)).state;
  const b = finishSession(a, result(3, { stars: 1 }), at(2)).state;
  assert.equal(b.lessons['1-1'].stars, 3);
  assert.equal(b.lessons['1-1'].times, 2);
});

test('eleven ideas in one dive unlocks the abyss badge', () => {
  const { rewards } = finishSession(createState(at(1)), result(11), at(1));
  assert.ok(rewards.achievements.includes('abissal'));
});

test('every session idea is kept in the bank, not favorited', () => {
  const { state } = finishSession(createState(at(1)), result(3), at(1));
  assert.equal(state.ideas.length, 3);
  assert.ok(state.ideas.every((i) => i.fav === false && i.id));
});

test('the chest opens once a day and only after the goal', () => {
  const start = createState(at(1));
  start.profile.goal = 30;
  assert.equal(openChest(start, at(1), () => 0).pearls, 0);
  const played = finishSession(start, result(4), at(1)).state;
  const opened = openChest(played, at(1), () => 0);
  assert.equal(opened.pearls, 10);
  assert.equal(openChest(opened.state, at(1), () => 0).pearls, 0);
});

test('the shop spends pearls and holds at most two buoys', () => {
  let state = { ...createState(at(1)), pearls: 500 };
  state = buy(state, 'boia').state;
  state = buy(state, 'boia').state;
  const third = buy(state, 'boia');
  assert.equal(state.streak.freezes, 2);
  assert.equal(third.ok, false);
  assert.equal(third.state.pearls, state.pearls);
});

test('the shop refuses a purchase without enough pearls', () => {
  assert.equal(buy(createState(at(1)), 'coroa').ok, false);
});

test('a bought hat is owned and worn', () => {
  const { state, ok } = buy({ ...createState(at(1)), pearls: 500 }, 'festa');
  assert.equal(ok, true);
  assert.ok(state.shop.owned.includes('festa'));
  assert.equal(state.shop.wearing, 'festa');
});

test('a quick capture goes to the bank as a keeper', () => {
  const { state, idea } = addIdea(createState(at(1)), { text: 'padaria noturna', type: 'negocio', source: 'captura' }, at(1));
  assert.equal(idea.fav, true);
  assert.equal(state.ideas[0].text, 'padaria noturna');
  assert.equal(state.counters.captures, 1);
});

test('keeping ten jokes unlocks the comedian badge', () => {
  let state = finishSession(createState(at(1)), result(10, { ideas: Array.from({ length: 10 }, (_, i) => ({ text: `piada ${i}`, xp: 10, words: 2, type: 'piada' })) }), at(1)).state;
  let unlocked = [];
  for (const idea of state.ideas) {
    const r = toggleFavorite(state, idea.id, at(1));
    state = r.state;
    unlocked = unlocked.concat(r.achievements);
  }
  assert.ok(unlocked.includes('humorista'));
});

function memory() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    map,
  };
}

test('the store starts fresh and persists changes', () => {
  const storage = memory();
  const store = createStore(storage);
  store.set({ ...store.get(), xp: 90 });
  assert.equal(createStore(storage).get().xp, 90);
});

test('a damaged save is set aside instead of erased', () => {
  const storage = memory();
  storage.setItem(KEY, '{not json');
  const store = createStore(storage);
  assert.equal(store.get().xp, 0);
  assert.equal(storage.getItem(`${KEY}:damaged`), '{not json');
});

test('a backup round-trips through export and import', () => {
  const source = createStore(memory());
  source.set({ ...source.get(), xp: 321 });
  const target = createStore(memory());
  assert.equal(target.import(source.export()).ok, true);
  assert.equal(target.get().xp, 321);
});

test('import refuses a file that is not a Polvo backup', () => {
  const store = createStore(memory());
  assert.equal(store.import('{"hello":1}').ok, false);
  assert.equal(store.import('nonsense').ok, false);
});

test('an older save gets the new fields filled in', () => {
  const storage = memory();
  storage.setItem(KEY, JSON.stringify({ v: 1, xp: 5, profile: { name: 'Ana' } }));
  const state = createStore(storage).get();
  assert.equal(state.xp, 5);
  assert.equal(state.profile.name, 'Ana');
  assert.equal(state.settings.sound, true);
  assert.deepEqual(state.ideas, []);
  assert.equal(state.profile.track, 'criatividade');
  assert.deepEqual(state.reading, {});
});

test('ideas from an unfinished dive reach the bank as drafts, without XP or streak', () => {
  const state = addDrafts(createState(at(1)), [
    { text: 'primeira', type: 'piada', label: 'Exercício' },
    { text: 'segunda', type: 'piada', label: 'Exercício' },
  ], at(1));
  assert.deepEqual(state.ideas.map((i) => [i.text, i.source, i.fav]), [['primeira', 'rascunho', false], ['segunda', 'rascunho', false]]);
  assert.equal(state.xp, 0);
  assert.equal(state.streak.count, 0);
  assert.equal(state.counters.captures, 0);
});

test('ideas saved from the workshop arrive already kept', () => {
  const { state } = finishSession(createState(at(1)), result(1, { kind: 'tool', lessonId: null, ideas: [{ text: 'bar mudo', xp: 10, words: 2, type: 'negocio', fav: true }] }), at(1));
  assert.equal(state.ideas[0].fav, true);
});

test('a mission taken in a lesson pays when done, and only once', () => {
  const taken = addMission(createState(at(1)), { text: 'Pergunte a três pessoas o que mais as irrita', source: 'n1-2' }, at(1)).state;
  assert.equal(taken.missions.length, 1);
  const done = completeMission(taken, taken.missions[0].id, at(2));
  assert.equal(done.xp, 25);
  assert.equal(done.state.xp, 25);
  assert.equal(done.state.days['2026-05-02'].xp, 25);
  assert.equal(done.state.missions.length, 0);
  assert.equal(done.state.counters.missions, 1);
  assert.equal(done.state.streak.count, 0);
  assert.equal(completeMission(done.state, taken.missions[0].id, at(2)).xp, 0);
});

test('the same mission is not taken twice, and only ten wait at once', () => {
  let state = createState(at(1));
  state = addMission(state, { text: 'Escreva três piadas', source: 'c1-1' }, at(1)).state;
  assert.equal(addMission(state, { text: 'Escreva três piadas', source: 'c1-1' }, at(1)).added, false);
  for (let i = 0; i < 12; i += 1) state = addMission(state, { text: `Missão número ${i}`, source: 'x' }, at(1)).state;
  assert.equal(state.missions.length, 10);
  assert.equal(state.missions[0].text, 'Missão número 11');
});

test('a mission can be dropped without paying', () => {
  const taken = addMission(createState(at(1)), { text: 'Ligue para um cliente', source: 'n4-1' }, at(1)).state;
  const dropped = dropMission(taken, taken.missions[0].id);
  assert.equal(dropped.missions.length, 0);
  assert.equal(dropped.xp, 0);
});

test('reading a book to the end counts once', () => {
  const first = markRead(createState(at(1)), 'roube', at(1));
  assert.ok(first.achievements.includes('leitor'));
  assert.equal(first.state.reading.roube.done, true);
  assert.equal(markRead(first.state, 'roube', at(1)).state.counters.books, 1);
});

test('the place in a book is remembered, and finishing keeps counting once', () => {
  const state = createState(at(1));
  assert.equal(state.profile.track, 'criatividade');
  const mid = rememberPlace(state, 'roube', 4);
  assert.equal(mid.reading.roube.at, 4);
  assert.equal(rememberPlace(mid, 'roube', 4), mid, 'same place: nothing to save');
  assert.equal(state.reading.roube, undefined, 'the input is not changed');
  const done = markRead(mid, 'roube', at(1));
  assert.equal(done.state.reading.roube.done, true);
  assert.equal(done.state.reading.roube.at, 4);
  assert.equal(done.state.counters.books, 1);
});

test('a flawless phone call unlocks its badge', () => {
  const { rewards } = finishSession(createState(at(1)), result(0, { perfectCall: true }), at(1));
  assert.ok(rewards.achievements.includes('voz'));
});

test('five missions done unlock their badge', () => {
  let state = createState(at(1));
  let unlocked = [];
  for (let i = 0; i < 5; i += 1) {
    state = addMission(state, { text: `Missão ${i} de verdade`, source: 'x' }, at(1)).state;
    const done = completeMission(state, state.missions[0].id, at(1));
    state = done.state;
    unlocked = unlocked.concat(done.achievements);
  }
  assert.ok(unlocked.includes('campo'));
});
