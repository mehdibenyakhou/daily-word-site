/** Shuffles a word's letters. The result is never equal to the original word. */
export function scramble(word: string, rng: () => number): string {
  if (new Set(word).size < 2) {
    throw new Error(`Cannot scramble "${word}": needs at least two different letters`);
  }
  const letters = word.split('');
  for (let attempt = 0; attempt < 20; attempt++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    const out = letters.join('');
    if (out !== word) return out;
  }
  // Rare fallback: a one-letter rotation always differs when two letters differ.
  return word.slice(1) + word[0];
}
