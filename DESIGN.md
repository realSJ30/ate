# Ate — Design System

A reference for the visual language of the Ate app. The look is **modern, calm, slightly playful** — generous rounding, soft elevation, no chrome. The palette is sky-blue forward against a pale-blue tinted background, with navy text.

> **Status:** the app was reset to a clean slate. This doc records the *language* (palette, typography, radii, elevation, icon system) so anything new respects it. Component-level entries describe the three primitives currently shipped (`Screen`, `Text`, `Button`); add new entries here as components land.

---

## 1. Identity

| Trait | Value |
|---|---|
| Personality | Calm, focused, slightly playful |
| Density | Low — generous whitespace, large tap targets |
| Mood | Confident sky-blue against pale-blue; warm coral as the only "alert" |
| Mode | Light only (matches `app.config.ts` `userInterfaceStyle: 'light'`) |

---

## 2. Color tokens

All tokens are declared in `tailwind.config.js` and mirrored as JS values in `theme/tokens.ts`. Keep them in sync manually.

Palette is derived from a sky-blue mockup reference: medium blue primary, pale-blue tinted page background, dark navy text. Token names retain the `indigo`/`slate`/`snow` shorthand for stability — the hex values are the source of truth.

### Brand

| Token | Hex | Usage |
|---|---|---|
| `indigo` | `#3D74D9` | Primary surfaces (CTA buttons, FABs, headers, active tints) |
| `indigo-deep` | `#2A5BB8` | Pressed state for `indigo` |
| `indigo-soft` | `#D9E5F7` | Subtle backgrounds (selected chip, info card, icon wells) |

### Neutrals

| Token | Hex | Usage |
|---|---|---|
| `snow` | `#EBF2FB` | Page background — pale blue tint, never pure white |
| `cloud` | `#FFFFFF` | Card surface |
| `slate` | `#1E2D4A` | Primary text (navy) |
| `slate-soft` | `#5A6B85` | Secondary text, sub-labels |
| `slate-mute` | `#92A0BA` | Tertiary text, disabled, placeholder, inactive tab tint |
| `hairline` | `#DCE3F0` | Subtle borders, dividers |

### Accents

| Token | Hex | Usage |
|---|---|---|
| `coral` | `#F26A75` | The only warning / over-target color |
| `mint-fresh` | `#6FE0B5` | Positive signal, "on track" |

### Legacy (do not use)

`cream`, `oat`, `peach`, `berry`, `sage`, `mint`, `cocoa`, `ink`, `muted` — old warm palette, kept only so any leftover code compiles. Treat as deprecated; remove on next sweep.

---

## 3. Radii

Borders are heavily rounded across the app. A single curve scale carries the visual identity.

| Token | px | Usage |
|---|---|---|
| `rounded-pill` | 9999 | Chips, FABs, circular buttons |
| `rounded-cozy` | 20 | Cards, buttons, inputs |
| `rounded-scoop` | 40 | Bottom of full-bleed branded headers, top of bottom-sheet content |

---

## 4. Elevation

There is no border on cards. Depth comes from a soft shadow only.

```
shadow-card:   y=4, blur=18, color=rgba(15, 18, 41, 0.06)
shadow-fab:    y=8, blur=24, color=rgba(61, 116, 217, 0.30)
```

In NativeWind, use `shadow-card` and `shadow-fab` utility classes (defined in `tailwind.config.js`). For native components, the matching style objects are exported from `theme/tokens.ts` as `shadows.card` and `shadows.fab`.

iOS renders shadows from the `shadowColor`/`shadowOpacity`/`shadowRadius`/`shadowOffset` props; Android renders from `elevation`. Both utilities set both.

---

## 5. Typography

**Family:** Lato (Google Fonts), loaded via `@expo-google-fonts/lato`. Weights bundled: `300` (Light), `400` (Regular), `700` (Bold), `900` (Black).

The font is wired up in `app/_layout.tsx`:
- `useFonts(...)` blocks the splash until all four weights are ready.
- `lib/fonts/lato.ts` patches `Text.render` so any `fontWeight` className resolves to the matching Lato variant — `font-bold` / `font-semibold` use `Lato_700Bold` (real bold, not iOS-synthesized), `font-light` uses `Lato_300Light`, the rest use `Lato_400Regular`. `TextInput` defaults to `Lato_400Regular`.

| Role | Size | Weight | Color |
|---|---|---|---|
| Display | 32 / `text-3xl` | `font-bold` (Lato_700Bold) | `text-cloud` on indigo, `text-slate` on snow |
| Section heading | 20 / `text-xl` | `font-bold` (Lato_700Bold) | `text-slate` |
| Body | 16 / `text-base` | `font-medium` (Lato_400Regular) | `text-slate` |
| Label / sub | 13 / `text-sm` | `font-medium` (Lato_400Regular) | `text-slate-soft` |
| Eyebrow (uppercase metrics) | 11 / `text-xs` | `font-semibold` + `tracking-wider` + `uppercase` | `text-cloud/70` or `text-slate-soft` |

