import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULUM, allLessons, buildStep, dailyDive, abyssDive, isUnlocked, nextLesson } from '../js/data/curriculum.js';
import { CHAOS, OBJECTS, WORDS, REELS, HATS, PERSONAS, PROVOCATIONS } from '../js/data/banks.js';
import { seeded } from '../js/core/rng.js';
import { createState, finishSession } from '../js/core/game.js';

const KINDS = ['quiz', 'list', 'fields', 'hats', 'flip'];

function assertStep(step, where) {
  assert.ok(KINDS.includes(step.kind), `${where}: unknown kind ${step.kind}`);
  const shown = JSON.stringify(step);
  assert.ok(!shown.includes('undefined'), `${where}: ${shown}`);
  assert.ok(step.title && step.title.length > 3, `${where}: missing title`);
  if (step.kind === 'quiz') {
    assert.ok(step.options.length >= 2, `${where}: quiz options`);
    assert.ok(Number.isInteger(step.answer) && step.answer < step.options.length, `${where}: quiz answer`);
    assert.ok(step.why, `${where}: quiz explanation`);
  }
  if (step.kind === 'list' || step.kind === 'flip') {
    assert.ok(step.min >= 1 && step.min <= step.goal, `${where}: min/goal`);
  }
  if (step.kind === 'fields') assert.ok(step.fields.length >= 2, `${where}: fields`);
  if (step.kind === 'hats') assert.ok(step.hats.every((id) => HATS.some((h) => h.id === id)), `${where}: hat ids`);
}

test('six zones of five lessons, all with unique ids', () => {
  assert.equal(CURRICULUM.length, 6);
  assert.ok(CURRICULUM.every((z) => z.lessons.length === 5));
  const ids = allLessons().map((l) => l.id);
  assert.equal(new Set(ids).size, 30);
});

test('every lesson step can be built from many seeds', () => {
  for (const lesson of allLessons()) {
    assert.ok(lesson.title && lesson.tip && lesson.technique, `${lesson.id}: header`);
    for (let seed = 0; seed < 25; seed += 1) {
      const rng = seeded(`${lesson.id}:${seed}`);
      lesson.steps.forEach((step, i) => assertStep(buildStep(step, rng), `${lesson.id} step ${i}`));
    }
  }
});

test('the daily dive is stable for a date and changes across dates', () => {
  const a = dailyDive('2026-05-10', 'piadas');
  assert.deepEqual(a, dailyDive('2026-05-10', 'piadas'));
  const titles = new Set(Array.from({ length: 14 }, (_, i) => JSON.stringify(dailyDive(`2026-05-${10 + i}`, 'tudo').steps)));
  assert.ok(titles.size > 7);
  a.steps.forEach((s, i) => assertStep(s, `daily step ${i}`));
});

test('the endless abyss always produces a playable dive', () => {
  for (let seed = 0; seed < 60; seed += 1) {
    const dive = abyssDive(seeded(seed), ['historias', 'piadas', 'negocios', 'tudo'][seed % 4]);
    assert.ok(dive.steps.length >= 1);
    dive.steps.forEach((s, i) => assertStep(s, `abyss ${seed} step ${i}`));
  }
});

test('word banks have no duplicates and are big enough not to repeat quickly', () => {
  assert.equal(new Set(WORDS).size, WORDS.length);
  assert.ok(WORDS.length >= 150);
  assert.ok(OBJECTS.length >= 20 && OBJECTS.every((o) => o.common.length >= 3));
  for (const [kind, reels] of Object.entries(REELS)) {
    for (const reel of reels) {
      // Comedy techniques are a short, fixed list; every other reel needs variety.
      assert.ok(reel.options.length >= (reel.label === 'Técnica' ? 8 : 25), `${kind}/${reel.label}`);
      assert.equal(new Set(reel.options).size, reel.options.length, `${kind}/${reel.label} repeats`);
    }
  }
  assert.ok(PERSONAS.length >= 8 && PERSONAS.every((p) => p.questions.length >= 6));
  assert.ok(PROVOCATIONS.length >= 40);
});

test('surprise rules can be checked by the game', () => {
  const rule = (id) => CHAOS.find((c) => c.id === id).check;
  assert.equal(rule('sem-a')('bolo de fubá'), false);
  assert.equal(rule('sem-a')('biscoito de polvilho'), true);
  assert.equal(rule('curta')('pato de borracha'), true);
  assert.equal(rule('curta')('um pato de borracha gigante'), false);
  assert.equal(rule('e-se')('E se o pato voasse?'), true);
  assert.equal(rule('numero')('três patos'), true);
});

test('lessons open one at a time, and a zone can be jumped into', () => {
  const state = createState();
  assert.equal(isUnlocked(state, '1-1'), true);
  assert.equal(isUnlocked(state, '1-2'), false);
  assert.equal(isUnlocked(state, '2-1'), false);
  state.lessons['1-1'] = { stars: 1 };
  assert.equal(isUnlocked(state, '1-2'), true);
  state.jumps = ['historias'];
  assert.equal(isUnlocked(state, '4-1'), true);
  assert.equal(isUnlocked(state, '4-2'), false);
  assert.equal(nextLesson(state).id, '1-2');
});

test('finishing every lesson of a zone unlocks Explorador', () => {
  let state = createState(new Date(2026, 4, 1, 12));
  const unlocked = [];
  for (const lesson of CURRICULUM[0].lessons) {
    const r = finishSession(state, { kind: 'lesson', lessonId: lesson.id, technique: lesson.technique, ideas: [], stars: 1 }, new Date(2026, 4, 1, 12));
    state = r.state;
    unlocked.push(...r.rewards.achievements);
  }
  assert.ok(unlocked.includes('explorador'));
  assert.ok(!unlocked.includes('kraken'));
});
