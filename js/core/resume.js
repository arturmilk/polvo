// A lesson left in the middle: what is kept, how it is read back, and whether it still fits the lesson.
// "stepCount" is how many steps the lesson has; "total" is how many questions were asked so far.
// They used to share one name, and the second overwrote the first.

/** What is saved when a lesson is paused. `start` holds the scores as they were when the current step began. */
export function resumeRecord({ lessonId, title, seed, index, stepCount, start, ideas, hats, perfectCall }) {
  return {
    lessonId, title, seed, index, stepCount,
    quizXp: start.quizXp, right: start.right, total: start.total,
    ideas, hats, perfectCall,
  };
}

/** The saved place from its stored text, or null when there is none or it is damaged. */
export function parseResume(raw) {
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    return null;
  }
  const ok = saved
    && typeof saved.lessonId === 'string'
    && Array.isArray(saved.ideas)
    && Number.isInteger(saved.index) && saved.index >= 0
    && Number.isInteger(saved.stepCount) && saved.stepCount > 0;
  return ok ? saved : null;
}

/** A lesson that an update added steps to, or removed some from, cannot be resumed. */
export function fitsLesson(saved, stepCount) {
  return saved.stepCount === stepCount && saved.index < stepCount;
}
