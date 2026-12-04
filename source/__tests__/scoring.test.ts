import { computeScore, buildShareText, WordResult } from '../src/game/scoring';

const perfect: WordResult[] = Array(5).fill({ solved: true, hints: 0 });

describe('computeScore', () => {
  it('gives 100 for a perfect game', () => {
    expect(computeScore(perfect)).toBe(100);
  });
  it('lowers the score for each hint, up to 3 per word', () => {
    expect(computeScore([{ solved: true, hints: 1 }, ...perfect.slice(1)])).toBe(95);
    expect(computeScore([{ solved: true, hints: 9 }, ...perfect.slice(1)])).toBe(85);
  });
  it('gives nothing for unsolved words', () => {
    expect(computeScore([{ solved: false, hints: 0 }, ...perfect.slice(1)])).toBe(80);
  });
});

describe('buildShareText', () => {
  const results: WordResult[] = [
    { solved: true, hints: 0 },
    { solved: true, hints: 2 },
    { solved: false, hints: 1 },
    { solved: true, hints: 0 },
    { solved: true, hints: 0 },
  ];
  it('contains the date, one symbol per word and the score', () => {
    const t = buildShareText('2026-12-03', results);
    expect(t).toContain('2026-12-03');
    expect(t).toContain('🟩🟨⬛🟩🟩');
    expect(t).toContain(`Score: ${computeScore(results)}`);
  });
  it('never contains an answer word', () => {
    const t = buildShareText('2026-12-03', results);
    expect(t).not.toMatch(/[a-z]{4,}\b.*[a-z]{4,}\b.*answer/i);
    expect(t.toLowerCase()).not.toContain('answer');
  });
});
