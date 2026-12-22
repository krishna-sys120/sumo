# SUMO — Feelings, Together

A pocket-sized emotional wellness companion. Check in with your heart, talk to Sumo, breathe, doodle, journal, and collect little wins. Built with React, Vite and Tailwind CSS. Everything you write stays in your browser.

---

## Download Our App

<p>
  <a href="https://github.com/krishna-sys120/sumo/releases/latest/download/sumo.apk">
    <img src="https://img.shields.io/badge/Download%20for%20Android-APK-6E1F2E?style=for-the-badge&logo=android&logoColor=white" alt="Download for Android (APK)" />
  </a>
  <a href="https://krishna-sys120.github.io/sumo/download">
    <img src="https://img.shields.io/badge/Open-Download%20Page-7C2439?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open the download page" />
  </a>
  <a href="https://krishna-sys120.github.io/sumo/">
    <img src="https://img.shields.io/badge/Install-PWA-49364F?style=for-the-badge&logo=pwa&logoColor=white" alt="Install the PWA" />
  </a>
</p>

| What you need | Link | Works for |
| --- | --- | --- |
| **Download page** (one link for every device) | [krishna-sys120.github.io/sumo/download](https://krishna-sys120.github.io/sumo/download) | Everyone |
| **Direct Android APK** | [Download sumo.apk](https://github.com/krishna-sys120/sumo/releases/latest/download/sumo.apk) | Android 6 and newer |
| **PWA installation link** | [Open SUMO](https://krishna-sys120.github.io/sumo/) | iPhone, iPad, Android, Windows, Mac, Linux |

No GitHub account is needed to download the app or open the links.

### How to install

- **Android (APK):** Tap **Download for Android (APK)**, open `sumo.apk`, allow installs from your browser if asked, then tap **Install**.
- **iPhone / iPad:** Open [the app](https://krishna-sys120.github.io/sumo/) in Safari, tap **Share**, then **Add to Home Screen**.
- **Windows / Mac / Linux:** Open [the app](https://krishna-sys120.github.io/sumo/) in Chrome or Edge and click the install icon in the address bar.
- **Android (web app, no APK):** Open [the app](https://krishna-sys120.github.io/sumo/) in Chrome and choose **Install app** / **Add to Home screen**.

---

## What is inside

| Room | What it does |
| --- | --- |
| Home | The 3D Sumo portrait with six expressions, plus a way into each room |
| Check-in | Three gentle questions, no numbers or scales |
| Talk to Sumo | A hand-written chat companion with safety replies and real helplines |
| Calm Corner | Breathing bubble, grounding game, comfort cards, doodles, quiet room |
| My Diary | A private diary with moods, prompts and a calendar |
| Little Wins | Tiny wins collected in a jar |
| Download | The install page for APK, iPhone / iPad and desktop |

## PWA and Android app

- `public/manifest.json` — app name, short name, icons, theme colour and colours. Launches in standalone mode.
- `public/sw.js` — service worker. `scripts/build-sw.mjs` fills in the list of built files at build time, so every page and expression image is cached on the first visit and the app opens offline.
- `public/icons/` — 192px, 512px, maskable and Apple touch icons, made from Sumo's 3D render.
- `android/` — a small native Android wrapper around the hosted web app. It builds into `sumo.apk`.
- `.github/workflows/deploy-pages.yml` — builds the PWA and deploys it to GitHub Pages on every push to `main`.
- `.github/workflows/android-apk.yml` — builds the APK on GitHub's servers and attaches `sumo.apk` to the latest GitHub Release. You do not need Android Studio, Java or Node.js on your computer.

### App details

| | |
| --- | --- |
| App name | SUMO — Feelings, Together |
| Short name | SUMO |
| Theme colour | `#FFF8F0` |
| Display mode | standalone |
| Package ID | `app.sumo.companion` |
| Version | 1.0.0 |
| Android support | Android 6.0 (API 23) and newer |

## Run it locally

```bash
bun install
bun run dev     # http://127.0.0.1:5173
bun run build   # checks the character sheet, then builds to dist/
```

Build the APK yourself only if you want to (the GitHub Action does it for you):

```bash
gradle -p android assembleDebug
# result: android/app/build/outputs/apk/debug/app-debug.apk
```

## Character sheet

Sumo's look, voice and rules live in [SUMO_CHARACTER.md](SUMO_CHARACTER.md) and [src/lib/character.js](src/lib/character.js). The build fails if the doc, module, copy and art files drift apart.

## Privacy

- No accounts, no email, no ads, no tracking.
- Diary, check-ins, chats and wins stay in the browser's local storage on your device.
- SUMO is a companion, not a clinician. Crisis support details are available in the app footer.

## Tech stack

React 18 · Vite 6 · React Router 6 · Tailwind CSS 3 · Framer Motion · Lucide icons · GitHub Pages · GitHub Actions · Android WebView
