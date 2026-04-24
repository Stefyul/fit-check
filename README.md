# Fit Check — v2

> Check the fit. Drip the trip.

A pre-trip style dossier \u2014 destination intel, cultural context, capsule wardrobe, and moodboards, city by city.

## What's new in v2

- \u2705 **Trip planner** (`/trip/new`) \u2014 pick from 46 curated cities, set dates, add/remove stops
- \u2705 **Landing page** shows your saved sagas (persists in localStorage)
- \u2705 **Style DNA rebalanced** \u2014 now 9 options covering men, women, unisex (added Sporty, Formal, Streetwear)
- \u2705 **Capsule hero section** \u2014 outfit shown layered together with color legend
- \u2705 **Trip-aware city pages** \u2014 routes now reflect the user's actual trip, not hardcoded Japan
- \u2705 **Coming-soon fallback** \u2014 cities without authored content still render gracefully

## Quick start

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Deploy to Vercel

1. Create a free account at [vercel.com](https://vercel.com)
2. Click **Add New \u2192 Project**
3. Either drag this folder into the import window, OR push to a new GitHub repo first and import from there
4. Click **Deploy**. Next.js auto-detected. First build takes ~90 seconds.

## The user flow

```
/                              (landing)
   \u2b07 first-time user
/start                         (6-step profile, persists to localStorage)
   \u2b07 completion
/trip/new                      (trip planner \u2014 cities + dates)
   \u2b07 generate
/trip/[id]/[city]              (city page for each stop)
```

Returning users see their saved sagas on the landing page and can jump into any city or start a new saga.

## What's still not in v2 (planned)

- \u23f3 Real photos \u2014 gradient placeholders throughout (Phase 4: Unsplash curation)
- \u23f3 Full authored content for non-Japan cities (Phase 3)
- \u23f3 Capsule algorithm that reacts to user profile + climate deltas across multi-city trips (Phase 5)
- \u23f3 Scroll animations + page transitions (Phase 6)

## Project structure

```
app/
  layout.tsx              \u2014 Root layout, fonts, metadata
  page.tsx                \u2014 Landing (shows sagas if signed-in)
  globals.css             \u2014 Tailwind + brand utilities
  start/page.tsx          \u2014 Intro flow route
  trip/new/page.tsx       \u2014 Trip planner
  trip/[slug]/[city]/     \u2014 Generated city pages (slug = trip id)

components/
  Wordmark.tsx            \u2014 fit/check wordmark
  TopNav.tsx              \u2014 Nav bar with breadcrumb
  EditorialText.tsx       \u2014 Renders *emphasis* as italic maroon
  WeatherIcon.tsx         \u2014 Inline SVG weather icons
  CapsuleHeroArt.tsx      \u2014 Layered outfit hero (stand-in for real photo)
  TripPlanner.tsx         \u2014 /trip/new UI
  intro/
    IntroFlow.tsx         \u2014 6-step orchestrator
    StepGender.tsx
    StepTraveler.tsx
    StepSkin.tsx
    StepStyle.tsx         \u2014 9 style DNA options
    StepPalette.tsx
    StepModesty.tsx

lib/
  store.ts                \u2014 Zustand store (profile + trips, persisted)
  options.ts              \u2014 Intro flow options
  catalog.ts              \u2014 46 pickable cities (with authored? flag)
  trips.ts                \u2014 Authored city content (Kyoto full, others stubbed)
  tripBuilder.ts          \u2014 Turns user trip + city into render payload
```

## Brand tokens (Tailwind)

| Class              | Hex        | Role                             |
| ------------------ | ---------- | -------------------------------- |
| `bg-cream`         | `#F3EADE`  | Page background                  |
| `bg-cream-warm`    | `#FBF6EE`  | Card / surface                   |
| `bg-blush`         | `#E8C9C4`  | Soft accents, callout boxes      |
| `bg-maroon`        | `#8B3A3A`  | Primary action, selected state   |
| `bg-coffee`        | `#3D2817`  | Dark section, inverted footer    |
| `text-ink`         | `#3D2817`  | Default text                     |

Fonts: `font-display` (Playfair), `font-editorial` (Instrument Serif), `font-sans` (Inter), `font-mono` (DM Mono).

## Testing the flow

1. Fresh visit: land on `/`, click "begin your first saga" \u2192 `/start`
2. Complete 6 steps \u2192 auto-routes to `/trip/new`
3. Pick 2-3 cities, set dates, click "generate my saga"
4. Land on first city page. Scroll through all 6 sections.
5. Click "continue the saga" to move to the next stop.
6. Go back to `/` \u2014 your saga is now listed; click to re-enter at any time.
7. Refresh the page at any point \u2014 your profile and saga persist.

### Testing the Kyoto-complete flow

For the "everything polished" demo, pick at least one city = Kyoto. It has full authored content. Any other city shows authored Japan stubs (names and climate baselines differ) or the "coming soon" fallback (e.g., Paris, Marrakech).
