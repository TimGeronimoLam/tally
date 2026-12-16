# Tally – Implementation Plan

Tally is a minimal workout-stats PWA for Android and iOS. Logging a set takes one tap and one number. No accounts required; data is local-first, with optional sync and anonymous-account challenges via Supabase.

**Design:** https://claude.ai/artifact/6T6fTGkoBAK7KiVJiwqGN9 (canvas with all core screens, light + dark)

**Stack:** Vite + React + TypeScript · Dexie (IndexedDB) · vite-plugin-pwa · Supabase (Postgres, Auth, Realtime) · Cloudflare Workers

Each phase ends with something usable on a phone.

---

## Phase 0 – Foundations (half a day)

- [x] `npm create vite@latest tally -- --template react-ts`
- [x] Add Tailwind (or vanilla CSS), oxlint (Vite default, replaces ESLint), Prettier
- [x] Add `vite-plugin-pwa`
  - Manifest: name, icons, `display: standalone`, theme color
  - Workbox precaching of the app shell
- [x] Verify "Add to Home Screen" on Android Chrome and iOS Safari (install and Home Screen launch both work)
- [x] Deploy from `main` to Cloudflare Workers so every push is live (`npm run build`, then `npx wrangler deploy` with `wrangler.jsonc`)
- [x] Routing: bottom tab bar with Log / Stats / Challenges / Achievements, plus a Settings route

---

## Phase 1 – Local data model and logging (1–2 days)

### Dexie schema

| Table       | Fields                                                                                  |
| ----------- | --------------------------------------------------------------------------------------- |
| `exercises` | `id (uuid)`, `name`, `unit`, `createdAt`, `deletedAt?`, `syncedAt?`                     |
| `entries`   | `id (uuid)`, `exerciseId`, `amount`, `loggedAt`, `createdAt`, `deletedAt?`, `syncedAt?` |
| `meta`      | key/value: `deviceId`, `lastSyncAt`, settings                                           |

Entries are immutable apart from `deletedAt` (soft delete). Stats are always derived, never stored. UUIDs are generated client-side so IDs never collide across devices.

### Tasks

- [x] Seed default exercises on first launch (Pushups, Squats, Pull-ups, Plank)
- [x] Log screen
  - Exercise chips (horizontal row, "+" chip at the end)
  - Number input with `inputMode="numeric"` and autofocus
  - Log button; field clears after logging
  - Today's total for the selected exercise
  - Toast "25 pushups logged" with Undo (soft-deletes the entry)
- [x] Add / edit / archive exercise via the "+" chip (edit: tap the active chip)
- [x] Delete entries (2026-12-16): tap Today on Log, or the selected day's total on Stats, for that day's entries; each has a delete button and an inline Undo while the sheet is open
- [x] Use `useLiveQuery` from `dexie-react-hooks` so all screens update reactively

**Milestone:** log workouts on your phone, fully offline.

---

## Phase 2 – Stats (2 days)

- [x] Pure function `computeStats(entries, exerciseId | 'all', today)` returning:
  - today, this week, all-time total, best day
  - current streak, longest streak
  - Use the device-local date string (`YYYY-MM-DD`) as the day key everywhere
  - Unit-test streak logic across midnight and timezones
