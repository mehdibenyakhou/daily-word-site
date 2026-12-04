# Daily Word — run on your phone & deploy to the stores

This is a single Expo (React Native) codebase that runs on **both iOS and Android**.
Everything below runs on your own computer — a cloud session cannot build native apps.

## 0. One-time setup on your machine
- Install Node.js 20+ (https://nodejs.org)
- In this folder, run:
  ```
  npm install
  ```

## 1. Run it on your real phone right now (no build, ~2 minutes)
This is the fastest way to "run the app".
1. On your phone, install **Expo Go** (App Store / Google Play).
2. On your computer, in this folder:
   ```
   npx expo start
   ```
3. Scan the QR code it prints:
   - iPhone: scan with the Camera app.
   - Android: scan from inside the Expo Go app.
The app opens on your phone and plays today's real puzzle. Edits reload live.

## 2. Build installable apps (store-ready) with EAS
`eas.json` is already configured. You need a free Expo account.
```
npm install -g eas-cli
eas login
eas build:configure        # links the project to your Expo account
```
Then:
- **Android test build (APK you can sideload):**
  ```
  eas build -p android --profile preview
  ```
- **iOS simulator build / internal test:**
  ```
  eas build -p ios --profile preview
  ```
- **Production builds for the stores:**
  ```
  eas build -p android --profile production
  eas build -p ios --profile production
  ```
EAS builds run in Expo's cloud and give you a download link when done.

## 3. Submit to the App Store / Google Play
Requires developer accounts: Apple Developer ($99/yr) and Google Play ($25 once).
Set `ios.bundleIdentifier` and `android.package` in `app.json` to your own reverse-domain
ID first (currently `com.yourcompany.dailyword`). Then:
```
eas submit -p android --latest
eas submit -p ios --latest
```
Follow the prompts to connect your store credentials.

## Notes
- The three screens (Home, Puzzle, Result) are animated and wired to the game logic in `src/game/`.
- Not yet done (planned): saving progress/streaks between launches, and ads. See SPEC.md / PLAN.md.
- The app name "Daily Word" is a placeholder — likely taken in the stores. Pick your own before submitting.
