import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Pressable } from 'react-native';
import { theme } from '../theme';

function Row({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (v: boolean) => void }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: theme.border, true: theme.teal }}
        thumbColor={theme.white}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Settings</Text>

      <Text style={styles.section}>GAME</Text>
      <View style={styles.group}>
        <Row label="Sound effects" value={sound} onValueChange={setSound} />
        <View style={styles.divider} />
        <Row label="Haptics" value={haptics} onValueChange={setHaptics} />
        <View style={styles.divider} />
        <Row label="Daily reminder" value={notifications} onValueChange={setNotifications} />
      </View>

      <Text style={styles.section}>ABOUT</Text>
      <View style={styles.group}>
        <Pressable style={styles.linkRow} accessibilityRole="button">
          <Text style={styles.rowLabel}>How to play</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
        <View style={styles.divider} />
        <View style={styles.linkRow}>
          <Text style={styles.rowLabel}>Version</Text>
          <Text style={styles.muted}>1.0.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 24, paddingTop: 40 },
  heading: { fontSize: 32, fontWeight: '700', color: theme.ink, marginBottom: 24 },
  section: { fontSize: 12, fontWeight: '700', color: theme.muted, letterSpacing: 1, marginBottom: 10, marginTop: 8 },
  group: { backgroundColor: theme.white, borderColor: theme.border, borderWidth: 1, borderRadius: 18, marginBottom: 20, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 16 },
  linkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 16 },
  rowLabel: { fontSize: 16, color: theme.ink, fontWeight: '500' },
  muted: { fontSize: 15, color: theme.muted },
  chevron: { fontSize: 22, color: theme.muted },
  divider: { height: 1, backgroundColor: theme.border, marginLeft: 18 },
});
