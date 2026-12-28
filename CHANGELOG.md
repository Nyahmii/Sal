# Changelog

## 1.4.0

- Shower is now one tap in its own card on Home, next to the Sleep Tracker. Showers already logged are kept
- Removed body wash, hair wash and face wash

## 1.3.0

- Added a shower checklist in the Daily Check-In: shower, body wash, hair wash and face wash. It saves on each tap, and yesterday can be filled in too
- Added showers to Stats (yearly totals and a chart per month) and to History

## 1.2.0

### Added
- Encrypted backups (AES-256), opened with a password you choose
- Fingerprint or face unlock, next to the PIN
- Backup reminders: weekly, monthly or never
- "Undo last restore", available for 7 days

### Changed
- The PIN is stored as a salted hash, not as readable text. An existing PIN keeps working
- Five wrong PINs start a wait, which grows with each further try
- The app locks again after a minute in the background, and keeps a half-written entry
- Backups no longer include the PIN
- Android's cloud backup is turned off for the app, so entries stay on the phone. Moving directly to a new phone still works on Android 12 and newer

### Fixed
- Medications set to "every X days" were missing from Home, Stats and the widget
- The day streak no longer drops to 0 each morning

## 1.1.0

- Removed Tricks
- Added daily brushing (twice) and flossing (once), with history and stats
- Added an installable iPhone version sized for iPhone 17, plus an Xcode project
- Fixed: opening Sleep in History crashed on logs made of sleep blocks, and Stats showed them as 0 hours
- Fixed: the header slid under the status bar while scrolling

## 1.0.0

Sal's first version, based on ROMO 1.10.5.

- New mascot, app icon, splash screens, and name (`com.sal.wellness`)
- Three simple themes in teal and blue, applied to every page, including a dark one
- Weekly white flower that opens a petal with each daily check-in
- Thirty new daily messages
- Imports ROMO backups
- Fixed: the home-screen widget never received data, because its sync was never called and wrote to a different folder than the widget reads
- Fixed: the GitHub build used Node and Java versions too old for Capacitor 8, and tried to add an Android project that already exists
