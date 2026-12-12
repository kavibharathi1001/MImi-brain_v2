import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeHubScreen from './src/screens/HomeHubScreen';
import StudioWebViewScreen from './src/screens/StudioWebViewScreen';
import ProfileSettingsScreen from './src/screens/ProfileSettingsScreen';
import { COLORS } from './src/theme';

const STATS_KEY = 'mimi_brain_native_stats_v1';

function MainApp() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'studio' | 'profile'
  const [studioRoute, setStudioRoute] = useState({ view: 'path', organ: 'brain', ts: 0 });
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [stats, setStats] = useState({ xp: 0, streak: 1, mbbsSolved: 0, erSolved: 0 });

  useEffect(() => {
    AsyncStorage.getItem(STATS_KEY)
      .then((raw) => {
        if (raw) setStats((prev) => ({ ...prev, ...JSON.parse(raw) }));
      })
      .catch(() => {});
  }, []);

  const handleSyncStats = (nextStats) => {
    setStats(nextStats);
    AsyncStorage.setItem(STATS_KEY, JSON.stringify(nextStats)).catch(() => {});
  };

  const handleOpenStudio = ({ view, organ }) => {
    setStudioRoute({ view: view || 'path', organ: organ || 'brain', ts: Date.now() });
    setActiveTab('studio');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" backgroundColor="#ffffff" />

      <View style={styles.body}>
        {activeTab === 'home' && (
          <HomeHubScreen stats={stats} onOpenStudio={handleOpenStudio} />
        )}
        {/* Keep StudioWebView mounted once opened so 3D WebGL stays warm & instant */}
        <View style={[styles.studioLayer, activeTab !== 'studio' && styles.hidden]}>
          <StudioWebViewScreen
            targetRoute={studioRoute}
            hapticsEnabled={hapticsEnabled}
            onSyncStats={handleSyncStats}
          />
        </View>
        {activeTab === 'profile' && (
          <ProfileSettingsScreen
            stats={stats}
            hapticsEnabled={hapticsEnabled}
            onToggleHaptics={setHapticsEnabled}
          />
        )}
      </View>

      {/* Native Bottom Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('home')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={[styles.tabText, activeTab === 'home' && styles.tabActive]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('studio')}
        >
          <Text style={styles.tabIcon}>🧠</Text>
          <Text style={[styles.tabText, activeTab === 'studio' && styles.tabActive]}>
            3D Studio
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => handleOpenStudio({ view: 'rounds', organ: 'brain' })}
        >
          <Text style={styles.tabIcon}>🐘</Text>
          <Text style={styles.tabText}>MBBS Rounds</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('profile')}
        >
          <Text style={styles.tabIcon}>🏆</Text>
          <Text style={[styles.tabText, activeTab === 'profile' && styles.tabActive]}>
            Progress
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  body: { flex: 1 },
  studioLayer: { flex: 1 },
  hidden: { display: 'none' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.bg,
    borderTopWidth: 2,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  tabBtn: { flex: 1, alignItems: 'center', gap: 2 },
  tabIcon: { fontSize: 18 },
  tabText: { fontSize: 11, fontWeight: '800', color: COLORS.muted },
  tabActive: { color: COLORS.sky },
});
