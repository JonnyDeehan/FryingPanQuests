# Frying Pan Quest 🍳

A personal progress tracker for side quests — workouts, guitar and cooking. The name is a nod
to the Witcher 3 quest where you help a lady recover her frying pan.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Any name gets you past the (placeholder) login — there are no
real accounts yet.

## Features

- **Workouts** — build workout plans from an exercise catalogue (optionally filtered by the
  equipment you own), register your weights/plates, and track progressive overload with
  next-weight suggestions and a Highcharts progress chart.
- **Guitar** — mark chords as learned, read up on new ones, find songs you can already play,
  and explore chord progressions by style with learned/unlearned highlighting.
- **Cooking** — track the ingredients in your kitchen and see which meals you can make now,
  and which you could make if you bought a few more things.

## Data

Everything is stored offline in browser localStorage as a single JSON document
(`fryingpan-data`), validated with zod. Use **Export data** / **Import data** on the home page
to back up and restore your configuration. The persistence layer is split into:

- `src/services.ts` — the facade components talk to
- `src/fryingPanOfflineStorage.ts` — the localStorage backend (to be swapped for online
  storage once accounts exist)

## Stack

React 19 + TypeScript, Vite, react-router, styled-components, zod, Highcharts.

## Scripts

| Command           | What it does                  |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start the dev server          |
| `npm run build`   | Typecheck + production build  |
| `npm run lint`    | Run ESLint                    |
| `npm run preview` | Serve the production build    |
