const STOPWORDS = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das',
  'e', 'em', 'no', 'na', 'nos', 'nas', 'para', 'pra', 'pro', 'por', 'com', 'que', 'se',
]);

export function normalize(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export const words = (text) => normalize(text).split(' ').filter(Boolean);
export const wordCount = (text) => words(text).length;

function contentWords(text) {
  const all = words(text);
  const meaningful = all.filter((w) => !STOPWORDS.has(w));
  return meaningful.length ? meaningful : all;
}

function sameIdea(a, b) {
  const x = new Set(contentWords(a));
  const y = new Set(contentWords(b));
  let shared = 0;
  for (const w of x) if (y.has(w)) shared += 1;
  return shared / (x.size + y.size - shared) >= 0.85;
}

function isNoise(letters) {
  if (/^(.)\1{2,}$/.test(letters)) return true;
  return letters.length >= 3 && !/[aeiouy0-9]/.test(letters);
}

export function checkIdea(text, previous = []) {
  const letters = normalize(text).replaceAll(' ', '');
  if (letters.length < 2) return { ok: false, reason: 'curta' };
  if (isNoise(letters)) return { ok: false, reason: 'ruido' };
  if (previous.some((p) => sameIdea(text, p))) return { ok: false, reason: 'repetida' };
  return { ok: true };
}

const matches = (a, b) => a === b || a === `${b}s` || b === `${a}s`;

/** True when the idea contains every meaningful word of one of the obvious answers. */
export function isCommon(text, common = []) {
  const tokens = contentWords(text);
  return common.some((phrase) =>
    contentWords(phrase).every((w) => tokens.some((t) => matches(t, w))),
  );
}
