# Ate — Roadmap

> Last updated: 2026-05-22, after the AI reachability spike. Current cursor: **Phase 8 not yet started; AI spike findings in `docs/ai-spike-findings.md`.**

## Status snapshot

UI scaffold is complete end-to-end. The app renders home, log entry modal, history list, and day detail across light and dark modes. Avatar ring animates on progress change. Accessibility pass landed. Typecheck + lint clean.

**Nothing persists yet.** All data is mocked or in-memory; relaunching the app resets to seed values.

---

## Completed phases

| Phase | Title | Status | Commit |
|---|---|---|---|
| 1 | Design foundations | ✅ | `a56229b` |
| 2 | UI primitives | ✅ | `a56229b` |
| 3 | Avatar ring + state machine | ✅ | `d6bc563` |
| 4 | Home screen layout | ✅ | `6f4c6fb` |
| 5 | Log entry flow + Zustand | ✅ | `6f4c6fb` |
| 6 | History list + day detail | ✅ | `6f4c6fb` |
| 7 | Animation, IconButton, a11y | ✅ | `a56229b` + `d6bc563` + `6f4c6fb` |

### Phase 1 — Design foundations
Sky-blue palette with light + dark tokens (`indigo`/`snow`/`slate` light · `indigo-bright`/`midnight`/`snow` dark). Finlandica Google Font, 4 weights, `Text.render` patch maps `fontWeight` to the right Lato variant. NativeWind media-based dark mode; `userInterfaceStyle: 'automatic'`.

### Phase 2 — UI primitives
`Screen` (SafeAreaView + scroll/fixed + semantic bg), `Text` (5 variants), `Button` (3 variants × 2 sizes, leadingIcon, disabled state). Root layout gates splash on font load.

### Phase 3 — Avatar ring
SVG circular progress, 0–1 range, rounded line caps, -90° rotation so fill starts at 12 o'clock. State machine: `empty` / `going` / `on-track`. Reanimated `withTiming` (600ms) on `strokeDashoffset` when progress changes. Arc color snaps on state transition (going → on-track flips indigo to mint immediately while fill animates).

### Phase 4 — Home screen
Date eyebrow + History `IconButton` (top-right). "Today" display + streak pill (Flame icon, day count). 240px avatar with state derived from `logCount / TARGET_LOGS`. Primary "Log a meal" CTA with leading Plus icon. Today's logs section with row cards or empty state.

### Phase 5 — Log entry flow
`/log` modal: X close, "Log a meal" heading, multiline TextInput (autofocus), Apple Intelligence hint card with Sparkles icon, "Capture image" outline button (stub), "Save log" primary button (disabled when empty). Save → `addEntry` in `today-log-store` → router.back → home re-renders with the new entry; avatar ring animates to new progress.

### Phase 6 — History view
`/history` list of past 7 days (mocked) with mini-ring rows: 56px ring + day label + sublabel + ChevronRight. Includes a deliberate streak break on Saturday. `/history/[date]` day detail with full 200px avatar + entries list. Stack-only navigation; entered via the History icon on home.

### Phase 7 — Polish pass
`IconButton` primitive used by Menu/History, X-close, ChevronLeft for consistent press feedback. Reanimated ring fill animation. `accessibilityRole="image"` + composite VoiceOver label on the avatar. ESLint + Prettier clean.

---

## What's mocked or not real yet

- `STREAK_DAYS = 5` hard-coded in `app/index.tsx`
- `TARGET_LOGS = 3` hard-coded in `app/index.tsx`
- `today-log-store` resets to 2 seed entries on every relaunch
- `history-store` has 7 hand-rolled days computed from `new Date()` at module load — dates baked at startup
- Apple Intelligence hint card is decorative; no parsing
- Capture image button is a no-op
- Date label in home computed once — won't refresh past midnight on a long-running session
- No edit or delete affordance on entries
- Menu icon (now `History` Lucide icon) only navigates to /history; no settings yet

---

## Open architectural decisions

These shape Phase 8 and Phase 9 but aren't decided.

