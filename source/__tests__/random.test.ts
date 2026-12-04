import { hashDate, seededRandom } from '../src/game/random';

describe('hashDate', () => {
  it('is stable for the same date', () => {
    expect(hashDate('2026-12-03')).toBe(hashDate('2026-12-03'));
  });
  it('differs for different dates', () => {
    expect(hashDate('2026-12-03')).not.toBe(hashDate('2026-12-04'));
  });
  it('returns an unsigned 32-bit integer', () => {
    const h = hashDate('2026-12-03');
    expect(Number.isInteger(h)).toBe(true);
    expect(h).toBeGreaterThanOrEqual(0);
    expect(h).toBeLessThanOrEqual(0xffffffff);
  });
});

describe('seededRandom', () => {
  it('gives the same sequence for the same seed', () => {
    const a = seededRandom(42);
    const b = seededRandom(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('gives different sequences for different seeds', () => {
    expect(seededRandom(1)()).not.toBe(seededRandom(2)());
  });
  it('stays within [0, 1)', () => {
    const r = seededRandom(7);
    for (let i = 0; i < 1000; i++) {
      const v = r();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});