- [x] Heatmap component (13 weeks with 20px cells and 24px tap targets for touch; tap shows a day card rather than a sheet)
  - 53 columns × 7 rows of small squares in a horizontally scrollable container, scrolled to the right by default
  - Intensity by quantile of daily totals (one huge day shouldn't flatten the rest)
  - Tap a day → bottom sheet listing that day's entries
- [x] Exercise toggle (All / single exercise) above the heatmap
- [x] 7 / 30-day bar chart (plain divs with heights; no chart library)

---

## Phase 3 – Achievements (1 day)

- [x] Define achievements as data: `{ id, title, description, check: (stats, entries) => boolean }` (`src/achievements/definitions.ts`, plus optional `progress` caption)
- [x] Evaluate after every log; store unlocked IDs with timestamp in Dexie (also on Achievements screen mount, for imports)
- [x] Badge grid, locked badges greyed out
- [x] Small celebration toast on unlock (queued behind the Undo toast)
- [x] Initial set (12): milestones 100/1k/10k · streaks 7/30/100 · Full month, Early bird, Variety · First challenge, Won, Host (social locked until Phase 5)
  - Milestones: 100 / 1,000 / 10,000 reps
  - Streaks: 7 / 30 / 100 days
  - Consistency: logged 7 days in a row, 5 exercises tracked
  - Social (placeholders until Phase 5): first challenge joined, first won, invited 3 people
- [x] Expanded to 31 (2026-11-09): First log, 50k/100k, 500 in a day, Set of 100 · streaks 3/14/365, Comeback · Night owl, Weekend warrior, Collector (10 exercises), 100/365 active days, Busy day (10 sets), One year · 5 challenges, Regular host (3), Champion (3 wins)
- [x] Units kept apart (2026-12-16): rep milestones (100 … 100k, 500 in a day, Set of 100) count only exercises in reps; timed exercises (sec/min, e.g. stretching, plank) earn 1h / 10h / 100h badges instead. Streaks and active days still count every exercise. 34 badges

**Milestone:** the complete offline app. Share the URL with friends before touching Supabase.

---

## Phase 4 – Supabase and sync (2 days)

### Setup

- [x] Create Supabase project (ref mayxypiipcbgrvjgqzft; keys in `.env.local`)
- [x] Tables mirroring Dexie (`exercises`, `entries`) plus `user_id` and `updated_at` (`supabase/migrations/20261012000000_init.sql`)
- [x] Row Level Security on all tables: `user_id = auth.uid()` for select / insert / update / delete
- [x] Enable anonymous sign-ins (verified end-to-end 2026-10-12: push, debounced push after log, soft-delete propagation, fresh-install pull with seed dedupe)
- [x] Turnstile captcha on anonymous and email-code sign-ins (`src/lib/captcha.ts`, `VITE_TURNSTILE_SITE_KEY`; secret lives in the Supabase dashboard)

### Sync module

- [x] `push()`: upsert all local rows with `syncedAt == null`, then mark them
- [x] `pull()`: fetch rows with `updated_at > lastSyncAt`, upsert into Dexie by ID
- [x] Triggers: session start, after each log (debounced), `visibilitychange`, plus `online`
- [x] Conflict resolution: rows are immutable except `deletedAt`, so "latest `deletedAt` wins"
- [x] Once any session exists (anonymous or linked), sync **all** entries, not just challenge-related ones

### Settings screen

- [x] "Sign in with email": on an anonymous session, `supabase.auth.updateUser({ email })` upgrades it in place; otherwise a magic link. The UI never mentions anonymous accounts
  - Never call a fresh `signInWithOAuth` here; that creates a second user and orphans the anonymous one
- [x] Sign out syncs, then clears the account's rows from the device; the next sign-in pulls afresh. Local rows belong to one account (`src/sync/owner.ts`): never-synced rows are adopted, an anonymous account's rows move to the email account that replaces it, another email account's rows are refused instead of copied

### Notes

- Free-tier projects pause after a week of inactivity; know where the restore button is in the dashboard.

---

## Phase 5 – Challenges (3 days)

### Tables

| Table                    | Fields                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `challenges`             | `id`, `creator_id`, `exercise_name`, `unit`, `goal_type` (most_reps / first_to), `goal_value`, `starts_at`, `ends_at`, `invite_code` |
| `challenge_members`      | `challenge_id`, `user_id`, `display_name`, `joined_at`                                                                               |
| `challenge_exercise_map` | `challenge_id`, `user_id`, `exercise_id` (maps the user's local exercise to the challenge)                                           |

- [x] Leaderboard as a Postgres view or RPC (`challenge_leaderboard`, `my_challenges` RPCs; member row carries `exercise_id`, no separate map table): sum of `entries.amount` per member where `loggedAt` is within the challenge window and the exercise is mapped to the challenge
- [x] RLS: members can read the challenge and the aggregated leaderboard view, never other members' raw entries (security-definer RPCs)
- [x] Rate limit on challenge creation per `user_id` (10 per day, inside `create_challenge`)

### Join flow (`/join/CODE`)

1. Ensure a session: `signInAnonymously()` if none exists
2. Ask for a display name
3. The local exercise with the challenge's name is found (or created) automatically; only the creator picks the exercise
4. Insert `challenge_members` and `challenge_exercise_map` rows
5. Trigger a sync so entries already logged today count
6. Show a one-line hint: "Add an email in settings to keep your challenges if you switch phones"

### Create flow

- [x] Form: exercise, goal type, goal value, duration (3 days / 1 week / 1 month)
- [x] Generate a 6-character invite code
- [x] Share link via the Web Share API (clipboard fallback)

### Leaderboard screen

- [x] Refetch every 30 s and on focus (plus after each sync) (good enough for v1); Realtime subscription later if needed
- [x] Logging on the home screen counts toward challenges automatically; no separate challenge mode

---

## Phase 6 – Polish and hardening (ongoing)

- [x] Dark / light mode (System / Light / Dark in Account)
- [x] iOS "Add to Home Screen" hint for Safari users (and native install prompt on Chrome)
- [x] Offline indicator
- [x] Export / import JSON in settings (plus Delete all data with confirm)
- [x] Scheduled Postgres function to purge anonymous users (`is_anonymous = true`) inactive for 90 days (`20261012000003_purge_anonymous.sql`, pg_cron)
- [x] Wire up social achievements (first challenge, won, host) via cached social stats
- [ ] Tests
  - Vitest: `computeStats`, achievement checks, sync merge logic
  - Playwright: one smoke flow (optional)

## Phase 7 – Daily reminder

- [x] Web Push "log your reps" reminder, one per device per day at a chosen time, skipped when the day has an entry (`20261014000000_push_reminders.sql`, Worker cron in `worker/`, `src/sw.ts`, Account → Reminders)
- [x] Challenge alerts: push when someone passes you in a running challenge, at most hourly per challenge (`20261109000000_overtaken_alerts.sql`, `overtaken_alerts()` in the same cron, Account → Notifications)

---

## Key decisions (for reference)

- **No accounts required.** Stats and achievements are fully local.
- **Joining a challenge creates an anonymous Supabase user** silently; only a display name is asked. The UI never exposes that an account is anonymous: Account shows "Local only" until an email is attached.
- **Linking an email or Google** upgrades the anonymous user in place, keeping the same `uid`, memberships and data.
- **Exercises are per-user**; a challenge defines its own exercise name and each member maps a local exercise to it.
- **Built-in exercises have a language-independent key** (`pushups`, `squats`, `pullups`, `plank`). They show in the app language, and a challenge on one matches each member's copy by key; custom exercises match by name. Renaming a built-in makes it custom.
- **Entries are an append-only log** with soft deletes, which keeps sync trivial.

## Rough total

About two weeks of evenings. Phases 1–3 are the real product and have no external dependencies; if you stall, stall after Phase 3 and you still have an app worth using daily.
