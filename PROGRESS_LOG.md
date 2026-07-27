# CDS Speech Practice — Progress Log

Use this file to resume work if a chat session ends. Each entry documents one completed task, what changed, and how to verify it.

**Project path:** `C:\Users\vedso\Documents\cds-speech-practice`

**Run locally:**
```powershell
cd C:\Users\vedso\Documents\cds-speech-practice
npm run dev
```

**Build:**
```powershell
npm run build
```

---

## Task 1 — Scaffold React + Vite + TypeScript project

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- Created project with `npm create vite@latest -- --template react-ts`
- Moved from mangled path to `C:\Users\vedso\Documents\cds-speech-practice`
- Ran `npm install`

### Files
- `package.json`, `package-lock.json`
- `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- `index.html`, `src/main.tsx`

### Verify
```powershell
npm run build   # should succeed
npm run dev     # opens at http://localhost:5173
```

---

## Task 2 — Topic data (74 CDS/engineering prompts)

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- Added `Topic` and `TopicCategory` types
- Seeded 74 speaking prompts across 6 categories (12 each, engineering has 14)
- Implemented `getRandomTopic(categories, excludeIds?)` with fallback when pool is empty

### Files
- `src/types.ts` — shared types, category labels, duration presets
- `src/data/topics.ts` — topic bank + randomizer

### Categories
| Key | Label |
|-----|-------|
| `general_science` | General Science |
| `elementary_math` | Elementary Mathematics |
| `engineering` | Engineering Science |
| `defense_gk` | Defense & Military GK |
| `history_geography` | History & Geography |
| `current_affairs` | Current Affairs |

### To add more topics
Edit `src/data/topics.ts` — append objects with `id`, `prompt`, `category`, optional `difficulty`.

---

## Task 3 — Timer hook and Timer component

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- `useTimer` hook: countdown, pause, resume, toggle, reset, `onComplete` callback
- `Timer` component: circular progress ring, MM:SS display, warning state under 30s

### Files
- `src/hooks/useTimer.ts`
- `src/components/Timer.tsx`

### Behavior
- Timer ticks every 250ms for accuracy
- `progress` is 0→1 for the ring fill
- Warning CSS class when `remainingSeconds <= 30`

---

## Task 4 — Screens and App state machine

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- **SetupScreen** — duration presets (1/2/3/5 min), custom 1–15 min, category checkboxes, Start button
- **SpeakingScreen** — topic card, timer, Pause/Resume, End early
- **DoneScreen** — summary, reflection note, New topic / Change settings
- **App.tsx** — state machine: `setup` → `speaking` → `done`

### Files
- `src/App.tsx`
- `src/components/SetupScreen.tsx`
- `src/components/SpeakingScreen.tsx`
- `src/components/DoneScreen.tsx`

### Flow
```
setup → (Start) → speaking → (timer ends OR end early) → done
done → (New topic) → speaking
done → (Change settings) → setup
```

### Removed
- `src/App.css` (replaced by `index.css`)

---

## Task 5 — Dark-theme styling and low-time warning

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- Dark distraction-free UI in `src/index.css`
- Responsive layout for mobile
- Timer ring turns orange under 30s (`timer__ring--warning`)
- Updated `index.html` title to "CDS Speech Practice"

### Files
- `src/index.css`
- `index.html`

---

## Task 6 — localStorage and no-repeat-last-topic

**Status:** COMPLETED  
**Date:** 2026-07-27

### What was done
- Persists `durationMinutes` and `categories` to `localStorage` key `cds-speech-practice-settings`
- Loads saved settings on app start
- Tracks `lastTopicId` in App state to avoid repeating the immediately previous topic

### Files
- `src/utils/storage.ts` — `loadSettings()`, `saveSettings()`
- `src/App.tsx` — wires persistence and exclude logic into `pickTopic()`

---

## Current project structure

```
cds-speech-practice/
├── PROGRESS_LOG.md          ← this file
├── index.html
├── package.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── types.ts
│   ├── data/
│   │   └── topics.ts
│   ├── hooks/
│   │   └── useTimer.ts
│   ├── components/
│   │   ├── SetupScreen.tsx
│   │   ├── SpeakingScreen.tsx
│   │   ├── DoneScreen.tsx
│   │   └── Timer.tsx
│   └── utils/
│       └── storage.ts
└── dist/                    ← production build output
```

---

## MVP scope — DONE

All planned MVP tasks are complete. Build passes (`npm run build`).

### Out of scope (future ideas)
- Speech recording / playback
- AI feedback on content
- User accounts / cloud sync
- Admin UI for topics (edit `topics.ts` for now)
- Audio beep when timer ends
- Session history log in UI

---

## How to continue in a new chat

Paste this into a new Cursor chat:

> I'm working on CDS Speech Practice at `C:\Users\vedso\Documents\cds-speech-practice`. Read `PROGRESS_LOG.md` for what's done. I want to: [describe next task].

---

## Log template (copy for new tasks)

```markdown
## Task N — [Title]

**Status:** COMPLETED | IN PROGRESS | BLOCKED
**Date:** YYYY-MM-DD

### What was done
- ...

### Files
- `path/to/file` — description

### Verify
- ...

### Notes / blockers
- ...
```
