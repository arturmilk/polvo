import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonStars, valueScore, sumScore, weakest, gradeCall, checkFill, keptPhrase } from '../js/core/play.js';

test('stars come from ideas made, and careless answers cost one', () => {
  assert.equal(lessonStars({ count: 4, min: 4, goal: 8, right: 3, total: 3 }), 1);
  assert.equal(lessonStars({ count: 8, min: 4, goal: 8, right: 3, total: 3 }), 2);
  assert.equal(lessonStars({ count: 12, min: 4, goal: 8, right: 3, total: 3 }), 3);
  assert.equal(lessonStars({ count: 12, min: 4, goal: 8, right: 1, total: 3 }), 2);
  assert.equal(lessonStars({ count: 4, min: 4, goal: 8, right: 0, total: 3 }), 1);
});

test('a lesson that only asks questions is graded by accuracy', () => {
  assert.equal(lessonStars({ count: 0, min: 0, goal: 0, right: 9, total: 10 }), 3);
  assert.equal(lessonStars({ count: 0, min: 0, goal: 0, right: 7, total: 10 }), 2);
  assert.equal(lessonStars({ count: 0, min: 0, goal: 0, right: 2, total: 10 }), 1);
});

test('value equation: dream and belief push up, delay and effort pull down', () => {
  assert.equal(valueScore([5, 5, 1, 1]), 100);
  assert.equal(valueScore([1, 1, 5, 5]), 1);
  assert.ok(valueScore([5, 5, 2, 2]) > valueScore([5, 5, 4, 4]));
});

test('plain scorecards add up to a percentage', () => {
  assert.equal(sumScore([5, 5, 5]), 100);
  assert.equal(sumScore([1, 1, 1]), 0);
  assert.equal(sumScore([3, 3]), 50);
});

test('the weakest point is what to work on next; effort counts backwards', () => {
  assert.equal(weakest([5, 2, 4], 'sum'), 1);
  assert.equal(weakest([5, 5, 5, 2], 'value'), 2);
  assert.equal(weakest([2, 5, 1, 1], 'value'), 0);
});

test('a call is graded against the best possible answers', () => {
  assert.deepEqual(gradeCall([2, 2, 2]), { score: 6, max: 6, rank: 'mestre' });
  assert.equal(gradeCall([2, 1, 1]).rank, 'bom');
  assert.equal(gradeCall([0, 1, 0]).rank, 'treino');
});

test('blanks that multiply each other can be filled in either order', () => {
  const step = { answers: ['sonho', 'chance', 'demora', 'esforço'], groups: [[0, 1], [2, 3]] };
  assert.equal(checkFill(step, ['sonho', 'chance', 'demora', 'esforço']), true);
  assert.equal(checkFill(step, ['chance', 'sonho', 'esforço', 'demora']), true);
  assert.equal(checkFill(step, ['demora', 'chance', 'sonho', 'esforço']), false);
  assert.equal(checkFill({ answers: ['a', 'b'] }, ['b', 'a']), false);
});

test('blackout keeps the chosen words in reading order', () => {
  const passage = 'O mar, ontem à noite, devolveu um sapato.';
  assert.equal(keptPhrase(passage, [6, 1, 4]), 'mar noite um');
  assert.equal(keptPhrase(passage, [7]), 'sapato');
});
