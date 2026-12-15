import { wordCount } from './text.js';

// The deeper the dive (more ideas in one exercise), the more each idea is worth.
export const ZONES = [
  { id: 'superficie', name: 'Superfície', from: 1, mult: 1, step: 10 },
  { id: 'recife', name: 'Recife', from: 4, mult: 1.5, step: 20 },
  { id: 'mar', name: 'Mar aberto', from: 7, mult: 2, step: 30 },
  { id: 'abismo', name: 'Abismo', from: 11, mult: 3, step: 50 },
];

export const zoneFor = (position) => ZONES.findLast((z) => position >= z.from) ?? ZONES[0];

export function metersFor(count) {
  let meters = 0;
  for (let i = 1; i <= count; i += 1) meters += zoneFor(i).step;
  return meters;
}

/** `common`: true = obvious answer, false = checked and original, null = cannot tell. */
export function scoreIdea({ text, position, common = null, constraintMet = false }) {
  const zone = zoneFor(position);
  const parts = {
    base: Math.round(10 * zone.mult),
    detail: wordCount(text) >= 6 ? 3 : 0,
    original: common === false ? 5 : 0,
    rule: constraintMet ? 5 : 0,
  };
  return { xp: parts.base + parts.detail + parts.original + parts.rule, zone, parts };
}

/** The top bar counter: progress while the goal is open, then just the XP ("228/60" reads like a bug). */
export function goalStatus(xp, goal) {
  const done = xp >= goal;
  return done
    ? { text: `${xp} XP`, done, label: `Meta batida: ${xp} XP hoje` }
    : { text: `${xp}/${goal}`, done, label: `${xp} de ${goal} XP hoje` };
}

export function starsFor({ count, min, goal }) {
  if (count < min) return 0;
  if (count >= Math.ceil(goal * 1.5)) return 3;
  return count >= goal ? 2 : 1;
}
