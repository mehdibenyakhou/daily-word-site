import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { theme } from '../theme';

export type TabKey = 'home' | 'stats' | 'settings';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'stats', label: 'Stats' },
  { key: 'settings', label: 'Settings' },
];

export default function BottomNav({ active, onNavigate }: { active: TabKey; onNavigate: (t: TabKey) => void }) {
  return (
    <View style={styles.nav}>
      {TABS.map((t) => {
        const on = t.key === active;
        return (
          <Pressable
            key={t.key}
            style={styles.item}
            onPress={() => onNavigate(t.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
          >
            <Text style={[styles.label, on && styles.active]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: { flexDirection: 'row', backgroundColor: theme.white, borderTopColor: theme.border, borderTopWidth: 1, paddingBottom: 10 },
  item: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  label: { fontSize: 11, fontWeight: '600', color: theme.muted },
  active: { color: theme.tealDark },
});
