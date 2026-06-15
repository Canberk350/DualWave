# VESTEL DualWave

Welcome to the **VESTEL DualWave** project repository. This codebase represents a joint design and software implementation assignment for **ID322 (Industrial Design)** and **CENG318 (Computer Engineering)** (Group 6).

The system integrates a physical-digital synergy interface for the customizable **VESTEL DualWave** headphones and its companion devices.

---

## 📂 Repository Structure

The workspace is organized into **five core directories**, each playing a specific role in the project lifecycle, from documentation to active application codebases and interactive web simulations.

```text
dualWave/
├── 📄 README.md (This file)
├── 📂 docs/                # Project final reports, diagrams, design assets, and screenshots
├── 📂 mobile/              # Cross-platform mobile app built with Expo / React Native
├── 📂 watch/               # Native Android Wear OS smartwatch companion app built in Kotlin
├── 📂 website_mobile/      # Interactive browser-based simulation of the mobile application (React + Vite)
└── 📂 website_watch/       # Interactive browser-based simulation of the smartwatch application (React + Vite + TS)
```

---

## 🔍 Detailed Folder Breakdown

### 1. [docs](file:///c:/Users/CANBERK/Desktop/dualWave/docs)
This directory houses the overall research documents, final project reports, and design assets compiled by the team.

