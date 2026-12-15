import { addDays, daysBetween } from './dates.js';

export function applyActivity(streak, today) {
  const { lastDay, count, best, freezes } = streak;
  const gap = lastDay === null ? null : daysBetween(lastDay, today);
  if (gap !== null && gap <= 0) return { streak, extended: false, lost: false, frozenDays: [] };

  const missed = gap === null ? 0 : gap - 1;
  const covered = missed > 0 && missed <= freezes;
  const keeps = gap !== null && (missed === 0 || covered);
  const next = keeps ? count + 1 : 1;
  const frozenDays = covered
    ? Array.from({ length: missed }, (_, i) => addDays(lastDay, i + 1))
    : [];

  return {
    streak: { count: next, best: Math.max(best, next), lastDay: today, freezes: freezes - frozenDays.length },
    extended: true,
    lost: !keeps && count > 0,
    frozenDays,
  };
}

/** What the streak looks like right now, before today's session. */
export function liveStreak({ lastDay, count, freezes }, today) {
  const dead = { count: 0, atRisk: false, buoy: false };
  if (lastDay === null) return dead;
  const gap = daysBetween(lastDay, today);
  if (gap <= 0) return { count, atRisk: false, buoy: false };
  const missed = gap - 1;
  if (missed === 0) return { count, atRisk: true, buoy: false };
  return missed <= freezes ? { count, atRisk: true, buoy: true } : dead;
}
