import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { theme } from '../theme';

type Props = {
  streak: number;
  best: number;
  played: number;
};

function StatCard({ value, label, delay, color }: { value: string; label: string; delay: number; color?: string }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: 1, duration: 500, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [a, delay]);
  const translateY = a.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });
  return (
    <Animated.View style={[styles.card, { opacity: a, transform: [{ translateY }] }]}>
      <Text style={[styles.value, color ? { color } : null]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Animated.View>
  );
}

export default function StatsScreen({ streak, best, played }: Props) {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Your stats</Text>
      <View style={styles.grid}>
        <StatCard value={String(played)} label="Played" delay={0} />
        <StatCard value={String(streak)} label="Current streak" delay={80} color={theme.amberInk} />
        <StatCard value={String(best)} label="Best streak" delay={160} />
        <StatCard value="100%" label="Completed" delay={240} color={theme.teal} />
      </View>
      <Text style={styles.note}>
        Detailed day-by-day history is saved on your device once you keep playing. Nothing leaves your phone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 24, paddingTop: 40 },
  heading: { fontSize: 32, fontWeight: '700', color: theme.ink, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  card: {
    width: '47%', flexGrow: 1, backgroundColor: theme.white, borderColor: theme.border, borderWidth: 1,
    borderRadius: 20, paddingVertical: 24, alignItems: 'center', gap: 4,
  },
  value: { fontSize: 38, fontWeight: '700', color: theme.ink },
  label: { fontSize: 13, fontWeight: '600', color: theme.muted },
  note: { marginTop: 24, fontSize: 13, color: theme.muted, lineHeight: 19 },
});
