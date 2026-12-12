import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../theme';
import { ORGANS_LIST } from '../data/organs';

export default function HomeHubScreen({ stats, onOpenStudio }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Banner */}
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.mascotImg}
          />
          <View style={styles.heroTextWrap}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3D ANATOMY STUDIO</Text>
            </View>
            <Text style={styles.heroTitle}>Mimi Brain</Text>
            <Text style={styles.heroSub}>
              5 Living 3D Organs · 330 Lessons · Dr. Ellu's MBBS Rounds
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>⚡ {stats.xp} XP</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>🔥 {stats.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>🐘 {stats.mbbsSolved}/7</Text>
            <Text style={styles.statLabel}>MBBS Rounds</Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.primaryBtn}
          onPress={() => onOpenStudio({ view: 'path', organ: 'brain' })}
        >
          <Text style={styles.primaryBtnText}>🚀 Launch 3D Anatomy Studio</Text>
        </TouchableOpacity>
      </View>

      {/* Dr. Ellu Daily MBBS Rounds Feature Card */}
      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.roundsCard}
        onPress={() => onOpenStudio({ view: 'rounds', organ: 'brain' })}
      >
        <View style={styles.roundsLeft}>
          <Text style={styles.roundsKicker}>TODAY'S CLINICAL CHALLENGE · +100 XP</Text>
          <Text style={styles.roundsTitle}>🐘 Dr. Ellu's Daily MBBS Rounds</Text>
          <Text style={styles.roundsDesc}>
            Diagnose real patients, pick first-line MBBS treatment, and master Why · How · Solved breakdowns.
          </Text>
        </View>
        <View style={styles.roundsArrow}>
          <Text style={styles.roundsArrowText}>→</Text>
        </View>
      </TouchableOpacity>

      {/* 5 Living Organs Native Quick-Jump Grid */}
      <Text style={styles.sectionTitle}>Explore 5 Living 3D Organs</Text>
      <View style={styles.organList}>
        {ORGANS_LIST.map((org) => (
          <TouchableOpacity
            key={org.key}
            activeOpacity={0.85}
            style={[styles.organCard, { borderColor: COLORS.border }]}
            onPress={() => onOpenStudio({ view: 'atlas', organ: org.key })}
          >
            <View style={[styles.organIconBox, { backgroundColor: org.bg }]}>
              <Text style={styles.organEmoji}>{org.emoji}</Text>
            </View>
            <View style={styles.organMeta}>
              <View style={styles.organHeaderRow}>
                <Text style={styles.organName}>{org.name}</Text>
                <Text style={[styles.organLevels, { color: org.accent }]}>
                  {org.levels}
                </Text>
              </View>
              <Text style={styles.organDesc} numberOfLines={2}>
                {org.desc}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.surface },
  content: { padding: 16, paddingBottom: 28, gap: 14 },
  heroCard: {
    backgroundColor: COLORS.bg,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: COLORS.skyBorder,
    padding: 18,
    gap: 14,
  },
  heroTopRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  mascotImg: {
    width: 68,
    height: 68,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.skyBorder,
  },
  heroTextWrap: { flex: 1 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    marginBottom: 4,
  },
  badgeText: { fontSize: 10, fontWeight: '900', color: '#0369a1' },
  heroTitle: { fontSize: 24, fontWeight: '900', color: COLORS.text },
  heroSub: { fontSize: 12, fontWeight: '600', color: COLORS.muted, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statPill: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statValue: { fontSize: 14, fontWeight: '900', color: COLORS.text },
  statLabel: { fontSize: 10, fontWeight: '700', color: COLORS.muted, marginTop: 2 },
  primaryBtn: {
    backgroundColor: COLORS.emerald,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: COLORS.emeraldDark,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 15, fontWeight: '900' },
  roundsCard: {
    backgroundColor: '#0284c7',
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  roundsLeft: { flex: 1, gap: 4 },
  roundsKicker: { fontSize: 10, fontWeight: '900', color: '#bae6fd' },
  roundsTitle: { fontSize: 17, fontWeight: '900', color: '#ffffff' },
  roundsDesc: { fontSize: 12, fontWeight: '600', color: '#e0f2fe', lineHeight: 17 },
  roundsArrow: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundsArrowText: { color: '#ffffff', fontSize: 18, fontWeight: '900' },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.text,
    marginTop: 4,
  },
  organList: { gap: 10 },
  organCard: {
    backgroundColor: COLORS.bg,
    borderRadius: 20,
    borderWidth: 2,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  organIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  organEmoji: { fontSize: 26 },
  organMeta: { flex: 1, gap: 3 },
  organHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  organName: { fontSize: 15, fontWeight: '900', color: COLORS.text },
  organLevels: { fontSize: 11, fontWeight: '800' },
  organDesc: { fontSize: 12, fontWeight: '600', color: COLORS.muted, lineHeight: 16 },
});
