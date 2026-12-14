# 🧠 Mimi Brain — Interactive 3D Human Anatomy & Mind-Body Physiology Studio

> **Master the Human Body in Living 3D.**  
> Real-time WebGL 3D organ exploration, mind-body physiology simulations, 60 FPS GPU particle pathways, 330 guided 6-step micro-lessons, ER Diagnostic Mystery cases, and **Dr. Ellu's Daily MBBS Rounds**—built for seamless desktop and mobile learning.

---
#Live
https://sites.google.com/view/mimi-brain-interactive-3d/full-page-embed
## ✨ Key Features

- **5 Living 3D Organs (`🧠 Brain`, `❤️ Heart`, `🫁 Lungs`, `🫘 Kidney`, `👁️ Eye`)**  
  Powered by open-source **Z-Anatomy / BodyParts3D** 3D meshes with dynamic 1024×1024 procedural vascular PBR textures, Color Map / Realistic / X-Ray / Half-Slice / Focus / Dark Lab modes, floating 3D anatomical pins, and graceful multi-part 3D fallbacks (including a 24-layer precision Eye).
- **330 Guided 6-Step Micro-Lessons**  
  Structured active-recall progression across all 5 organs (*90 Brain + 60 Heart + 60 Lungs + 60 Kidney + 60 Eye*): **3D Study → Spatial Pinpoint → Recall → Landmark Match → Myth-Buster → Clinical Synthesis**.
- **4-Part Interactive Bio-Lab Engine**
  1. **Mind-Body Emotion Simulator ("Feel It in 3D")**: Live synchronization across 6 states (*Baseline, Stress / Fight-or-Flight, Deep Focus, Flow State, Joy & Dopamine, 4-7-8 Calm Breathing*) adjusting heart BPM (58–116), breathing rate (6–24 BrPM), pupil reflex, and organ circuits.
  2. **60 FPS GPU Particle Pathways**: `THREE.Points` spline pathways visualizing neural action potentials, oxygenated/deoxygenated blood flow, alveolar O₂/CO₂ exchange, glomerular filtration, and refracted optical light rays.
  3. **4-Layer 3D Peel Dissection**: Smoothly peel outer anatomical shells down to deep internal structures.
  4. **"What If?" Clinical Simulator**: Toggle *Caffeine 200mg*, *24h Sleep Deprivation*, *Blocked LAD Artery*, *Myopia* (live optical focal shift), and *Asthma* to observe real-time physiological adaptation.
- **🐘 Dr. Ellu's Daily MBBS Rounds**  
  7 daily cross-organ clinical scenarios (*Broca's Aphasia, Anterior STEMI, Acute Severe Asthma, Prerenal AKI, Angle-Closure Glaucoma, Neuroglycopenia, Pulmonary Embolism*) featuring animated **Dr. Ellu** coaching, bedside vitals, 1-click 3D Atlas inspection, diagnosis + first-line treatment workflow, **+100 MBBS XP** rewards, and structured **Why · How · Solved** clinical debriefs.
- **🩺 ER Diagnostic Mystery Mode & Shareable Odyssey Card**  
  10 rapid cross-organ clinical detective cases (`+75 XP` each), 8 Odyssey ranks, 12 unlockable badges, and a dynamically rendered **1080×1350 PNG Achievement Poster** with native Web Share support.
- **📱 Cross-Platform Web + Android Mobile App**  
  Pure-white studio showcase website with 1-click live launch, PWA Android Home Screen installation, and a modular **React Native (Expo)** mobile codebase with native bottom tabs, haptics, `AsyncStorage` sync, and one-command Android `.APK` builds.

---

## 🏗️ Repository Structure

```text
mimi-brain/
├── web-deploy/
│   ├── index.html                  # Showcase website (1-click launch + Android download)
│   ├── mimi_brain.html             # Full 5-organ 3D Anatomy Studio + Dr. Ellu MBBS Rounds
│   ├── manifest.json               # Android PWA install manifest
│   ├── sw.js                       # Offline service worker
│   ├── icon-192.png & icon-512.png # App icons
│   └── mimi-brain.apk              # (Optional) Place compiled Android APK here
├── mimi-brain-app/                 # React Native (Expo) Mobile Project
│   ├── App.js                      # Native 4-tab shell + AsyncStorage progress sync
│   ├── app.json                    # Android/iOS package & adaptive icon config
│   ├── eas.json                    # EAS Build profiles (preview = direct .apk)
│   ├── package.json                # Dependencies & build scripts
│   ├── babel.config.js
│   ├── assets/
│   │   ├── mimi_brain_bundle.js    # Offline-bundled Mimi Brain 3D Studio
│   │   ├── icon.png
│   │   ├── adaptive-icon.png
│   │   └── splash-icon.png
│   └── src/
│       ├── theme.js                # Shared pure-white medical studio tokens
│       ├── data/organs.js          # 5-organ catalog & deep-link metadata
│       └── screens/
│           ├── HomeHubScreen.js
│           ├── StudioWebViewScreen.js
│           └── ProfileSettingsScreen.js
└── README.md
```

---

## 🚀 Quick Start

### 1. Run the Website & 3D Studio Locally
Serve the `web-deploy/` folder with any static server:
```bash
cd web-deploy
npx serve .
```
Open `http://localhost:3000` in your browser and click **Start Mimi Brain Now (1-Click)**.

### 2. Run the Mobile App (Android & iOS)
```bash
cd mimi-brain-app
npm install
npx expo start
```
Scan the QR code with **Expo Go** on your phone to test live with native haptics and hardware back-button support.

### 3. Build a Direct Downloadable Android `.APK`
`eas.json` is pre-configured with `"buildType": "apk"` under the `preview` profile (no Android Studio installation required):
```bash
cd mimi-brain-app
npm install -g eas-cli
eas login
npm run build:apk
```
Once EAS completes (~5 minutes):
1. Download the generated `.apk` file.
2. Rename it to **`mimi-brain.apk`**.
3. Place it at **`web-deploy/mimi-brain.apk`**.

Every **Download Android App** button on the website automatically detects `mimi-brain.apk` in the same directory and starts a direct 1-click `.APK` download.

### 4. Deploy the Website (Vercel / Netlify / GitHub Pages)
Deploy the `web-deploy/` directory directly to **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 🛠️ Engineering Highlights

| Layer | Technology & Design |
| :--- | :--- |
| **3D Graphics Engine** | Three.js (WebGL), GLTFLoader + DRACOLoader, 1024×1024 procedural vascular PBR + bump maps, explicit GPU resource disposal |
| **Physiology & Particles** | Real-time `THREE.Points` spline pathways with adaptive Bright/Dark blending, 4-layer non-destructive peel material stack |
| **Mobile & Audio** | `100dvh` safe-area layout, `touch-action: none` WebGL orbit controls, zero-asset Web Audio API synthesizer |
| **Mobile Wrapper** | React Native + Expo SDK 52, `react-native-webview` bidirectional JS bridge, `expo-haptics`, `AsyncStorage` |
| **Social Export** | Client-side 1080×1350 HTML5 Canvas Achievement Poster + Web Share API |

---

## 📚 3D Anatomy & Open-Source Attribution

- **3D Anatomical Geometry**: Powered by open-source **Z-Anatomy** & **BodyParts3D (DBCLS)** datasets (**CC BY-SA 4.0**).
- **Medical Disclaimer**: Mimi Brain and Dr. Ellu's Daily MBBS Rounds are built for educational and study purposes only and do not constitute clinical medical advice.

---

## 📄 License

This project is open for educational and portfolio demonstration. See `LICENSE` or repository terms for distribution details.
