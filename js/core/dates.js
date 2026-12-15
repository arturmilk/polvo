const pad = (n) => String(n).padStart(2, '0');
const DAY = 86_400_000;

export function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// UTC arithmetic on the calendar date, so daylight saving never shifts a day.
const toUtc = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export function daysBetween(fromKey, toKey) {
  return Math.round((toUtc(toKey) - toUtc(fromKey)) / DAY);
}

export function addDays(key, n) {
  const d = new Date(toUtc(key) + n * DAY);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
