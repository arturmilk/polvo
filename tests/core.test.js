import test from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, addDays, daysBetween } from '../js/core/dates.js';
import { normalize, wordCount, checkIdea, isCommon } from '../js/core/text.js';
import { zoneFor, metersFor, scoreIdea, starsFor, goalStatus } from '../js/core/scoring.js';
import { applyActivity, liveStreak } from '../js/core/streak.js';
import { levelFor } from '../js/core/levels.js';
import { summarize, weekVsLast } from '../js/core/metrics.js';
import { seeded, pick, sample } from '../js/core/rng.js';

test('dayKey uses the local calendar date', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});

test('addDays crosses month and year boundaries', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});

test('daysBetween counts whole calendar days, both directions', () => {
  assert.equal(daysBetween('2026-02-27', '2026-03-02'), 3);
  assert.equal(daysBetween('2026-03-02', '2026-02-27'), -3);
  assert.equal(daysBetween('2026-05-05', '2026-05-05'), 0);
});

test('normalize removes accents, case and punctuation', () => {
  assert.equal(normalize('  Ação,   Já!!  '), 'acao ja');
});

test('wordCount counts words, not punctuation', () => {
  assert.equal(wordCount('Um polvo — de chapéu.'), 4);
  assert.equal(wordCount('   '), 0);
});

test('checkIdea rejects empty, keyboard noise and repeats', () => {
  assert.equal(checkIdea('  ').reason, 'curta');
  assert.equal(checkIdea('a').reason, 'curta');
  assert.equal(checkIdea('kkkkkk').reason, 'ruido');
  assert.equal(checkIdea('sdfg').reason, 'ruido');
  assert.equal(checkIdea('Matar a barata!', ['matar barata']).reason, 'repetida');
});

test('checkIdea accepts short real words and real variations', () => {
  assert.equal(checkIdea('pá').ok, true);
  assert.equal(checkIdea('TV').ok, true);
  assert.equal(checkIdea('usar como raquete de tênis', ['usar como raquete']).ok, true);
});

test('isCommon flags obvious answers, including plurals and extra words', () => {
  const common = ['matar barata', 'calçar', 'peso de porta'];
  assert.equal(isCommon('matar baratas no banheiro', common), true);
  assert.equal(isCommon('Peso pra porta', common), true);
  assert.equal(isCommon('telefone de brinquedo para gigantes', common), false);
});

test('the zone gets deeper as ideas pile up', () => {
  assert.equal(zoneFor(1).id, 'superficie');
  assert.equal(zoneFor(3).id, 'superficie');
  assert.equal(zoneFor(4).id, 'recife');
  assert.equal(zoneFor(7).id, 'mar');
  assert.equal(zoneFor(11).id, 'abismo');
  assert.equal(zoneFor(40).id, 'abismo');
});

test('depth in meters grows faster in deeper zones', () => {
  assert.equal(metersFor(0), 0);
  assert.equal(metersFor(3), 30);
  assert.equal(metersFor(4), 50);
  assert.equal(metersFor(11), 260);
});

test('an idea is worth more the deeper it is', () => {
  assert.equal(scoreIdea({ text: 'chapéu', position: 1 }).xp, 10);
  assert.equal(scoreIdea({ text: 'chapéu', position: 4 }).xp, 15);
  assert.equal(scoreIdea({ text: 'chapéu', position: 11 }).xp, 30);
});

test('detail and originality add bonuses; common answers do not', () => {
  assert.equal(scoreIdea({ text: 'um chapéu para o cachorro da vizinha', position: 1 }).xp, 13);
  assert.equal(scoreIdea({ text: 'chapéu', position: 1, common: false }).xp, 15);
  assert.equal(scoreIdea({ text: 'chapéu', position: 1, common: true }).xp, 10);
});

test('a met surprise rule pays its bonus', () => {
  assert.equal(scoreIdea({ text: 'chapéu', position: 1, constraintMet: true }).xp, 15);
});

test('stars reward reaching the goal and going past it', () => {
  const rules = { min: 3, goal: 8 };
  assert.equal(starsFor({ count: 2, ...rules }), 0);
  assert.equal(starsFor({ count: 3, ...rules }), 1);
  assert.equal(starsFor({ count: 8, ...rules }), 2);
  assert.equal(starsFor({ count: 12, ...rules }), 3);
});

test('the daily goal shows progress until it is met, then just the XP', () => {
  assert.deepEqual(goalStatus(40, 60), { text: '40/60', done: false, label: '40 de 60 XP hoje' });
  assert.deepEqual(goalStatus(60, 60), { text: '60 XP', done: true, label: 'Meta batida: 60 XP hoje' });
  assert.deepEqual(goalStatus(228, 60), { text: '228 XP', done: true, label: 'Meta batida: 228 XP hoje' });
});

