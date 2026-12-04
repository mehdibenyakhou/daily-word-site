import { getPuzzleForDate } from '../src/game/daily';
import words from '../src/data/words.json';

describe('getPuzzleForDate', () => {
  it('gives the same puzzle for the same date', () => {
    expect(getPuzzleForDate('2026-12-03', words)).toEqual(getPuzzleForDate('2026-12-03', words));
  });
  it('gives different puzzles on different dates', () => {
    const a = getPuzzleForDate('2026-12-03', words).words.map((w) => w.answer).join();
    const b = getPuzzleForDate('2026-12-04', words).words.map((w) => w.answer).join();
    expect(a).not.toBe(b);
  });
  it('has five words of length 4 to 8 in increasing order', () => {
    const p = getPuzzleForDate('2026-12-03', words);
    expect(p.words.map((w) => w.answer.length)).toEqual([4, 5, 6, 7, 8]);
  });
  it('has no duplicate answers and never shows an answer unscrambled', () => {
    const p = getPuzzleForDate('2026-12-03', words);
    expect(new Set(p.words.map((w) => w.answer)).size).toBe(5);
    p.words.forEach((w) => expect(w.scrambled).not.toBe(w.answer));
  });
  it('rejects a malformed date', () => {
    expect(() => getPuzzleForDate('03/12/2026', words)).toThrow();
  });
  it('throws when the word list lacks a required length', () => {
    expect(() => getPuzzleForDate('2026-12-03', ['moon', 'tiger'])).toThrow();
  });
});

describe('word list', () => {
  it('has no duplicates, only lowercase letters, lengths 4 to 8, and at least 10 words per length', () => {
    expect(new Set(words).size).toBe(words.length);
    words.forEach((w: string) => {
      expect(w).toMatch(/^[a-z]{4,8}$/);
      expect(new Set(w.split('')).size).toBeGreaterThan(1);
    });
    for (let len = 4; len <= 8; len++) {
      expect(words.filter((w: string) => w.length === len).length).toBeGreaterThanOrEqual(10);
    }
  });
});
