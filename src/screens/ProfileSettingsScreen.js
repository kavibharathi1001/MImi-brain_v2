import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { COLORS } from '../theme';

export default function ProfileSettingsScreen({
  stats,
  hapticsEnabled,
  onToggleHaptics,
}) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <View style={styles.row}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Mimi Brain Mobile</Text>
            <Text style={styles.sub}>v1.0.0 · Offline-Ready 3D Studio</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Synced Learning Progress</Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Total Odyssey XP</Text>
          <Text style={styles.metricVal}>⚡ {stats.xp} XP</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Daily Study Streak</Text>
          <Text style={styles.metricVal}>🔥 {stats.streak} Days</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Dr. Ellu MBBS Rounds</Text>
          <Text style={styles.metricVal}>🐘 {stats.mbbsSolved} / 7</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>ER Diagnostic Cases</Text>
          <Text style={styles.metricVal}>🩺 {stats.erSolved} / 10</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.toggleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heading}>Tactile Native Haptics</Text>
            <Text style={styles.sub}>
              Subtle vibration feedback when tapping buttons and solving rounds.
            </Text>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={onToggleHaptics}
            trackColor={{ false: '#cbd5e1', true: '#7dd3fc' }}
            thumbColor={hapticsEnabled ? COLORS.sky : '#f8fafc'}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.surface },
  content: { padding: 16, gap: 14 },
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.border,
    padding: 16,
    gap: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 56, height: 56, borderRadius: 16 },
  title: { fontSize: 18, fontWeight: '900', color: COLORS.text },
  heading: { fontSize: 14, fontWeight: '900', color: COLORS.text },
  sub: { fontSize: 12, fontWeight: '600', color: COLORS.muted, marginTop: 2 },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  metricLabel: { fontSize: 13, fontWeight: '700', color: COLORS.muted },
  metricVal: { fontSize: 13, fontWeight: '900', color: COLORS.text },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
