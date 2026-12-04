# Daily Word

**One word puzzle. Every day.** Unscramble five words, build your streak, and share your result — a calm two-minute daily ritual that plays offline, with no account needed.

**▶️ Live demo:** https://merry-alfajores-6d8492.netlify.app/

<p align="center">
  <img src="screenshots/home.png" width="23%" alt="Home screen" />
  <img src="screenshots/puzzle.png" width="23%" alt="Puzzle screen" />
  <img src="screenshots/stats.png" width="23%" alt="Stats screen" />
  <img src="screenshots/result.png" width="23%" alt="Result screen" />
</p>

---

## What it is

A daily word game in the spirit of the "one puzzle a day" genre. Each day everyone gets the **same five scrambled words**, growing from four letters up to eight. Solve them, keep your streak alive, and share a spoiler-free emoji grid.

This repository hosts the **web build** (what the live demo runs). The same codebase also builds native **iOS and Android** apps through Expo.

## Features

- **A fresh puzzle every day** — the date seeds the puzzle, so every player sees the same words with no server required.
- **Plays fully offline** — nothing to log into, nothing sent anywhere.
- **Streaks** — come back each day to keep the flame; miss a day and it resets.
- **Shareable result** — a 🟩🟨 emoji grid that never spoils the answers.
- **Animated throughout** — tiles pop in, wrong answers shake, the score counts up.
- **Home / Stats / Settings** tabs.

## How it works

1. **Unscramble** — tap the scrambled letters into the answer slots.
2. **Build your streak** — finish the daily set to extend your streak.
3. **Share** — post your emoji grid and challenge friends.

The puzzle is deterministic: `getPuzzleForDate(date)` hashes the calendar date into a seed, so the word selection and scramble are identical for everyone on a given day, entirely client-side.

## Tech

- **React Native + Expo** (TypeScript) — one codebase for iOS, Android, and web.
- **Pure game logic** in `src/game/` (seeded RNG, daily puzzle, scramble, scoring, streaks) with a Jest test suite.
- **No backend** — progress and streaks live on the device.

## Run it locally

The full Expo source lives in [`source/`](source/):

```bash
cd source
npm install
npx expo start      # scan the QR with Expo Go to play on your phone
npm test            # run the game-logic test suite
npx expo export --platform web   # rebuild the static web version
```

## Deploy

The web build is a static site (`index.html` + `app/`). It's hosted on **Netlify**; any static host works. Drag the folder onto [Netlify Drop](https://app.netlify.com/drop), or connect this repo to Netlify for automatic deploys on every push.

## Project layout

```
index.html         Landing page (the deployed homepage)
app/               The playable web app — Expo web export
screenshots/       README images
source/            Full Expo (React Native) source
  App.tsx          App entry + screen routing
  src/game/        Pure, tested game logic (RNG, daily puzzle, scramble, scoring, streaks)
  src/screens/     Home, Puzzle, Result, Stats, Settings
  __tests__/       Jest test suite
```

The deployed site at the repo root is generated from `source/` via `npx expo export --platform web`.

## License

MIT — do what you like, no warranty.
