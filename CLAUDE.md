# Booking System Web

React + TypeScript frontend for a room booking management system. It is a
learning project: the goal is practical experience with modern React,
application architecture, REST API integration, testing and frontend best
practices. See `README.md` for the roadmap.

The backend is a separate repo (Node.js + Express + TypeScript):
https://github.com/rajmunddezsi/booking-system-api

## Commands

- `npm run dev`: Vite dev server; `/api` is proxied to `http://localhost:3000`
- `npm run build`: `tsc -b && vite build`
- `npm run lint`: ESLint
- `npm run preview`: serve the production build (uses the same `/api` proxy)

There is no test setup yet. Before finishing a change, run `npx tsc -b`,
`npx eslint src` and `npx vite build`.

## Tech stack

- React 19, TypeScript ~6 (`noUnusedLocals`, `noUnusedParameters` on), Vite 8
- React Router 8, declarative mode: `<BrowserRouter>` in `main.tsx`,
  `<Routes>` in `App.tsx`. Import from `"react-router"`, not `react-router-dom`.
- Styling: CSS Modules (`*.module.css`) plus global design tokens in
  `src/index.css`. No CSS framework, no UI library, no icon package.
- Font: Inter, loaded from Google Fonts via `<link>` in `index.html`.

## Project structure

```
src/
├── main.tsx              # entry: BrowserRouter + global index.css import
├── App.tsx               # app shell (Sidebar + Navigation + <main>) and all routes
├── index.css             # design tokens (CSS variables) + base element styles
├── components/           # shared, feature-agnostic UI
│   ├── BackLink/         # pill link with a back arrow (props: to, children)
│   ├── Icon/Icon.tsx     # hand-written inline SVG icons (BaseIcon wrapper)
│   ├── Navigation/       # top bar: pill nav links + today's date
│   ├── PageHeader/       # page title + optional subtitle + optional aside element
│   ├── Sidebar/          # left icon nav (hidden ≤ 768px)
│   └── StatusMessage/    # loading / error / empty state box (prop: variant)
├── features/
│   └── rooms/
│       ├── rooms.api.ts    # fetch functions for the rooms API
│       ├── rooms.types.ts  # Room + API response types
│       ├── rooms.utils.ts  # pure helpers, e.g. getCapacityStats(rooms)
│       ├── hooks/          # useRooms (list), useRoom (one room)
│       └── components/     # room-specific UI:
│                           #   list:   RoomsSummary, RoomsTable (+ RoomsTableRow)
│                           #   detail: RoomHeader, RoomStats, RoomSeats
└── pages/                # route-level components, one CSS module each
    ├── HomePage.tsx, NotFoundPage.tsx  # share pages.module.css
    ├── RoomsPage.tsx                   # list of rooms, composes room components
    └── RoomsDetailPage.tsx             # single room view, composes room components
```

- **features/** holds everything specific to one domain: API calls, types,
  data hooks (`hooks/`) and domain UI (`components/`). **components/** holds
  shared UI that knows nothing about a feature. **pages/** holds thin route
  components that read params and compose feature components.
- Every component lives in its own folder, `Name/Name.tsx` plus `Name.module.css`.

## Routes

| Path             | Component         |
| ---------------- | ----------------- |
| `/`              | `HomePage`        |
| `/rooms`         | `RoomsPage`       |
| `/rooms/:roomId` | `RoomsDetailPage` |
| `*`              | `NotFoundPage`    |

Nav links to `/rooms` use `end={false}`, so "Rooms" stays active on detail pages.

## Backend API

Responses are wrapped in `{ data: ... }`; errors look like
`{ error: { code, message } }`.

| Method | Endpoint         | Response                     | Client function                 |
| ------ | ---------------- | ---------------------------- | ------------------------------- |
| GET    | `/api/rooms`     | `{ data: Room[] }`           | `getRooms(signal)`              |
| GET    | `/api/rooms/:id` | `{ data: Room }`, 404 if none | `getRoomById(roomId, signal)` |

A missing room returns 404 with `code: "ROOM_NOT_FOUND"`.
`Room = { id: string; name: string; capacity: number }`, with ids like `room-101`.

## Coding conventions

- Named exports for components (`export function RoomsPage()`); only `App` is a
  default export.
- API functions are `export const fn = async (..., signal: AbortSignal)`. They use
  relative `/api/...` URLs, throw `new Error("...")` when the response is not ok,
  and return `json.data`. Use `encodeURIComponent` for path params.
- Typed response wrappers live in `*.types.ts` (`RoomResponse`, `RoomDetailResponse`).
  Use `import type` for types.
- Data loading pattern, with no data library yet:
  - Keep `useState` for data, `isLoading` (initially `true`) and `error`.
  - In `useEffect`, create an `AbortController` and run an inner `async loadData()`.
  - Check `controller.signal.aborted` before every `setState`.
  - Use `finally` to clear `isLoading`, and `return () => controller.abort()` for cleanup.
  - Render in order: error → loading → empty → data, using `StatusMessage` for
    the first three.
  - Put this logic in a feature hook (`features/<name>/hooks/useX.ts`, e.g.
    `useRoom`) that returns `{ data, isLoading, error }`, not in the page.
- When the URL param changes, reset state by keying the component: the page
  reads `useParams` and renders `<Inner key={id} />`. Do not call `setState`
  synchronously inside effects (the `react-hooks` lint rule forbids it).
- Each component or page has its own CSS module next to it. Combine classes with
  template strings: `` `${styles.a} ${styles.b}` ``.
- UI text is in English.

## Design system

- **Layers:** `--page` → `--shell` → `--panel` (light grey, rounded
  `--radius-lg`) → `--tile` (near-white cards).
- **Accents:** blue, purple, green and yellow, each with a gradient token
  (`--gradient-blue` etc.). Primary actions use blue.
- **Controls:** pill-shaped buttons with `--button-bg` and `--shadow-raised`.
  The active state uses `--blue-soft` and an inset look. Status chips are small
  pills with a leading dot.
- **Spacing:** use the tokens `--gutter`, `--shell-pad` and `--gap`, which scale
  with `clamp()`. Do not hard-code page margins.
- **Breakpoints:** 1024px (grids collapse), 768px (sidebar hides), 760px (rooms
  table rows become cards via `data-label`), 480px (full-width buttons).
- **Dark mode:** `prefers-color-scheme: dark` overrides the tokens in `index.css`.
  Always use variables, never raw colours, so dark mode keeps working.
- **Accessibility:** add a `:focus-visible` outline to interactive elements,
  `aria-hidden` on decorative icons, `role="status"` / `role="alert"` on state
  messages, and `prefers-reduced-motion` handling for animations.
- **Clickable table rows:** use the "stretched link" pattern, where the row is
  `position: relative` and `Link::after { position: absolute; inset: 0 }`.

## Working agreements

- Do not install packages unless explicitly asked. Icons are inline SVGs in
  `components/Icon`.
- When a request says to change only certain files, touch only those. If
  something else would be needed (e.g. a route), say so instead of doing it.
- Verify UI changes visually where possible, e.g. with a headless Chrome
  screenshot against `npm run preview` with the backend running on :3000.
