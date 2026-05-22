# Ate — Roadmap

> Last updated: 2026-05-22, after Phase 8. Current cursor: **Phase 8 shipped; Phase 9 paused pending real-device access; Phase 10 or 11 picked up next.**

## Status snapshot

UI scaffold is complete end-to-end. Data now **persists** via MMKV — logs survive force-quit, streak + target are derived from real state, history is a derived view over the log store. Apple Intelligence module is in place and reachable; **inference itself is unverified on real hardware**.

The app on first install starts truly empty (no seed data). Adding entries populates today + history naturally.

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
| 8.0 | Apple Intelligence reachability spike | ✅ | `89d3937` |
| 8 | Persistence + real state derivation | ✅ | `56407a7` |

### Phase 1 — Design foundations
Sky-blue palette with light + dark tokens (`indigo`/`snow`/`slate` light · `indigo-bright`/`midnight`/`snow` dark). Finlandica Google Font, 4 weights, `Text.render` patch maps `fontWeight` to the right Lato variant. NativeWind media-based dark mode; `userInterfaceStyle: 'automatic'`.

### Phase 2 — UI primitives
`Screen` (SafeAreaView + scroll/fixed + semantic bg), `Text` (5 variants), `Button` (3 variants × 2 sizes, leadingIcon, disabled state). Root layout gates splash on font load.

### Phase 3 — Avatar ring
SVG circular progress, 0–1 range, rounded line caps, -90° rotation so fill starts at 12 o'clock. State machine: `empty` / `going` / `on-track`. Reanimated `withTiming` (600ms) on `strokeDashoffset` when progress changes. Arc color snaps on state transition (going → on-track flips indigo to mint immediately while fill animates).

### Phase 4 — Home screen
Date eyebrow + History `IconButton` (top-right). "Today" display + streak pill (Flame icon, day count). 240px avatar with state derived from log count vs target. Primary "Log a meal" CTA with leading Plus icon. Today's logs section with row cards or empty state.

### Phase 5 — Log entry flow
`/log` modal: X close, "Log a meal" heading, multiline TextInput (autofocus), Apple Intelligence hint card with Sparkles icon, "Capture image" outline button (stub), "Save log" primary button (disabled when empty). Save → `addEntry` → router.back → home re-renders with the new entry; avatar ring animates to new progress.

### Phase 6 — History view
`/history` list of past 7 days with mini-ring rows: 56px ring + day label + sublabel + ChevronRight. `/history/[date]` day detail with full 200px avatar + entries list. Stack-only navigation; entered via the History icon on home.

### Phase 7 — Polish pass
`IconButton` primitive used by Menu/History, X-close, ChevronLeft for consistent press feedback. Reanimated ring fill animation. `accessibilityRole="image"` + composite VoiceOver label on the avatar. ESLint + Prettier clean.

### Phase 8.0 — Apple Intelligence reachability spike
Custom Expo Module at `modules/apple-intelligence/` wraps `SystemLanguageModel` / `LanguageModelSession`. Build pipeline auto-links it; availability check returns `available: true` on iOS 26.4.1 simulator. Inference fails on simulator (`SensitiveContentAnalysisML` safety pipeline doesn't load there) — expected hardware-bound behavior. Reachability confirmed; **real-device inference verification outstanding**. Spike module + screen retained for Phase 9. Full writeup: [`docs/ai-spike-findings.md`](./docs/ai-spike-findings.md).

### Phase 8 — Persistence + real state derivation
MMKV-backed Zustand stores via Nitro Modules. Single `log-store` holds all entries; `today-log-store` and `history-store` deleted in favor of derived selector hooks. Entries gain `date: YYYY-MM-DD` computed at JS callsite. `useTodayDate()` hook recomputes via `useFocusEffect` + 60s rollover check. `computeStreak()` is a pure function with grace-period semantics. `settings-store` (also persisted) holds `dailyTarget` and `hasOnboarded`. Migration scaffold (version 1, identity migrate) in place. Bug fix included: `useDay` selector was returning unstable array reference, breaking `useSyncExternalStore` — now selects whole array and filters in useMemo.

---

## What's still mocked or not real yet

- Apple Intelligence hint card is decorative; no parsing wired up
- Capture image button is a no-op
- No edit or delete affordance on entries from the UI (store supports `removeEntry`/`clear`)
- No settings UI — `dailyTarget` only changeable in code

---

## Open architectural decisions

1. **Persistence engine** — ✅ **resolved**: MMKV via Nitro Modules, applied in Phase 8.
2. **Apple Intelligence access path** — ✅ **partial**: reachability proven; inference unverified on real hardware. Full validation before Phase 9 commits.
3. **Photo storage** — file system path stored on entry (lean, file lifecycle to manage) vs. base64 inline (simple, bloats storage) vs. dedicated photos dir managed by the app.
4. **Streak definition** — ✅ **resolved**: ≥1 log per day with grace period (yesterday counts if today empty). Applied in Phase 8.

---

## Planned phases

### Phase 9 — Apple Intelligence meal parsing  ⏸ PAUSED
**Status:** Deferred pending real-device access. The simulator can't validate inference (safety pipeline doesn't load there), so we don't ship AI code until we can confirm `LanguageModelSession.respond(to:)` works on real silicon. The Phase 8.0 spike confirmed reachability and the build pipeline; the actual feature work waits.

When resumed, planned scope:
- Extend `modules/apple-intelligence/ios/AppleIntelligenceModule.swift` with a `parseMeal(text)` async function using `@Generable` Swift macro for structured output (`mealKind`, `foods[]`, `quality`, `rationale`)
- `services/ai/meal-parser.ts` JS wrapper with graceful degradation (returns `null` if AI unavailable)
- `stores/log-store.ts` bumps to version 2 with optional `aiAssessment` field; identity migration v1 → v2
- Save flow: optimistic — entry saves immediately, AI parses in background, tags appear when ready
- Log row gains a thin row of pills: meal kind + color-coded quality (light=mint, balanced=indigo, heavy=coral)
- **Decision (chosen 2026-05-22):** AI quality *augments* count-based avatar state, doesn't replace it. Tint of ring arc shifts toward coral on heavy days, toward mint on light days.

**Prerequisite to resume:** real-device test on iPhone 15 Pro / 16 / 17 with Apple Intelligence enabled. Re-run `/spike` screen; if `respondTo` returns content, proceed. Resume by reading `docs/ai-spike-findings.md` for context.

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

Phase 9 paused. Next up: **Phase 10 (photos)** or **Phase 11 (settings + onboarding)** — both independent of each other and of Phase 9. Pick whichever feels more impactful; both unblock distinct improvements:
- Phase 10 closes the loop on the existing Capture image stub. Pure feature add, no migration concerns.
- Phase 11 surfaces the daily target as a user-controllable setting and adds a proper first-launch experience. More "feels like a product" gains.

---

## How to keep this doc current

- When a phase ships, move its row in the table to ✅ with the commit hash; expand its details under "Completed phases."
- When a "mocked" item is replaced with real implementation, remove it from the mocked list.
- When an architectural decision gets resolved, add the chosen path under that decision line.
- When the cursor changes (next phase starts), update the "Last updated" line at the top.
