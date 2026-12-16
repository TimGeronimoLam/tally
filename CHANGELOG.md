# Changelog

What changed in Tally, newest first. Each release here also has user-facing
notes in the app (Account → What's new), in every language, kept in
`src/i18n/*.ts` under `changelog.notes`; `src/changelog/releases.ts` lists
the versions and dates and a test keeps the three in step.

Releases before 1.5.0 are reconstructed from the deploy history: the app
shipped as 1.0.0 and every push to `main` went live without a version bump.

## 1.7.0 – 2026-12-16

- Delete entries: Today on the Log screen, and the selected day's total on
  Stats, open that day's entries with a delete button each. Undo stays on
  the row while the sheet is open; it logs a copy of the entry rather than
  clearing `deletedAt`, which a later pull would undo. The Log toast's
  Undo also removes such a copy. No migration.
- Units kept apart in achievements: the rep milestones (100 … 100k reps,
  500 in a day, Set of 100) count only exercises in reps. Timed exercises
  (sec, min) earn three new badges for 1, 10 and 100 hours, for 34 badges.
  Streaks and active days still count every exercise. Entries whose
  exercise has not synced yet count for neither. Badges read an
  exercise's current unit, so changing it reinterprets past entries.
- New unit: meters (m). Like km and kg, it counts for neither rep nor time
  badges.
- Log keypad keyboard: keys are ignored while a sheet is open; with an
  amount typed, Enter logs from the page, keypad, Log button, selected
  chip or +, and other focused controls get their own Enter.

## 1.6.1 – 2026-11-15

- A member's stats screen (tap them on a challenge leaderboard) shows their
  profile picture full width, with the name and placing over a gradient.
- Photos are stored at 768px instead of 256px; the encoder lowers JPEG
  quality, then size, to stay under the bucket's 200 KB limit. Existing
  photos stay at 256px until re-uploaded. No migration.

## 1.6.0 – 2026-11-11

- Profile pictures: upload one under Account; it shows on challenge
  leaderboards. Needs migration `20261111000000`.
- Delete account under Account → Data: removes the user and everything that
  cascades from it, plus the photo file. Needs migration `20261111000001`.
- Request a feature under Account → About, mailed through the Worker and
  Resend (see README "Feature requests" for the Worker settings).

## 1.5.0 – 2026-11-09

- Nineteen new achievements, for 31 badges across all four sections.
- A push alert when someone passes you in a challenge (Account →
  Notifications, at most hourly per challenge).
- The stats chart follows the calendar: weeks run Monday to Sunday, months
  from the 1st, years from January.
- Versions and this changelog, shown in the app under Account → What's new,
  with a note on the Log screen after an update.

## 1.4.0 – 2026-11-06

- Public challenges: a host can list a challenge for everyone; the
  Challenges tab shows open ones to join.
- Team goals: a challenge can set one shared total for all members to reach
  together.
- Failed background loads retry quietly instead of showing an error.

## 1.3.0 – 2026-10-26

- Tap a member on a challenge leaderboard to see their stats for it, day by
  day.

## 1.2.0 – 2026-10-19

- Stats reach back through all history, with even bars.
- A challenge's "today" starts at local midnight, like the stats.

## 1.1.1 – 2026-10-15

- Signing in again no longer doubles entries.

## 1.1.0 – 2026-10-13

- Six more languages: German, French, Spanish, Italian, Dutch, Portuguese.
  The app follows the device language; Account → Language overrides it.
- A daily push reminder to log reps (Account → Reminders).
- Native feel: screen transitions, haptics, a system font, pull to refresh on
  the challenge list and detail.
- Members can leave a challenge; hosts can edit one.
- Built-in exercises follow the app language.
- A long press on the keypad still counts; the page no longer rubber-bands.
- A captcha in front of account-creating sign-ins.

## 1.0.0 – 2026-10-12

- Log a set with one tap and one number; works offline.
- Stats: heatmap, streaks and a bar chart.
- Achievements.
- Sign in with an emailed code to sync across phones.
- Challenges with friends: invite codes, leaderboards, custom dates.
- Light and dark mode, home-screen install, export and import.