*   **Key Contents:**
    *   **[final_report](file:///c:/Users/CANBERK/Desktop/dualWave/docs/final_report)**: Contains the LaTeX project report (`CENG318 G6 Final Report.tex`), compile helper files, and the compiled PDF version detailing user personas (e.g., *Emre Kaya*), Norman/Nielsen heuristics application, user interaction maps, physical-digital synergy, and workload distributions.
    *   **[html](file:///c:/Users/CANBERK/Desktop/dualWave/docs/html)**: A standalone, interactive HTML presentation showing the interface workflow, registration mockups, and layout structures.
    *   **[screenshoots](file:///c:/Users/CANBERK/Desktop/dualWave/docs/screenshoots)**: Organized screenshot logs charting design progression through various phases (`older_design`, `old_design`, `latest_design`, and `final_design`).

---

### 2. [mobile](file:///c:/Users/CANBERK/Desktop/dualWave/mobile)
A cross-platform smartphone application engineered to act as the primary control center for the DualWave headphones.

*   **Tech Stack:** React Native, Expo (SDK 54), React Navigation, Reanimated, SVG.
*   **Key Features & Screens in [screens](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens):**
    *   **[HomeScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/HomeScreen.js)**: Welcome dashboard displaying status updates and options.
    *   **[DeviceDetailsScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/DeviceDetailsScreen.js)**: Integrates physical-digital synergy by rendering 3D headphone mockups reflecting currently customized meshes, side panels, or accessories.
    *   **[EqualizerScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/EqualizerScreen.js)**: Visual graph interface to modify custom frequencies or select audio presets.
    *   **[NoiseCancellingScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/NoiseCancellingScreen.js)**: Seamless switcher for ANC (Open, Closed, Transparency) and Ambient Aware modes.
    *   **[ButtonSettingsScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/ButtonSettingsScreen.js)**: Customize the headphones' physical button configurations.
    *   **[FindMyDualWaveScreen.js](file:///c:/Users/CANBERK/Desktop/dualWave/mobile/src/screens/FindMyDualWaveScreen.js)**: Integrates location services to track and locate missing headphones.
    *   **Onboarding & Identity**: Includes login, registration, password recovery, and KVKK guidelines compliance screens.

---

### 3. [watch](file:///c:/Users/CANBERK/Desktop/dualWave/watch)
A native Wear OS (Android smartwatch) companion application tailored for swift, on-the-go configurations without taking out the mobile phone.

*   **Tech Stack:** Native Kotlin, Jetpack Compose for Wear OS, Gradle.
*   **Key Screens in [screens](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens):**
    *   **[HomeScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/HomeScreen.kt)**: Entry screen presenting connection status and quick indicators.
    *   **[ModeScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/ModeScreen.kt)**: Switches ANC profiles (ANC, Ambient Aware, Off) right from the wrist.
    *   **[VolumeScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/VolumeScreen.kt)**: Scrollable volume controls.
    *   **[StatisticScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/StatisticScreen.kt)**: Tracks and displays daily audio consumption and health-related decibel exposure stats.
    *   **[LocationScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/LocationScreen.kt)**: Displays quick distance estimation or compass directions to locate the headphones.
    *   **[HistoryScreen.kt](file:///c:/Users/CANBERK/Desktop/dualWave/watch/app/src/main/java/com/example/dualwave/presentation/screens/HistoryScreen.kt)**: Simple history event log showing recent connections or adjustments.

---

### 4. [website_mobile](file:///c:/Users/CANBERK/Desktop/dualWave/website_mobile)
A web-based interactive simulation environment that replicates the mobile app flow for presentation and testing purposes.

*   **Tech Stack:** React 19, Vite, vanilla CSS.
*   **Purpose:** Re-creates the visual flow of the React Native mobile app in a standard web browser, making it accessible on any desktop or mobile browser without setting up Android/iOS simulators.
*   **Screens in [screens](file:///c:/Users/CANBERK/Desktop/dualWave/website_mobile/src/screens):** Duplicates the smartphone layout (Login, Equalizer, ANC settings, Profile screens) wrapped in a mock device layout.

---

### 5. [website_watch](file:///c:/Users/CANBERK/Desktop/dualWave/website_watch)
A web-based interactive simulation of the Wear OS smartwatch app for web showcases.

*   **Tech Stack:** React 19, TypeScript, Vite, vanilla CSS.
*   **Purpose:** Runs a high-fidelity visual simulator of the Wear OS watch face directly in the browser, showing screen navigation (HomeScreen, ModeScreen, VolumeScreen, and LocationScreen) inside a round smartwatch frame.

---

## 🛠 Tech Stack Summary

| Directory | Tech Stack | Main Libraries | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **`docs/`** | LaTeX, HTML5, CSS3 | LaTeX Packages (`hyperref`, `geometry`, etc.) | Project final report & design asset documentation |
| **`mobile/`** | React Native, JavaScript | Expo SDK, React Navigation | Cross-platform Android/iOS smartphone control hub |
| **`watch/`** | Kotlin | Jetpack Compose for Wear OS, Gradle | Native Wear OS smartwatch companion application |
| **`website_mobile/`** | React, Vite | React Icons | Interactive browser-based mobile app simulation |
| **`website_watch/`** | React, TypeScript, Vite | React Router DOM | Interactive browser-based Wear OS watch simulation |

---

## 🚀 Running the Sub-Projects

### Mobile Application ([mobile](file:///c:/Users/CANBERK/Desktop/dualWave/mobile))
To run the Expo app on an emulator or a physical device (via Expo Go):
```bash
cd mobile
npm install
npm run start
# Press 'a' for Android, 'i' for iOS, or 'w' for Web
```

### Smartwatch Application ([watch](file:///c:/Users/CANBERK/Desktop/dualWave/watch))
Import the `watch` directory as a project into Android Studio. Ensure you have a Wear OS emulator configured. Build and run via Android Studio or using Gradle:
```bash
cd watch
./gradlew assembleDebug
```

### Mobile Web Simulation ([website_mobile](file:///c:/Users/CANBERK/Desktop/dualWave/website_mobile))
Run the Vite development server to view the mobile simulation in your browser:
```bash
cd website_mobile
npm install
npm run dev
```

### Watch Web Simulation ([website_watch](file:///c:/Users/CANBERK/Desktop/dualWave/website_watch))
Run the Vite development server to view the watch simulation in your browser:
```bash
cd website_watch
npm install
npm run dev
```

---

## 🎨 Aesthetics & Design Standards
Following the joint Industrial Design and Software constraints, the project integrates a unified theme:
*   **Aesthetic Theme:** Retro Simple / City Life.
*   **Colors:** Strict palette highlighting Vestel's Primary Red (`#E30613`) alongside balanced grayscale glassmorphism backgrounds.
*   **Typography:** Modern, readable 'Outfit' and 'Inter' font families.
*   **Physical-Digital Synergy:** Fully models digital toggles and renders that mirror interchangeable parts (spacer meshes, side panels, charms) designed by the ID team.
