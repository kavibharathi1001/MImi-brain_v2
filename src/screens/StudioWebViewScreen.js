import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { WebView } from 'react-native-webview';
import { MIMI_BRAIN_HTML } from '../../assets/mimi_brain_bundle';
import { COLORS } from '../theme';

const BRIDGE_SCRIPT = `
  (function() {
    window.MIMI_NATIVE_APP = true;
    document.addEventListener('click', function(e) {
      var btn = e.target && e.target.closest('button');
      if (btn && window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'haptic' }));
      }
    }, true);

    setInterval(function() {
      try {
        if (window.ReactNativeWebView && typeof appState !== 'undefined') {
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'stats',
            xp: appState.xp || 0,
            streak: appState.streak || 1,
            mbbsSolved: appState.mbbsSolvedSet ? appState.mbbsSolvedSet.size : 0,
            erSolved: appState.erSolvedSet ? appState.erSolvedSet.size : 0
          }));
        }
      } catch (_) {}
    }, 2500);
  })();
  true;
`;

export default function StudioWebViewScreen({
  targetRoute,
  hapticsEnabled,
  onSyncStats,
}) {
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Sync Android hardware back button
  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [canGoBack]);

  // Execute deep-link route commands (e.g. switch organ or open MBBS Rounds)
  useEffect(() => {
    if (!loaded || !targetRoute || !webViewRef.current) return;
    const { organ, view } = targetRoute;
    const cmd = `
      try {
        if ('${organ || ''}' && typeof switchOrgan === 'function') switchOrgan('${organ}');
        if ('${view || ''}' && typeof setView === 'function') setView('${view}');
      } catch (_) {}
      true;
    `;
    webViewRef.current.injectJavaScript(cmd);
  }, [loaded, targetRoute]);

  const handleMessage = (event) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'haptic' && hapticsEnabled) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else if (msg.type === 'stats' && onSyncStats) {
        onSyncStats({
          xp: msg.xp || 0,
          streak: msg.streak || 1,
          mbbsSolved: msg.mbbsSolved || 0,
          erSolved: msg.erSolved || 0,
        });
      }
    } catch (_) {}
  };

  return (
    <View style={styles.wrap}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: MIMI_BRAIN_HTML, baseUrl: 'https://mimibrain.app/' }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        mixedContentMode="always"
        setSupportMultipleWindows={false}
        injectedJavaScript={BRIDGE_SCRIPT}
        onMessage={handleMessage}
        onNavigationStateChange={(nav) => setCanGoBack(nav.canGoBack)}
        onLoadEnd={() => setLoaded(true)}
      />
      {!loaded && (
        <View style={styles.loader}>
          <Image
            source={require('../../assets/splash-icon.png')}
            style={styles.loaderImg}
          />
          <Text style={styles.loaderTitle}>Mimi Brain Studio</Text>
          <Text style={styles.loaderSub}>
            Initializing 3D WebGL organs &amp; Dr. Ellu's MBBS Rounds...
          </Text>
          <ActivityIndicator
            size="large"
            color={COLORS.sky}
            style={{ marginTop: 14 }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  webview: { flex: 1, backgroundColor: COLORS.bg },
  loader: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loaderImg: { width: 96, height: 96, borderRadius: 24, marginBottom: 12 },
  loaderTitle: { fontSize: 22, fontWeight: '900', color: COLORS.text },
  loaderSub: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.muted,
    marginTop: 4,
    textAlign: 'center',
  },
});
