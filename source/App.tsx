import React, { useMemo, useRef, useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Animated, StatusBar } from 'react-native';
import { theme } from './src/theme';
import words from './src/data/words.json';
import { getPuzzleForDate } from './src/game/daily';
import { recordPlay, displayStreak, StreakState } from './src/game/streak';
import type { WordResult } from './src/game/scoring';
import MainTabs from './src/screens/MainTabs';
import PuzzleScreen from './src/screens/PuzzleScreen';
import ResultScreen from './src/screens/ResultScreen';

type Screen = 'home' | 'play' | 'result';

const EPOCH = Date.UTC(2026, 0, 1);
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

function localDate(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function App() {
  const today = useMemo(() => localDate(), []);
  const now = useMemo(() => new Date(), []);
  const puzzle = useMemo(() => getPuzzleForDate(today, words), [today]);

  const puzzleNumber = useMemo(() => {
    const [y, m, d] = today.split('-').map(Number);
    return Math.round((Date.UTC(y, m - 1, d) - EPOCH) / 86_400_000) + 1;
  }, [today]);

  const dateLabel = `${DAYS[now.getDay()]} · ${MONTHS[now.getMonth()]} ${now.getDate()}`;

  // Streak state (in-memory for now; persistence is Phase 2).
  const yesterday = useMemo(() => localDate(new Date(Date.now() - 86_400_000)), []);
  const [streak, setStreak] = useState<StreakState>({ current: 4, best: 6, lastPlayed: yesterday });

  const [screen, setScreen] = useState<Screen>('home');
  const [results, setResults] = useState<WordResult[]>([]);

  // Cross-fade between screens.
  const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [screen, fade]);

  function handleComplete(r: WordResult[]) {
    setResults(r);
    setStreak((s) => recordPlay(s, today));
    setScreen('result');
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Animated.View style={[styles.flex, { opacity: fade }]}>
        {screen === 'home' && (
          <MainTabs
            dateLabel={dateLabel}
            puzzleNumber={puzzleNumber}
            streak={displayStreak(streak, today)}
            best={streak.best}
            onPlay={() => setScreen('play')}
          />
        )}
        {screen === 'play' && <PuzzleScreen puzzle={puzzle} onComplete={handleComplete} />}
        {screen === 'result' && (
          <ResultScreen
            date={today}
            puzzleNumber={puzzleNumber}
            results={results}
            streak={streak.current}
            onHome={() => setScreen('home')}
          />
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.cream },
  flex: { flex: 1 },
});
