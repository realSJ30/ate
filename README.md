# Ate

A local-first food intake tracker for iOS, with on-device food analysis powered by Apple Intelligence.

## Concept

Think of the home screen as a game where you feed your avatar — except the avatar **is** a circular progress ring with your status in the middle. You log what you eat; Apple Intelligence reads your entries on-device; the ring fills as you log throughout the day, and the central label reflects your streak and how consistently you've been showing up.

It's not calorie counting. It's a quiet habit mirror.

## Why local-first

Food is personal. Nothing leaves your phone — no account, no cloud sync, no analytics. The whole loop (log → parse → status) runs on-device.

## Status

Early skeleton. iOS first; Android (with a non-Apple AI backend) will follow once the iOS path is stable.

See [ROADMAP.md](./ROADMAP.md) for completed phases, what's mocked, and what's next.

## Stack

Expo · React Native · TypeScript · Expo Router · NativeWind · Apple Intelligence (iOS 18+).

## Start

```bash
npm install
npx expo prebuild --platform ios
npm run ios
```
