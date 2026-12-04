import { hashDate, seededRandom } from './random';
import { scramble } from './scramble';

export type PuzzleWord = { answer: string; scrambled: string };
export type Puzzle = { date: string; words: PuzzleWord[] };

const LENGTHS = [4, 5, 6, 7, 8] as const;
const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Builds the puzzle for a local calendar date ("YYYY-MM-DD").
 * Same date and same word list always give the same puzzle, with no network.
 * Changing the word list order or content changes every future puzzle.
 */
export function getPuzzleForDate(date: string, words: readonly string[]): Puzzle {
  if (!DATE_FORMAT.test(date)) {
    throw new Error(`Invalid date "${date}", expected YYYY-MM-DD`);
  }
  const rng = seededRandom(hashDate(date));
  const picked = LENGTHS.map((length) => {
    const candidates = words.filter((w) => w.length === length);
    if (candidates.length === 0) {
      throw new Error(`Word list has no words of length ${length}`);
    }
    const answer = candidates[Math.floor(rng() * candidates.length)];
    return { answer, scrambled: scramble(answer, rng) };
  });
  return { date, words: picked };
}
