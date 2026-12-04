import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '../theme';
import HomeScreen from './HomeScreen';
import StatsScreen from './StatsScreen';
import SettingsScreen from './SettingsScreen';
import BottomNav, { TabKey } from './BottomNav';

type Props = {
  dateLabel: string;
  puzzleNumber: number;
  streak: number;
  best: number;
  onPlay: () => void;
};

export default function MainTabs({ dateLabel, puzzleNumber, streak, best, onPlay }: Props) {
  const [tab, setTab] = useState<TabKey>('home');

  return (
    <View style={styles.root}>
      <View style={styles.body}>
        {tab === 'home' && (
          <HomeScreen dateLabel={dateLabel} puzzleNumber={puzzleNumber} streak={streak} best={best} onPlay={onPlay} />
        )}
        {tab === 'stats' && <StatsScreen streak={streak} best={best} played={Math.max(streak, best)} />}
        {tab === 'settings' && <SettingsScreen />}
      </View>
      <BottomNav active={tab} onNavigate={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.cream, justifyContent: 'space-between' },
  body: { flex: 1 },
});
