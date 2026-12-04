import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Easing, Share } from 'react-native';
import { theme } from '../theme';
import type { WordResult } from '../game/scoring';
import { computeScore, buildShareText } from '../game/scoring';

type Props = {
  date: string;
  puzzleNumber: number;
  results: WordResult[];
  streak: number;
  onHome: () => void;
};

function squareColor(r: WordResult): string {
  if (!r.solved) return theme.trayDim;
  return r.hints === 0 ? theme.green : theme.amber;
}

export default function ResultScreen({ date, puzzleNumber, results, streak, onHome }: Props) {
  const finalScore = computeScore(results);

  const titleAnim = useRef(new Animated.Value(0)).current;
  const squareAnims = useRef(results.map(() => new Animated.Value(0))).current;
  const [score, setScore] = useState(0);

  useEffect(() => {
    Animated.timing(titleAnim, { toValue: 1, duration: 500, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }).start();

    Animated.stagger(
      90,
      squareAnims.map((a) =>
        Animated.spring(a, { toValue: 1, friction: 5, tension: 90, useNativeDriver: true }),
      ),
    ).start();

    // Count the score up.
    const start = Date.now();
    const dur = 900;
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / dur);
      setScore(Math.round(finalScore * (1 - Math.pow(1 - t, 3))));
      if (t >= 1) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [titleAnim, squareAnims, finalScore]);

  async function share() {
    try {
      await Share.share({ message: buildShareText(date, results) });
    } catch {
      // user dismissed; nothing to do
    }
  }

  const titleScale = titleAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] });

  return (
    <View style={styles.screen}>
      <View style={styles.center}>
        <Animated.View style={{ opacity: titleAnim, transform: [{ scale: titleScale }], alignItems: 'center' }}>
          <Text style={styles.eyebrow}>PUZZLE #{puzzleNumber} SOLVED</Text>
          <Text style={styles.title}>Nice work!</Text>
        </Animated.View>

        <View style={styles.grid}>
          {results.map((r, i) => {
            const scale = squareAnims[i].interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
            return <Animated.View key={i} style={[styles.square, { backgroundColor: squareColor(r), transform: [{ scale }] }]} />;
          })}
        </View>

        <View style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{score}</Text>
            <Text style={styles.statLabel}>SCORE</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={[styles.statNum, { color: theme.amberInk }]}>{streak}</Text>
            <Text style={styles.statLabel}>DAY STREAK</Text>
          </View>
        </View>

        <Pressable style={styles.share} onPress={share} accessibilityRole="button">
          <Text style={styles.shareText}>Share result</Text>
        </Pressable>
      </View>

      <Pressable style={styles.backBtn} onPress={onHome} accessibilityRole="button">
        <Text style={styles.back}>Back to home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.cream, justifyContent: 'space-between' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 22, paddingHorizontal: 24 },
  eyebrow: { fontSize: 13, letterSpacing: 2, color: theme.muted, fontWeight: '600', marginBottom: 6 },
  title: { fontSize: 44, fontWeight: '700', color: theme.ink },
  grid: { flexDirection: 'row', gap: 10 },
  square: { width: 46, height: 46, borderRadius: 10 },
  statsCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderColor: theme.border, borderWidth: 1,
    borderRadius: 20, paddingVertical: 20, width: 300,
  },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statNum: { fontSize: 30, fontWeight: '700', color: theme.ink },
  statLabel: { fontSize: 12, fontWeight: '600', color: theme.muted, letterSpacing: 0.5 },
  divider: { width: 1, height: 40, backgroundColor: theme.border },
  share: {
    flexDirection: 'row', width: 300, height: 56, backgroundColor: theme.teal, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: theme.teal, shadowOpacity: 0.28, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 4,
  },
  shareText: { color: theme.white, fontSize: 17, fontWeight: '600' },
  backBtn: { alignItems: 'center', paddingBottom: 30 },
  back: { fontSize: 15, fontWeight: '600', color: theme.tealDark, padding: 12 },
});
