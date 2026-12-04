export type WordResult = { solved: boolean; hints: number };

const POINTS_PER_WORD = 20;
const POINTS_PER_HINT = 5;
const MAX_HINTS_COUNTED = 3;

export function computeScore(results: readonly WordResult[]): number {
  return results.reduce((total, r) => {
    if (!r.solved) return total;
    const hints = Math.min(r.hints, MAX_HINTS_COUNTED);
    return total + POINTS_PER_WORD - POINTS_PER_HINT * hints;
  }, 0);
}

function symbol(r: WordResult): string {
  if (!r.solved) return '⬛';
  return r.hints === 0 ? '🟩' : '🟨';
}

/** Plain text to share. Never contains the answers. */
export function buildShareText(date: string, results: readonly WordResult[]): string {
  return [`Daily Word ${date}`, results.map(symbol).join(''), `Score: ${computeScore(results)}`].join('\n');
}
