# Changelog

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
