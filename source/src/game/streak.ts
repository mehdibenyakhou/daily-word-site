export type StreakState = { current: number; best: number; lastPlayed: string | null };

const DAY_MS = 86_400_000;

function toUtcDay(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Whole calendar days from a to b. Uses UTC so daylight-saving never matters. */
export function daysBetween(a: string, b: string): number {
  return Math.round((toUtcDay(b) - toUtcDay(a)) / DAY_MS);
}

/** Records that the player finished a puzzle on `today` (a local YYYY-MM-DD date). */
export function recordPlay(state: StreakState, today: string): StreakState {
  if (state.lastPlayed === null) {
    return { current: 1, best: Math.max(state.best, 1), lastPlayed: today };
  }
  const gap = daysBetween(state.lastPlayed, today);
  if (gap <= 0) return state; // same day, or the clock went backwards
  const current = gap === 1 ? state.current + 1 : 1;
  return { current, best: Math.max(state.best, current), lastPlayed: today };
}

/** The streak to show: it is still alive if the player played today or yesterday. */
export function displayStreak(state: StreakState, today: string): number {
  if (state.lastPlayed === null) return 0;
  return daysBetween(state.lastPlayed, today) <= 1 ? state.current : 0;
}
