// Grading rules for the exercises that are not idea lists. Pure functions, no DOM.
import { starsFor } from './scoring.js';

/** Stars come from ideas made; a lesson with no idea target is graded on accuracy alone. */
export function lessonStars({ count, min, goal, right = 0, total = 0 }) {
  const accuracy = total ? right / total : 1;
  if (!goal) return accuracy >= 0.85 ? 3 : accuracy >= 0.6 ? 2 : 1;
  const stars = Math.max(1, starsFor({ count, min, goal }));
  return accuracy < 0.6 ? Math.max(1, stars - 1) : stars;
}

/** (dream x likelihood) / (delay x effort), each rated 1 to 5, spread over 1 to 100. */
export function valueScore([dream, likelihood, delay, effort]) {
  const value = (dream * likelihood) / (delay * effort);
  const span = Math.log(25);
  return Math.round(((Math.log(value) + span) / (2 * span)) * 99 + 1);
}

export const sumScore = (ratings) =>
  Math.round(((ratings.reduce((a, b) => a + b, 0) - ratings.length) / (ratings.length * 4)) * 100);

/** Index of the criterion to work on next. In the value equation delay and effort count backwards. */
export function weakest(ratings, formula) {
  const good = ratings.map((r, i) => (formula === 'value' && i >= 2 ? 6 - r : r));
  return good.indexOf(Math.min(...good));
}

export function gradeCall(scores) {
  const score = scores.reduce((a, b) => a + b, 0);
  const max = scores.length * 2;
  const ratio = max ? score / max : 0;
  return { score, max, rank: ratio >= 0.9 ? 'mestre' : ratio >= 0.6 ? 'bom' : 'treino' };
}

/** Which blanks are wrong. Inside a group (the two factors of a product) the order does not matter. */
export function wrongBlanks({ answers, groups = [] }, values) {
  const key = (list) => [...list].sort().join('|');
  return answers.flatMap((answer, i) => {
    const group = groups.find((g) => g.includes(i));
    const right = group ? key(group.map((j) => answers[j])) === key(group.map((j) => values[j] ?? '')) : values[i] === answer;
    return right ? [] : [i];
  });
}

export const checkFill = (step, values) => wrongBlanks(step, values).length === 0;

export const tokens = (passage) => passage.trim().split(/\s+/);

/** Classes of the blackout paragraph. The mode must not be a name another component already styles on its own. */
export const blackoutClass = (mode) => `blackout mode-${mode === 'cut' ? 'cut' : 'keep'}`;

/** The words picked out of a passage, in reading order and without punctuation. */
export function keptPhrase(passage, indices) {
  const all = tokens(passage);
  return [...indices]
    .sort((a, b) => a - b)
    .map((i) => all[i].replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean)
    .join(' ');
}