const streak = (o = {}) => ({ count: 4, best: 9, lastDay: '2026-05-10', freezes: 0, ...o });

test('the first session ever starts a streak', () => {
  const r = applyActivity({ count: 0, best: 0, lastDay: null, freezes: 0 }, '2026-05-10');
  assert.equal(r.streak.count, 1);
  assert.equal(r.streak.best, 1);
  assert.equal(r.extended, true);
});

test('playing the next day extends the streak', () => {
  assert.equal(applyActivity(streak(), '2026-05-11').streak.count, 5);
});

test('playing twice on one day counts once', () => {
  const r = applyActivity(streak(), '2026-05-10');
  assert.equal(r.streak.count, 4);
  assert.equal(r.extended, false);
});

test('a missed day without a buoy restarts the streak', () => {
  const r = applyActivity(streak(), '2026-05-12');
  assert.equal(r.streak.count, 1);
  assert.equal(r.streak.best, 9);
  assert.equal(r.lost, true);
});

test('buoys cover missed days and are spent', () => {
  const r = applyActivity(streak({ freezes: 2 }), '2026-05-13');
  assert.equal(r.streak.count, 5);
  assert.equal(r.streak.freezes, 0);
  assert.deepEqual(r.frozenDays, ['2026-05-11', '2026-05-12']);
});

test('when buoys cannot cover the gap they are kept', () => {
  const r = applyActivity(streak({ freezes: 1 }), '2026-05-14');
  assert.equal(r.streak.count, 1);
  assert.equal(r.streak.freezes, 1);
});

test('liveStreak says what is at stake today', () => {
  assert.deepEqual(liveStreak(streak(), '2026-05-10'), { count: 4, atRisk: false, buoy: false });
  assert.deepEqual(liveStreak(streak(), '2026-05-11'), { count: 4, atRisk: true, buoy: false });
  assert.deepEqual(liveStreak(streak(), '2026-05-12'), { count: 0, atRisk: false, buoy: false });
  assert.deepEqual(liveStreak(streak({ freezes: 1 }), '2026-05-12'), { count: 4, atRisk: true, buoy: true });
});

test('levelFor gives the sea creature and the progress to the next one', () => {
  assert.equal(levelFor(0).name, 'Plâncton');
  assert.equal(levelFor(150).name, 'Camarão');
  assert.equal(levelFor(275).progress, 0.5);
  assert.equal(levelFor(275).toNext, 125);
});

test('levels never run out', () => {
  const level = levelFor(50000);
  assert.ok(level.name.startsWith('Kraken'));
  assert.ok(level.next > 50000);
});

const session = (day, o = {}) => ({ day, technique: 'usos', ideas: 4, words: 8, meters: 50, original: 2, checked: 4, xp: 50, ...o });

test('summarize averages the sessions', () => {
  const s = summarize([session('2026-05-10'), session('2026-05-11', { technique: 'po', ideas: 8, words: 40, meters: 150 })]);
  assert.equal(s.fluency, 6);
  assert.equal(s.persistence, 100);
  assert.equal(s.flexibility, 2);
  assert.equal(s.elaboration, 4);
  assert.equal(s.originality, 0.5);
  assert.equal(s.xp, 100);
});

test('originality is unknown when nothing could be checked', () => {
  assert.equal(summarize([session('2026-05-10', { checked: 0, original: 0 })]).originality, null);
  assert.equal(summarize([]).fluency, 0);
});

test('weekVsLast splits the last 14 days into two weeks', () => {
  const { current, previous } = weekVsLast(
    [session('2026-05-14'), session('2026-05-08'), session('2026-05-07'), session('2026-04-20')],
    '2026-05-14',
  );
  assert.equal(current.sessions, 2);
  assert.equal(previous.sessions, 1);
});

test('the same seed gives the same picks', () => {
  const list = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
  assert.equal(pick(seeded('2026-05-10'), list), pick(seeded('2026-05-10'), list));
  assert.deepEqual(sample(seeded('x'), list, 3), sample(seeded('x'), list, 3));
  assert.equal(new Set(sample(seeded('y'), list, 7)).size, 7);
});

test('one-off workshop saves do not dilute fluency or persistence', () => {
  const s = summarize([session('2026-05-10', { ideas: 8, meters: 150 }), session('2026-05-10', { kind: 'tool', ideas: 1, meters: 0, technique: 'colisor' })]);
  assert.equal(s.fluency, 8);
  assert.equal(s.persistence, 150);
  assert.equal(s.flexibility, 2);
  assert.equal(s.ideas, 9);
});