1. **Persistence engine** — chosen: **MMKV** (per session on 2026-05-22). Native-backed, faster than AsyncStorage. Will need its native install + rebuild during Phase 8.
2. **Apple Intelligence access path** — ✅ **resolved by AI spike**: custom Swift Expo Module wrapping `FoundationModels` works, simulator confirms reachability. Inference itself is unverified on real hardware — needs a device test before Phase 9 ships. See `docs/ai-spike-findings.md`.
3. **Photo storage** — file system path stored on entry (lean, file lifecycle to manage) vs. base64 inline (simple, bloats storage) vs. dedicated photos dir managed by the app.
4. **Streak definition** — chosen: **≥1 log per day** (per session on 2026-05-22). Forgiving, matches the "quiet habit mirror" ethos.

---

## Planned phases

### Phase 8.0 — Apple Intelligence reachability spike  ✅ (no commit yet)
**Findings:** `FoundationModels` framework imports cleanly into a custom Expo Module; build pipeline auto-links it; availability check returns `available: true` on iOS 26.4.1 simulator. Inference fails on simulator (`SensitiveContentAnalysisML` safety pipeline doesn't load there) — expected hardware-bound behavior. Reachability confirmed; **real-device inference test outstanding before Phase 9 locks scope.**

Module + spike screen kept at `modules/apple-intelligence/` and `app/spike.tsx`. Full writeup: [`docs/ai-spike-findings.md`](./docs/ai-spike-findings.md).

### Phase 8 — Persistence + real state derivation
**Why first:** every subsequent phase needs data to survive relaunch.

- AsyncStorage-backed persistence behind both stores, single seam swappable for MMKV later
- Date-aware entries — every log records its `YYYY-MM-DD` date
- Day rollover handling for long-running sessions
- `STREAK_DAYS` and `TARGET_LOGS` derived from real state
- Migration scaffold (versioned payloads)

**Reviewable:** add a log, kill the app, relaunch — log still there. Multi-day usage produces a real streak in the badge.

**Files:** `services/storage/local-storage.ts`, `stores/today-log-store.ts` (persist middleware), `stores/history-store.ts` (rewrite as derived view), `stores/settings-store.ts` (new — for target).

### Phase 9 — Apple Intelligence meal parsing
**Why next:** the product's actual differentiator.

- **Research spike first** (~half day) to validate `LanguageModelSession` is reachable via custom Expo Module
- Parse on save: extract meal kind, detected foods, weight descriptor
- Show parsed result as tags on the log row
- Failure modes: model unavailable → silently skip; user never blocked
- Settings toggle: AI parsing on/off

**Files:** `modules/expo-apple-intelligence/` (native), `services/ai/meal-parser.ts`, integration into `today-log-store` + `log-form` + `log-row`.

### Phase 10 — Photo capture
- `expo-image-picker` camera + library
- Compress to ≤1200px wide, JPEG 80%
- Store path on entry; thumbnail on row; fullscreen viewer

**Files:** `services/media/photo-store.ts`, `components/log/log-form.tsx`, `components/log/log-row.tsx`, `app/photo/[id].tsx`.

### Phase 11 — Settings + onboarding
- `/settings` accessed from history header — daily target, theme override, AI toggle, haptics toggle, clear data
- Onboarding on first launch (no `hasOnboarded` flag) — welcome → target → done, skip-able

**Files:** `app/settings.tsx`, `app/onboarding/`, `stores/settings-store.ts` (extended).

### Phase 12 — Production polish + device testing
- Run the `react-native-best-practices` skill against the real bundle
- `expo-haptics` integration
- Real device testing (multiple iPhone sizes)
- App icon, splash screen, TestFlight build via EAS

---

## Dependency graph

```
Phase 8 (persistence) ──┬─→ Phase 9 (AI parsing)
                        ├─→ Phase 10 (photos)
                        └─→ Phase 11 (settings + onboarding) ──→ Phase 12 (polish)
```

After Phase 8, Phases 9 / 10 / 11 are independent and can reorder or parallelize. Phase 12 is final.

---

## Suggested next move

Phase 9 research spike first (half day) to validate Apple Intelligence is reachable from RN before committing to the AI-as-differentiator framing. If reachable, Phase 8 (persistence) starts. If not, we revise the README's "on-device food analysis" claim and re-prioritize.

---

## How to keep this doc current

- When a phase ships, move its row in the table to ✅ with the commit hash; expand its details under "Completed phases."
- When a "mocked" item is replaced with real implementation, remove it from the mocked list.
- When an architectural decision gets resolved, add the chosen path under that decision line.
- When the cursor changes (next phase starts), update the "Last updated" line at the top.
