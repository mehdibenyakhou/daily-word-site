import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Easing } from 'react-native';
import { theme } from '../theme';

type Props = {
  dateLabel: string;
  puzzleNumber: number;
  streak: number;
  best: number;
  onPlay: () => void;
};

export default function HomeScreen({ dateLabel, puzzleNumber, streak, best, onPlay }: Props) {
  const enter = useRef(new Animated.Value(0)).current;
  const flame = useRef(new Animated.Value(0)).current;
  const press = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(enter, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(flame, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(flame, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    ).start();
  }, [enter, flame]);

  const translateY = enter.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });
  const flameScale = flame.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] });

  return (
    <Animated.View style={[styles.hero, { opacity: enter, transform: [{ translateY }] }]}>
      <Text style={styles.date}>{dateLabel}</Text>
      <Text style={styles.title}>Daily Word</Text>
      <Text style={styles.sub}>Puzzle #{puzzleNumber} · 5 words</Text>

      <View style={styles.card}>
        <Animated.View style={[styles.flameChip, { transform: [{ scale: flameScale }] }]}>
          <Text style={styles.flameGlyph}>🔥</Text>
        </Animated.View>
        <View>
          <Text style={styles.streakBig}>{streak}-day streak</Text>
          <Text style={styles.streakSmall}>Personal best · {best} days</Text>
        </View>
      </View>

      <Animated.View style={{ transform: [{ scale: press }], width: '100%', alignItems: 'center' }}>
        <Pressable
          style={styles.cta}
          onPressIn={() => Animated.spring(press, { toValue: 0.96, useNativeDriver: true }).start()}
          onPressOut={() => Animated.spring(press, { toValue: 1, friction: 4, useNativeDriver: true }).start()}
          onPress={onPlay}
          accessibilityRole="button"
        >
          <Text style={styles.ctaText}>Play today's puzzle</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 10 },
  date: { fontSize: 13, letterSpacing: 2, color: theme.muted, fontWeight: '600' },
  title: { fontSize: 50, fontWeight: '700', color: theme.ink },
  sub: { fontSize: 15, color: theme.muted, marginBottom: 20 },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: theme.white,
    borderColor: theme.border, borderWidth: 1, borderRadius: 20, padding: 18, width: 300, marginBottom: 6,
  },
  flameChip: { width: 46, height: 46, borderRadius: 13, backgroundColor: theme.amberBg, alignItems: 'center', justifyContent: 'center' },
  flameGlyph: { fontSize: 22 },
  streakBig: { fontSize: 18, fontWeight: '700', color: theme.ink },
  streakSmall: { fontSize: 13, color: theme.muted },
  cta: {
    width: 300, height: 58, backgroundColor: theme.teal, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', marginTop: 14,
    shadowColor: theme.teal, shadowOpacity: 0.28, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 4,
  },
  ctaText: { color: theme.white, fontSize: 18, fontWeight: '600' },
});
