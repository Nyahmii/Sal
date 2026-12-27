# 🤍 Sal

<p align="center"><img src="src/assets/sal.svg" width="160" alt="Sal, a smiling white flower"></p>

<p align="center"><i>A simple wellness companion in teal, blue, and white flowers, and the sibling of <a href="https://github.com/Nyahmii/Romoo">ROMO</a>.<br>
Everything lives <b>only on your device</b>: no accounts, no tracking, no AI. 🤍</i></p>

<p align="center">
  <img src="docs/screenshots/home.png" width="240" alt="Home screen">
  <img src="docs/screenshots/stats.png" width="240" alt="Stats">
  <img src="docs/screenshots/night.png" width="240" alt="Night theme">
</p>

## ✨ What Sal does

- 🤍 **Daily check-ins**: mood, energy, gratitude. Each one opens a petal on your weekly flower
- 😴 **Sleep**, including interrupted nights
- 🏃 **Movement**: walks, yoga, dance, stretching
- 🎯 **Goals** with nested steps
- 🚿 **Showers**: a small checklist in the daily check-in
- 🪥 **Teeth**: brush twice, floss once, checked off each day
- 💊 **Medications**: flexible schedules and refill tracking
- 🍽️ **Recipes** (optional tab)
- 📈 **Stats**
- 🔐 Optional PIN with Face ID or fingerprint, plus encrypted backups

## 🎨 Themes

Teal, Blue, and Night (dark).

## 🦦 Coming from ROMO?

Sal installs next to ROMO and keeps its own data. To bring yours over, export a backup in ROMO, then choose **Settings → Import Data** in Sal.

## 📱 Install on iPhone (made for iPhone 17)

No Mac or App Store needed:

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Open **Actions → Publish iPhone web app → Run workflow**.
3. On the iPhone, open `https://nyahmii.github.io/Sal/` in **Safari**.
4. Tap **•••**, **Share**, **Add to Home Screen**, and leave **Open as Web App** on.

Sal then opens full screen, works offline, and keeps its data on the phone. This version cannot send medication reminders.

There is also an Xcode project in `ios/` for building a native app, which needs a Mac: `npm install && npm run build && npx cap sync ios && npx cap open ios`.

## 📥 Android

Get the APK from [Releases](https://github.com/Nyahmii/Sal/releases). Pushing a `v*` tag builds one automatically.

## 🛠️ Build It Yourself

**You need:** Node.js 22+, Android Studio (with JDK 21), Git.

```bash
git clone https://github.com/Nyahmii/Sal.git
cd Sal
npm install
npm run build
npx cap sync android
```

**Debug APK (testing only):**
```bash
cd android && ./gradlew assembleDebug
# → android/app/build/outputs/apk/debug/app-debug.apk
```

**Signed release APK (needed for OTA updates):** keep your keystore *outside* the repo and point Gradle at it with environment variables (`SAL_STORE_PW`, `SAL_KEY_PW`), then:
```bash
cd android && ./gradlew assembleRelease
# → android/app/build/outputs/apk/release/app-release.apk
```
⚠️ Always sign releases with the **same keystore** and raise the **versionCode**, or phones won't accept the update.

---

## 💻 Development

```bash
npm run dev      # local dev server
npm run build    # production build
```

---

## 🤝 Contributing

Fork → branch → commit → pull request. Ideas welcome: more diet tags, CSV export, more affirmations. 🤍

## 📝 License

MIT — see [LICENSE](./LICENSE).
