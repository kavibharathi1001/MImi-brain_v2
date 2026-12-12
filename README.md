# Mimi Brain — React Native Mobile App (Android & iOS)

This project uses Expo SDK 58. Use Node.js 22.13 or newer.

## Project Structure
- `App.js` — Native bottom-tab shell (`Home`, `3D Studio`, `MBBS Rounds`, `Progress`) with `AsyncStorage` progress sync.
- `src/screens/HomeHubScreen.js` — Native Home Hub with Dr. Ellu, live XP/streak/rounds stats, and 5-organ quick-jump cards.
- `src/screens/StudioWebViewScreen.js` — Offline-bundled 3D WebGL Anatomy Studio + Dr. Ellu's Daily MBBS Rounds with native Haptics & Android hardware Back button support.
- `src/screens/ProfileSettingsScreen.js` — Synced Odyssey metrics & native Haptics toggle.
- `src/data/organs.js` & `src/theme.js` — Shared organ catalog and pure-white medical studio theme.
- `assets/mimi_brain_bundle.js` — Offline-bundled full Mimi Brain studio.
- `app.json` & `eas.json` — Pre-configured for 1-command Android `.APK` builds.

## Run Locally on Android / iOS
```bash
npm install
npx expo start
```

## Build a Direct Downloadable Android `.APK`
```bash
npm install -g eas-cli
eas login
npm run build:apk
```
Rename the generated APK to `mimi-brain.apk` and drop it next to your website's `index.html` to enable automatic 1-click `.APK` downloads!
