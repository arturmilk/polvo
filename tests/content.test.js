import test from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, CURRICULUM, allLessons, buildStep, dailyDive, abyssDive, isUnlocked, nextLesson, trackOfLesson, TECHNIQUE_NAMES, stepMinutes, trackForInterest, firstLesson } from '../js/data/curriculum.js';
import { CHAOS, OBJECTS, WORDS, REELS, HATS, PERSONAS, PROVOCATIONS } from '../js/data/banks.js';
import { SCENARIOS } from '../js/data/scenarios.js';
import { seeded } from '../js/core/rng.js';
import { createState, finishSession } from '../js/core/game.js';

const KINDS = ['learn', 'quiz', 'sort', 'match', 'order', 'fill', 'list', 'flip', 'fields', 'hats', 'rate', 'rewrite', 'blackout', 'sketch', 'talk', 'choose', 'mission'];
const allZones = () => TRACKS.flatMap((t) => t.zones);

/** Every branch of a phone call must lead somewhere and eventually end. */
function assertDialogue(step, where) {
  const { nodes, start } = step;
  assert.ok(nodes[start], `${where}: start node`);
  for (const [id, node] of Object.entries(nodes)) {
    assert.ok(node.them, `${where}/${id}: the other side says something`);
    if (node.end) continue;
    assert.ok(node.options.length >= 2, `${where}/${id}: choices`);
    assert.ok(node.options.some((o) => o.score === 2), `${where}/${id}: a best answer exists`);
    for (const option of node.options) {
      assert.ok(option.text && option.feedback, `${where}/${id}: text and feedback`);
      assert.ok([0, 1, 2].includes(option.score), `${where}/${id}: score`);
      assert.ok(nodes[option.next], `${where}/${id}: next node ${option.next}`);
    }
  }
  const reaches = (id, seen) => nodes[id].end || (!seen.has(id) && nodes[id].options.every((o) => reaches(o.next, new Set([...seen, id]))));
  assert.ok(reaches(start, new Set()), `${where}: every path ends`);
}

function assertStep(step, where) {
  assert.ok(KINDS.includes(step.kind), `${where}: unknown kind ${step.kind}`);
  const shown = JSON.stringify(step);
  assert.ok(!shown.includes('undefined'), `${where}: ${shown}`);
  assert.ok(step.title && step.title.length > 3, `${where}: missing title`);
  switch (step.kind) {
    case 'learn':
      assert.ok(step.body.length >= 1 && step.body.every((p) => p.length > 20), `${where}: learn body`);
      break;
    case 'quiz':
      assert.ok(step.options.length >= 2, `${where}: quiz options`);
      assert.ok(Number.isInteger(step.answer) && step.answer >= 0 && step.answer < step.options.length, `${where}: quiz answer`);
      assert.ok(step.why, `${where}: quiz explanation`);
      break;
    case 'sort':
      assert.ok(step.buckets.length >= 2 && step.buckets.length <= 3, `${where}: buckets`);
      assert.ok(step.items.length >= 4, `${where}: sort items`);
      assert.ok(step.items.every((i) => i.text && i.bucket >= 0 && i.bucket < step.buckets.length && i.why), `${where}: sort item`);
      assert.equal(new Set(step.items.map((i) => i.text)).size, step.items.length, `${where}: repeated item`);
      break;
    case 'match':
      assert.ok(step.pairs.length >= 3, `${where}: pairs`);
      assert.equal(new Set(step.pairs.map((p) => p[0])).size, step.pairs.length, `${where}: left side repeats`);
      assert.equal(new Set(step.pairs.map((p) => p[1])).size, step.pairs.length, `${where}: right side repeats`);
      break;
    case 'order':
      assert.ok(step.items.length >= 3 && step.why, `${where}: order`);
      assert.equal(new Set(step.items).size, step.items.length, `${where}: repeated order item`);
      break;
    case 'fill': {
      const blanks = step.text.split('___').length - 1;
      assert.equal(blanks, step.answers.length, `${where}: blanks`);
      assert.ok(blanks >= 1 && step.why, `${where}: fill`);
      for (const group of step.groups ?? []) assert.ok(group.every((i) => i < blanks), `${where}: group`);
      break;
    }
    case 'list':
    case 'flip':
      assert.ok(step.min >= 1 && step.min <= step.goal, `${where}: min/goal`);
      break;
    case 'fields':
      assert.ok(step.fields.length >= 2 && step.min >= 1 && step.min <= step.goal, `${where}: fields`);
      break;
    case 'hats':
      assert.ok(step.hats.every((id) => HATS.some((h) => h.id === id)), `${where}: hat ids`);
      break;
    case 'rate':
      assert.ok(step.criteria.length >= 2 && step.criteria.every((c) => c.name && c.low && c.high && c.tip), `${where}: criteria`);
      assert.ok(['sum', 'value'].includes(step.formula), `${where}: formula`);
      if (step.formula === 'value') assert.equal(step.criteria.length, 4, `${where}: value equation has four parts`);
      assert.ok(step.ask, `${where}: what is being rated`);
      break;
    case 'rewrite':
      assert.ok(step.weak && step.examples.length >= 1 && step.checks.length >= 2, `${where}: rewrite`);
      break;
    case 'blackout':
      assert.ok(step.passage.split(/\s+/).length >= 25, `${where}: passage too short`);
      assert.ok(step.min >= 2, `${where}: words to keep`);
      break;
    case 'sketch':
      assert.ok(step.ask, `${where}: caption prompt`);
      break;
    case 'talk':
      assertDialogue(step, where);
      break;
    case 'mission':
      assert.ok(step.options.length >= 2 && step.options.every((o) => o.length > 10), `${where}: missions`);
      break;
    default:
      break;
  }
}

