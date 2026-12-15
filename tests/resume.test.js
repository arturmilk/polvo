import test from 'node:test';
import assert from 'node:assert/strict';
import { resumeRecord, parseResume, fitsLesson } from '../js/core/resume.js';

const place = {
  lessonId: '1-2', title: 'Relâmpago', seed: 943109202, index: 1, stepCount: 8,
  start: { quizXp: 20, right: 3, total: 4 },
  ideas: [{ text: 'uma ideia', step: 0, xp: 5 }], hats: ['verde'], perfectCall: false,
};

test('a paused lesson keeps its step count apart from its quiz count', () => {
  const saved = resumeRecord(place);
  assert.equal(saved.stepCount, 8, 'steps in the lesson');
  assert.equal(saved.total, 4, 'questions asked so far, as they were when the step began');
  assert.equal(saved.right, 3);
  assert.equal(saved.quizXp, 20);
  assert.equal(saved.index, 1);
});

test('a lesson with no quiz yet still remembers how many steps it has', () => {
  const saved = resumeRecord({ ...place, start: { quizXp: 0, right: 0, total: 0 } });
  assert.equal(saved.stepCount, 8);
  assert.equal(saved.total, 0);
});

test('a saved place survives the round trip through storage', () => {
  const back = parseResume(JSON.stringify(resumeRecord(place)));
  assert.equal(back.lessonId, '1-2');
  assert.equal(back.stepCount, 8);
  assert.deepEqual(back.ideas, place.ideas);
});

test('damaged or half-written saves are ignored instead of crashing the home screen', () => {
  assert.equal(parseResume(null), null);
  assert.equal(parseResume('not json'), null);
  assert.equal(parseResume('{}'), null);
  assert.equal(parseResume(JSON.stringify({ lessonId: '1-2', ideas: [] })), null, 'no step count');
  assert.equal(parseResume(JSON.stringify({ ...resumeRecord(place), ideas: 'x' })), null);
  assert.equal(parseResume(JSON.stringify({ ...resumeRecord(place), index: -1 })), null);
  assert.equal(parseResume(JSON.stringify({ ...resumeRecord(place), index: 1.5 })), null);
});

test('a lesson changed by an update is not resumed', () => {
  const saved = resumeRecord(place);
  assert.equal(fitsLesson(saved, 8), true);
  assert.equal(fitsLesson(saved, 9), false, 'a step was added');
  assert.equal(fitsLesson(saved, 7), false, 'a step was removed');
  assert.equal(fitsLesson({ ...saved, index: 8 }, 8), false, 'past the last step');
});
