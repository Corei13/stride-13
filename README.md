# STRIDE/13

A responsive 13-week 5K training club dashboard. Anyone with the link can view progress and standings, while activity logging is protected by an invite code.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use invite code `RUN13` to enter member mode.

## Included in this MVP

- Public overview, progress, leaderboard, and activity views
- Invite-gated member access
- Manual Z2, Z4, and strength session logging
- Browser persistence with `localStorage`
- Responsive mobile navigation
- Device connection flow for Strava, Garmin, and Apple Health (demo UI)
- Share-link action

## Production path

The interface is deployment-ready for any static host. For a multi-user production version, replace local storage with Supabase (Auth + Postgres), create an invite table with expiring tokens, and connect provider webhooks/OAuth for Strava and Garmin. Apple Health data requires a small native iOS companion or a supported intermediary because websites cannot read HealthKit directly.

Recommended tables: `clubs`, `members`, `invites`, `activities`, `activity_splits`, and `provider_connections`. Keep public reads limited to aggregate/profile fields and require membership for inserts or provider connections.