test('four tracks, each with zones and lessons, all ids unique', () => {
  assert.deepEqual(TRACKS.map((t) => t.id), ['criatividade', 'negocios', 'piadas', 'artista']);
  assert.ok(TRACKS.every((t) => t.name && t.short && t.ebooks.length >= 1 && t.zones.length >= 2));
  assert.ok(allZones().every((z) => z.lessons.length >= 4 && z.lessons.length <= 5));
  const lessonIds = allLessons().map((l) => l.id);
  assert.equal(new Set(lessonIds).size, lessonIds.length);
  const zoneIds = allZones().map((z) => z.id);
  assert.equal(new Set(zoneIds).size, zoneIds.length);
  assert.equal(CURRICULUM, TRACKS[0].zones);
});

test('the thirty original lessons keep their ids, so saved progress still counts', () => {
  const ids = CURRICULUM.flatMap((z) => z.lessons.map((l) => l.id));
  assert.equal(ids.length, 30);
  assert.deepEqual(ids.slice(0, 6), ['1-1', '1-2', '1-3', '1-4', '1-5', '2-1']);
  assert.equal(ids.at(-1), '6-5');
});

test('the business, comedy and artist tracks have real depth', () => {
  const size = (id) => TRACKS.find((t) => t.id === id).zones.reduce((n, z) => n + z.lessons.length, 0);
  assert.ok(size('negocios') >= 16);
  assert.ok(size('piadas') >= 10);
  assert.ok(size('artista') >= 10);
});

test('lessons are long and varied: six steps or more, five different kinds or more', () => {
  for (const lesson of allLessons()) {
    const steps = lesson.steps.map((s, i) => buildStep(s, seeded(`${lesson.id}:${i}`)));
    assert.ok(steps.length >= 6, `${lesson.id} has only ${steps.length} steps`);
    assert.ok(new Set(steps.map((s) => s.kind)).size >= 5, `${lesson.id} repeats too much: ${steps.map((s) => s.kind)}`);
    assert.equal(steps[0].kind, 'learn', `${lesson.id} teaches before asking`);
    assert.ok(steps.some((s) => ['list', 'flip', 'fields', 'hats'].includes(s.kind)), `${lesson.id} makes ideas`);
    steps.forEach((s, i) => i && assert.ok(!(s.kind === steps[i - 1].kind && s.kind !== 'list'), `${lesson.id}: ${s.kind} twice in a row`));
  }
});

test('every lesson step can be built from many seeds', () => {
  for (const lesson of allLessons()) {
    assert.ok(lesson.title && lesson.tip && lesson.technique, `${lesson.id}: header`);
    assert.ok(TECHNIQUE_NAMES[lesson.technique], `${lesson.id}: technique ${lesson.technique} has no name`);
    for (let seed = 0; seed < 25; seed += 1) {
      const rng = seeded(`${lesson.id}:${seed}`);
      lesson.steps.forEach((step, i) => assertStep(buildStep(step, rng), `${lesson.id} step ${i}`));
    }
  }
});

