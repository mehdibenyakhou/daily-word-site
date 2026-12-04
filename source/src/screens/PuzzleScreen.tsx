import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Easing } from 'react-native';
import { theme } from '../theme';
import type { Puzzle } from '../game/daily';
import type { WordResult } from '../game/scoring';

type Props = {
  puzzle: Puzzle;
  onComplete: (results: WordResult[]) => void;
};

const MAX_HINTS_PER_WORD = 3;

export default function PuzzleScreen({ puzzle, onComplete }: Props) {
  const [wordIndex, setWordIndex] = useState(0);
  const [results, setResults] = useState<WordResult[]>([]);
  const word = puzzle.words[wordIndex];

  // Letters available in the tray, in scrambled order, with a "used" flag.
  const [trayUsed, setTrayUsed] = useState<boolean[]>(() => word.scrambled.split('').map(() => false));
  // The guess so far: indices into the scrambled string, in tap order.
  const [guess, setGuess] = useState<number[]>([]);
  const [hints, setHints] = useState(0);

  // Animations
  const trayAnim = useRef(new Animated.Value(0)).current; // staggered tray entrance
  const shake = useRef(new Animated.Value(0)).current;

  // Reset state + replay entrance whenever the word changes.
  useEffect(() => {
    setTrayUsed(word.scrambled.split('').map(() => false));
    setGuess([]);
    setHints(0);
    trayAnim.setValue(0);
    Animated.timing(trayAnim, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [wordIndex, word.scrambled, trayAnim]);

  const letters = useMemo(() => word.scrambled.split(''), [word.scrambled]);
  const guessStr = guess.map((i) => letters[i]).join('');

  // Size the answer slots so even an 8-letter word fits the screen width.
  const n = word.answer.length;
  const slotGap = n > 6 ? 6 : 10;
  const slotSize = Math.min(50, Math.floor((342 - slotGap * (n - 1)) / n));
  const slotHeight = Math.round(slotSize * 1.16);
  const slotFont = Math.round(slotSize * 0.52);

  function placeTile(trayIdx: number) {
    if (trayUsed[trayIdx] || guess.length >= word.answer.length) return;
    const nextUsed = trayUsed.slice();
    nextUsed[trayIdx] = true;
    const nextGuess = [...guess, trayIdx];
    setTrayUsed(nextUsed);
    setGuess(nextGuess);
    if (nextGuess.length === word.answer.length) {
      checkGuess(nextGuess);
    }
  }

  function deleteLast() {
    if (guess.length === 0) return;
    const last = guess[guess.length - 1];
    const nextUsed = trayUsed.slice();
    nextUsed[last] = false;
    setTrayUsed(nextUsed);
    setGuess(guess.slice(0, -1));
  }

  function useHint() {
    if (hints >= MAX_HINTS_PER_WORD || guess.length >= word.answer.length) return;
    const needed = word.answer[guess.length];
    const trayIdx = letters.findIndex((ch, i) => ch === needed && !trayUsed[i]);
    if (trayIdx === -1) return;
    setHints((h) => h + 1);
    placeTile(trayIdx);
  }

  function checkGuess(g: number[]) {
    const attempt = g.map((i) => letters[i]).join('');
    if (attempt === word.answer) {
      advance(true);
    } else {
      // Wrong: shake, then clear the guess.
      Animated.sequence([
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start(() => {
        setTrayUsed(letters.map(() => false));
        setGuess([]);
      });
    }
  }

  function advance(solved: boolean) {
    const nextResults = [...results, { solved, hints }];
    if (wordIndex + 1 >= puzzle.words.length) {
      onComplete(nextResults);
    } else {
      setResults(nextResults);
      setWordIndex((i) => i + 1);
    }
  }

  const shakeX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Word {wordIndex + 1} of {puzzle.words.length}</Text>
        <View style={styles.hintPill}>
          <Text style={styles.hintPillText}>💡 {MAX_HINTS_PER_WORD - hints} left</Text>
        </View>
      </View>

      <View style={styles.dots}>
        {puzzle.words.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i < wordIndex && styles.dotDone,
              i === wordIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>

      <View style={styles.board}>
        <Text style={styles.prompt}>Unscramble the {word.answer.length}-letter word</Text>

        <Animated.View style={[styles.slots, { gap: slotGap, transform: [{ translateX: shakeX }] }]}>
          {Array.from({ length: word.answer.length }).map((_, i) => {
            const ch = i < guess.length ? letters[guess[i]] : '';
            const active = i === guess.length;
            return (
              <View
                key={i}
                style={[
                  styles.slot,
                  { width: slotSize, height: slotHeight },
                  ch ? styles.slotFilled : active ? styles.slotActive : null,
                ]}
              >
                <Text style={[styles.slotText, { fontSize: slotFont }]}>{ch}</Text>
              </View>
            );
          })}
        </Animated.View>

        <View style={styles.tray}>
          {letters.map((ch, i) => {
            const used = trayUsed[i];
            const translateY = trayAnim.interpolate({ inputRange: [0, 1], outputRange: [12 + i * 2, 0] });
            return (
              <Animated.View key={i} style={{ opacity: trayAnim, transform: [{ translateY }] }}>
                <Pressable
                  onPress={() => placeTile(i)}
                  disabled={used}
                  style={[styles.tile, used && styles.tileUsed]}
                  accessibilityRole="button"
                >
                  <Text style={[styles.tileText, used && styles.tileTextUsed]}>{ch}</Text>
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </View>

      <View style={styles.controls}>
        <View style={styles.row}>
          <Pressable style={styles.secondary} onPress={useHint} accessibilityRole="button">
            <Text style={styles.secondaryText}>💡 Hint</Text>
          </Pressable>
          <Pressable style={styles.delete} onPress={deleteLast} accessibilityRole="button">
            <Text style={styles.secondaryText}>⌫</Text>
          </Pressable>
        </View>
        <Pressable
          style={[styles.check, guessStr.length < word.answer.length && styles.checkDim]}
          onPress={() => guessStr.length === word.answer.length && checkGuess(guess)}
          accessibilityRole="button"
        >
          <Text style={styles.checkText}>Check word</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.cream },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  headerTitle: { fontSize: 15, fontWeight: '700', color: theme.ink },
  hintPill: { backgroundColor: theme.amberBg, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  hintPillText: { color: theme.amberInk, fontWeight: '700', fontSize: 13 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingBottom: 18 },
  dot: { width: 26, height: 6, borderRadius: 3, backgroundColor: theme.border },
  dotDone: { backgroundColor: theme.teal },
  dotActive: { backgroundColor: theme.teal, opacity: 0.5 },
  board: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 26, paddingTop: 12 },
  prompt: { fontSize: 14, color: theme.muted, fontWeight: '500' },
  slots: { flexDirection: 'row', gap: 10 },
  slot: { width: 50, height: 58, borderRadius: 12, backgroundColor: theme.white, borderWidth: 2, borderColor: theme.border, alignItems: 'center', justifyContent: 'center' },
  slotFilled: { borderColor: theme.ink },
  slotActive: { borderColor: theme.teal },
  slotText: { fontSize: 26, fontWeight: '700', color: theme.ink },
  tray: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center', maxWidth: 320 },
  tile: { width: 60, height: 64, borderRadius: 14, backgroundColor: theme.white, borderWidth: 1, borderColor: theme.trayBorder, alignItems: 'center', justifyContent: 'center' },
  tileUsed: { backgroundColor: theme.dimBg, borderColor: theme.dimBg },
  tileText: { fontSize: 28, fontWeight: '700', color: theme.ink },
  tileTextUsed: { color: theme.trayDim },
  controls: { paddingHorizontal: 24, paddingBottom: 28, paddingTop: 16, gap: 12 },
  row: { flexDirection: 'row', gap: 12 },
  secondary: { flex: 1, height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: theme.trayBorder, alignItems: 'center', justifyContent: 'center' },
  delete: { width: 60, height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: theme.trayBorder, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontSize: 15, fontWeight: '600', color: theme.ink },
  check: { height: 56, borderRadius: 16, backgroundColor: theme.teal, alignItems: 'center', justifyContent: 'center' },
  checkDim: { opacity: 0.5 },
  checkText: { color: theme.white, fontSize: 17, fontWeight: '600' },
});
