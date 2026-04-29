# Habit Tracker — PRD

## Overview
A no-login, UI-only habit tracker mobile app built with Expo + React Native (expo-router). Pure in-memory state via React Context — data resets on reload. Visual style: vibrant block colors with soft elevated shadows, masonry/Pinterest-style habit grid, no harsh black outlines.

## Screens
1. **Onboarding (`/`)** — "Build healthy habits with us" headline, mascot illustration, "Get started" CTA, "I have an account" link.
2. **Home (`/home`)** — Greeting "Good morning, Diana", horizontal week date selector (active = black pill, past days = green pills), Pinterest-style 2-column masonry grid with mixed tile heights (tall/short), floating bottom nav with pill bar + glowing purple FAB.
3. **Add Habit (`/add-habit`, modal)** — Live preview card, title/description/duration inputs, 6-color picker, 12-icon picker, Save button.
4. **Timer (`/timer`)** — Green focus screen with meditating mascot, big countdown timer, pause/play toggle, 3 tip pills, Finish button (marks habit done & returns).
5. **Profile (`/profile`)** — Mascot card with name "Diana", stats row (day streak + today completion), completion-rate progress bar, 4 achievements grid.

## Pre-seeded Habits
Reading (yellow), Household (green), Programming (gray, done), Positive thinking (sky), Financial literacy (pink), Sleep routine (gray), Meditation (green).

## Tech
- Expo Router file-based routing
- In-memory React Context (`/app/frontend/src/HabitContext.tsx`)
- StyleSheet only — no className/CSS
- @expo/vector-icons (Ionicons)
- Mascot images from design guidelines
- No backend, no auth, no API calls