test('the same seed rebuilds the same lesson, so a paused one can continue', () => {
  for (const lesson of allLessons()) {
    const build = () => {
      const rng = seeded('pausa:123');
      return JSON.stringify(lesson.steps.map((s) => buildStep(s, rng)));
    };
    assert.equal(build(), build(), lesson.id);
  }
});

test('lessons change from one visit to the next', () => {
  const changing = allLessons().filter((lesson) => {
    const variants = new Set(Array.from({ length: 6 }, (_, seed) => {
      const rng = seeded(`visita:${lesson.id}:${seed}`);
      return JSON.stringify(lesson.steps.map((s) => buildStep(s, rng)));
    }));
    return variants.size > 1;
  });
  assert.equal(changing.length, allLessons().length);
});

test('the daily dive is stable for a date and changes across dates', () => {
  const a = dailyDive('2026-05-10', 'piadas');
  assert.deepEqual(a, dailyDive('2026-05-10', 'piadas'));
  const titles = new Set(Array.from({ length: 14 }, (_, i) => JSON.stringify(dailyDive(`2026-05-${10 + i}`, 'tudo').steps)));
  assert.ok(titles.size > 7);
  assert.ok(a.steps.length >= 3, 'warm-up, challenge and pick');
  a.steps.forEach((s, i) => assertStep(s, `daily step ${i}`));
});

test('the endless abyss always produces a playable dive', () => {
  for (let seed = 0; seed < 80; seed += 1) {
    const dive = abyssDive(seeded(seed), ['historias', 'piadas', 'negocios', 'artista', 'tudo'][seed % 5]);
    assert.ok(dive.steps.length >= 2);
    dive.steps.forEach((s, i) => assertStep(s, `abyss ${seed} step ${i}`));
  }
});

test('there are several phone calls to practise', () => {
  assert.ok(SCENARIOS.length >= 4);
  for (const s of SCENARIOS) {
    assert.ok(s.id && s.title && s.scene && s.persona.name && s.persona.face);
    assertDialogue(s, s.id);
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

test('every track starts open, on its own', () => {
  const state = createState();
  for (const track of TRACKS) {
    const [first] = track.zones[0].lessons;
    assert.equal(isUnlocked(state, first.id), true, `${track.id} first lesson`);
    assert.equal(nextLesson(state, track.id).id, first.id);
    assert.equal(trackOfLesson(first.id).id, track.id);
    assert.equal(isUnlocked(state, track.zones[1].lessons[0].id), false, `${track.id} second zone`);
  }
});

test('what a newcomer wants to create decides the trail they start on', () => {
  const state = createState();
  assert.equal(trackForInterest('negocios'), 'negocios');
  assert.equal(trackForInterest('piadas'), 'piadas');
  assert.equal(trackForInterest('artista'), 'artista');
  for (const interest of ['historias', 'tudo', 'qualquer-coisa', undefined]) assert.equal(trackForInterest(interest), 'criatividade', String(interest));
  for (const track of TRACKS) {
    const first = firstLesson(track.id);
    assert.equal(first.id, track.zones[0].lessons[0].id);
    assert.equal(isUnlocked(state, first.id), true);
  }
});

test('every interest the player can pick has challenges to draw from', () => {
  for (const interest of ['historias', 'piadas', 'negocios', 'artista', 'tudo']) {
    const dive = dailyDive('2026-03-03', interest);
    assert.ok(dive.steps.length >= 3, interest);
    assert.ok(abyssDive(seeded(`abyss:${interest}`), interest).steps.length >= 3, interest);
  }
});

test('every step kind has a time estimate', () => {
  for (const kind of KINDS) assert.ok(stepMinutes({ kind }) > 0, kind);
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

test('each new track has its own badge', () => {
  for (const [trackId, badge] of [['negocios', 'negociante'], ['piadas', 'comediante'], ['artista', 'colecionador']]) {
    let state = createState(new Date(2026, 4, 1, 12));
    const unlocked = [];
    for (const lesson of TRACKS.find((t) => t.id === trackId).zones[0].lessons) {
      const r = finishSession(state, { kind: 'lesson', lessonId: lesson.id, technique: lesson.technique, ideas: [], stars: 1 }, new Date(2026, 4, 1, 12));
      state = r.state;
      unlocked.push(...r.rewards.achievements);
    }
    assert.ok(unlocked.includes(badge), `${badge} missing`);
  }
});