If a render-time variant outside the patch is needed (e.g. a 300-weight italic), use `style={{ fontFamily: 'Lato_300Light' }}` directly.

---

## 6. Iconography — Lucide only

**All icons in the app come from [`lucide-react-native`](https://lucide.dev/).** No other icon libraries, no custom SVG icons, no PNG/raster icons inline (raster art belongs in `assets/images/`).

Rules:

- Stroke style only — Lucide icons are linear; never replace them with filled glyphs.
- Default `strokeWidth={2}`. Use `2.5` only for emphasized affordances (back/forward chevrons, FAB plus).
- Standard sizes: `14`, `16`, `18`, `20`, `24`, `28`. Pick the size from this set; don't invent new ones.
- Color follows the surrounding text by default. When that's wrong, pass `color={colors.indigo}` (or the appropriate token from `theme/tokens.ts`) — never a raw hex.
- Pair an icon with a text label whenever the affordance isn't a universally understood symbol (back chevron, plus, close, settings cog).
- For tappable icons, use `Pressable` with at least a `40×40` hitbox; do not set `onPress` directly on the icon.

Conventional uses (extend as the app grows):

| Action | Lucide icon |
|---|---|
| Add / log / new | `Plus` |
| Back navigation | `ChevronLeft` |
| Forward / drill-in | `ChevronRight` |
| Close / dismiss | `X` |
| Profile / account | `User` |
| Settings | `Settings` |
| Notifications | `Bell` |
| Theme | `Sun` |
| Insights / AI | `Sparkles` |
| Stats | `BarChart3` |
| Home | `Home` |
| Calendar / date | `Calendar` |
| Sync / cloud | `Cloud` |
| Confirm | `Check` |
| Info | `Info` |

Importing pattern (use named imports; never default-import the whole library):

```ts
import { Plus, ChevronRight } from 'lucide-react-native';
import { colors } from '@/theme/tokens';

<Plus color={colors.cloud} size={24} strokeWidth={2.5} />
```

---

## 7. Components

The app currently ships three primitives in `components/ui/`. Add new entries to this section as they're built.

### `Screen` (`components/ui/screen.tsx`)

Top-level page wrapper. Safe-area aware. `bg-snow` background. `px-5` horizontal padding. Defaults to a `ScrollView`; pass `scroll={false}` for a fixed `View`.

### `Text` (`components/ui/text.tsx`)

Wraps RN's `Text` and applies one of four variants by default:

- `display` — `text-3xl font-bold text-slate`
- `heading` — `text-xl font-bold text-slate`
- `body` — `text-base text-slate` (default)
- `label` — `text-sm text-slate-soft`

Always pair with the `variant` prop rather than re-specifying class strings — keeps typography consistent.

### `Button` (`components/ui/button.tsx`)

`min-h-12`, `rounded-cozy`, `px-5`, `font-semibold`. Variants:

- `primary` — solid `indigo`, `cloud` text. The default CTA.
- `outline` — transparent, `hairline` border, `slate` text. The secondary CTA.

`disabled` halves opacity. No `loading` state yet — pass a label like `"Saving..."` instead.

---

## 8. Layout conventions

- Page background is **`snow`**, never pure white.
- Cards are **`cloud`**, borderless, with `shadow-card`.
- Horizontal page padding is `px-5` (20px). Full-bleed branded blocks (e.g. a scoop header) are an exception; pad their inner content to `px-5`.
- Section spacing is `gap-4` to `gap-6` between major blocks; `gap-3` inside a list.

---

## 9. Motion (forward-looking)

`react-native-reanimated` and `react-native-worklets` are installed but unused. When animation lands:

- Press feedback — opacity 0.7 on `Pressable` is enough; don't bounce.
- Page transitions — fade, not slide.
- Don't animate heading text in/out; it makes a calm app feel jittery.

---

## 10. Don'ts

- Don't use the legacy warm tokens (`cream`, `oat`, `peach`, `berry`, etc.) on anything new.
- Don't introduce icon libraries other than `lucide-react-native`.
- Don't add hairline borders to cards — depth comes from `shadow-card` only.
- Don't put body text directly on the `snow` background; always inside a card or block.
- Don't use multiple accent colors on one screen. `coral` *or* `mint-fresh`, not both.
- Don't bypass the `Text` wrapper for prose in screens — it ensures the right Lato variant maps to each weight.
- Don't pass raw hex to icon `color` props; pull from `colors` in `@/theme/tokens`.
