import { scramble } from '../src/game/scramble';
import { seededRandom } from '../src/game/random';

const sorted = (s: string) => s.split('').sort().join('');

describe('scramble', () => {
  it('is deterministic for the same seed', () => {
    expect(scramble('garden', seededRandom(5))).toBe(scramble('garden', seededRandom(5)));
  });
  it('is a permutation of the word', () => {
    for (let seed = 0; seed < 200; seed++) {
      const out = scramble('lantern', seededRandom(seed));
      expect(sorted(out)).toBe(sorted('lantern'));
    }
  });
  it('never returns the original word', () => {
    for (let seed = 0; seed < 500; seed++) {
      expect(scramble('moon', seededRandom(seed))).not.toBe('moon');
    }
  });
  it('throws when no different arrangement exists', () => {
    expect(() => scramble('aaaa', seededRandom(1))).toThrow();
  });
});
