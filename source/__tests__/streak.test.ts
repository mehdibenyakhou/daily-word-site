import { recordPlay, displayStreak, daysBetween, StreakState } from '../src/game/streak';

const empty: StreakState = { current: 0, best: 0, lastPlayed: null };

describe('daysBetween', () => {
  it('counts calendar days, including month, year and leap-day boundaries', () => {
    expect(daysBetween('2026-12-03', '2026-12-04')).toBe(1);
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1);
    expect(daysBetween('2028-02-28', '2028-03-01')).toBe(2);
  });
  it('is not affected by daylight-saving changes', () => {
    expect(daysBetween('2026-03-28', '2026-03-29')).toBe(1);
    expect(daysBetween('2026-10-24', '2026-10-25')).toBe(1);
  });
  it('is negative when going backwards', () => {
    expect(daysBetween('2026-12-04', '2026-12-03')).toBe(-1);
  });
});

describe('recordPlay', () => {
  it('starts a streak at 1', () => {
    expect(recordPlay(empty, '2026-12-03')).toEqual({ current: 1, best: 1, lastPlayed: '2026-12-03' });
  });
  it('extends the streak on consecutive days', () => {
    const s = recordPlay(recordPlay(empty, '2026-12-03'), '2026-12-04');
    expect(s).toEqual({ current: 2, best: 2, lastPlayed: '2026-12-04' });
  });
  it('does not count twice on the same day', () => {
    const once = recordPlay(empty, '2026-12-03');
    expect(recordPlay(once, '2026-12-03')).toEqual(once);
  });
  it('resets to 1 after a missed day but keeps the best', () => {
    const s = recordPlay({ current: 5, best: 5, lastPlayed: '2026-12-01' }, '2026-12-03');
    expect(s).toEqual({ current: 1, best: 5, lastPlayed: '2026-12-03' });
  });
  it('ignores a clock set backwards', () => {
    const s: StreakState = { current: 3, best: 3, lastPlayed: '2026-12-05' };
    expect(recordPlay(s, '2026-12-01')).toEqual(s);
  });
});

describe('displayStreak', () => {
  const s: StreakState = { current: 4, best: 6, lastPlayed: '2026-12-03' };
  it('shows the streak on the day played and the next day', () => {
    expect(displayStreak(s, '2026-12-03')).toBe(4);
    expect(displayStreak(s, '2026-12-04')).toBe(4);
  });
  it('shows 0 once a day has been missed', () => {
    expect(displayStreak(s, '2026-12-05')).toBe(0);
  });
  it('shows 0 for a player who never played', () => {
    expect(displayStreak(empty, '2026-12-03')).toBe(0);
  });
});
