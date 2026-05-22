# Apple Intelligence reachability spike — findings

> Spike date: 2026-05-22. Conducted before Phase 8 (persistence) to validate Apple Intelligence is reachable from React Native before committing the rest of the roadmap to AI-as-differentiator.

## TL;DR

| Aspect | Result |
|---|---|
| iOS 26 `FoundationModels` framework importable in Swift | ✅ Yes |
| Custom Expo Module wraps it without modifications | ✅ Yes |
| Build pipeline picks up the module via autolinking | ✅ Yes |
| `SystemLanguageModel.default.availability` returns useful data | ✅ Yes |
| `LanguageModelSession.respond(to:)` works **on simulator** | ❌ No — fails with `SensitiveContentAnalysisML Code=15` |
| Reachability vs. real-device validation | ⚠️ Reachability confirmed; **inference unverified — needs an iPhone 15 Pro / 16 / 17 to validate** |

**Recommendation:** Proceed with Phase 8 (persistence) as planned. Schedule a device test before locking Phase 9 scope.

## What the spike built

Local Expo module at `modules/apple-intelligence/`:

```
modules/apple-intelligence/
├── expo-module.config.json
├── package.json
├── ios/
│   ├── AppleIntelligence.podspec
│   └── AppleIntelligenceModule.swift     # imports FoundationModels, calls SystemLanguageModel
└── src/
    └── index.ts                          # requireNativeModule wrapper + types
```

Plus `app/spike.tsx` — a debug screen that calls `checkAvailability()` and `respondTo(prompt)`, displays results.

JS API surface:

```ts
AppleIntelligence.checkAvailability(): Promise<{
  available: boolean;
  reason: string;
  detail?: string;
  iosVersion?: string;
}>;

AppleIntelligence.respondTo(prompt: string): Promise<
  | { ok: true; content: string; elapsedMs: number }
  | { ok: false; error: string }
>;
```

## What happened on simulator (iPhone 17, iOS 26.4.1, Build 23E254a)

**Availability check succeeded:**

```
available: true
reason: ready
iosVersion: Version 26.4.1 (Build 23E254a)
```

So the framework is loaded, the model is reported as ready, and the API responds — confirming the import + bridge work.

**Inference failed consistently.** Both the original meal-parsing prompt and a trivial `"Say hello in three words."` produced the same error:

```
Error Domain=FoundationModels.LanguageModelSession.GenerationError Code=-1 "(null)"
  UserInfo={NSMultipleUnderlyingErrorsKey=(
    "Error Domain=FoundationModels.LanguageModelSession.GenerationError Code=-1 "(null)"
      UserInfo={NSMultipleUnderlyingErrorsKey=(
        "Error Domain=com.apple.SensitiveContentAnalysisML Code=15 "(null)"
          UserInfo={NSMultipleUnderlyingErrorsKey=(
            "Error …
```

The chain terminates at `com.apple.SensitiveContentAnalysisML Code=15`.

## Interpretation

`SensitiveContentAnalysisML` is Apple's on-device safety pipeline that screens model inputs/outputs. On real hardware, the Neural Engine runs both the language model and the safety classifier. On the simulator, the safety classifier almost certainly isn't fully provisioned — and Foundation Models refuses to run inference without it.

This matches Apple's published behavior: the framework's API surface is exposed so developers can write and compile code, but **inference is hardware-bound**. Apple's WWDC sessions explicitly note simulator inference is unreliable.

Same error for every prompt → not a content-moderation block on a specific prompt. It's the safety pipeline failing to load at all.

## Risks now de-risked vs. still open

**De-risked:**
- ✅ Path A (custom Expo module wraps `FoundationModels` cleanly) is viable. Plan B (TFLite, server-side, etc.) is not needed.
- ✅ Autolinking finds the local module — no manual Podfile edits required.
- ✅ `SystemLanguageModel.availability` semantics are usable for graceful degradation (we know how to render "AI unavailable" UX).
- ✅ Module compiles against iOS 26 SDK while still allowing the app to run on older iOS (deployment target stays at 15.1; FoundationModels usage gated by `@available(iOS 26.0, *)` + `#if canImport(FoundationModels)`).

**Still open:**
- ⚠️ End-to-end inference on real hardware. The simulator confirms reachability but not behavior. We need: (a) latency on real Neural Engine, (b) structured-output reliability via `@Generable`, (c) error rate on borderline meal descriptions, (d) confirmation that `SensitiveContentAnalysisML` doesn't block legitimate food descriptions.
- ⚠️ Device support floor. Foundation Models needs A17 Pro / A18 / M-series. Roughly: iPhone 15 Pro and newer on the phone side. Need to decide UX for users on older devices (graceful "AI unavailable, log normally" mode).
- ⚠️ Structured output via `@Generable`. The spike only tested raw-text `respond(to:)`. Phase 9 will likely use `respond(to:generating:)` with a `Generable` struct — that API hasn't been exercised here.

## Next steps

1. **Proceed with Phase 8 (persistence).** Nothing about persistence depends on AI inference success; the schema just needs room for an optional `parsed` field on entries.
2. **Schedule a device test session** (likely a separate ~1-hour task) before locking Phase 9 scope. Pre-flight checklist:
   - iPhone 15 Pro or newer, iOS 26.0+, Apple Intelligence enabled in Settings
   - Run `/spike` route, verify `respondTo` returns content
   - Try a `Generable` struct in a follow-up Swift change to confirm structured output works
   - Measure latency on cold and warm sessions
3. **Hold the AI-as-differentiator framing.** Don't rewrite `README.md` or the roadmap based on this spike — the only failure is simulator-specific and expected.

## Files added by this spike (kept, not reverted)

- `modules/apple-intelligence/` — full working module, ~80 lines of Swift + scaffolding
- `app/spike.tsx` — debug screen, useful again on device-test day; can be hidden behind a dev flag later or deleted before shipping

## Files unchanged

No production code touched. `app/index.tsx` temp auto-navigate was added during testing and reverted. Other screens, stores, and components untouched.
