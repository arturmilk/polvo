import { daysBetween } from './dates.js';

const sum = (list, key) => list.reduce((total, item) => total + (item[key] ?? 0), 0);

export function summarize(sessions) {
  // Fluency and persistence describe a dive; a single save from the workshop is not one.
  const dives = sessions.filter((s) => s.kind !== 'tool');
  const count = dives.length;
  const ideas = sum(sessions, 'ideas');
  const checked = sum(sessions, 'checked');
  return {
    sessions: sessions.length,
    ideas,
    xp: sum(sessions, 'xp'),
    fluency: count ? sum(dives, 'ideas') / count : 0,
    persistence: count ? sum(dives, 'meters') / count : 0,
    flexibility: new Set(sessions.map((s) => s.technique)).size,
    elaboration: ideas ? sum(sessions, 'words') / ideas : 0,
    originality: checked ? sum(sessions, 'original') / checked : null,
  };
}

/** The last seven days against the seven before them (the "ghost rival"). */
export function weekVsLast(sessions, today) {
  const between = (from, to) =>
    sessions.filter((s) => {
      const age = daysBetween(s.day, today);
      return age >= from && age < to;
    });
  return { current: summarize(between(0, 7)), previous: summarize(between(7, 14)) };
}
