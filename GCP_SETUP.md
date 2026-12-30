# Google Cloud Setup — PPN

Configured Dec 30, 2026. **Billing-free by design** — the project has no billing account
linked, so it cannot incur charges. Link billing only if/when Google Maps or GCP hosting is adopted.

## Project

- **Project ID:** `pickleball-partner-network` (project number `138099579583`)
- **Org:** `teemoss002-org`
- **Billing:** none linked (intentional)

## What's enabled

| Item | Status |
|---|---|
| Google Calendar API | Enabled (`calendar-json.googleapis.com`) |
| OAuth consent screen | External user type, **Testing** mode · app name "Pickleball Partner Network" · support + developer contact: teemoss002@gmail.com |
| OAuth client | "PPN Web" (Web application) |
| Test users | teemoss002@gmail.com (cap: 100 lifetime while in Testing) |
| API keys | none — create only when needed, restricted by API + HTTP referrer immediately |

## OAuth client (PPN Web)

- **Client ID:** `138099579583-h3ffq70130eiiukuhsg8sj1dm3ls9d2r.apps.googleusercontent.com`
- **Client secret:** in your downloaded `client_secret*.json` / local credentials file —
  **never commit it** (repo is public; `.gitignore` blocks the usual filenames).
- **Authorized JavaScript origins:**
  - `https://teemoss002-sudo.github.io`
  - `http://localhost:8765`
- **Authorized redirect URIs:** none yet — add when the server-side OAuth code flow is built.

## Before first use

1. Google OAuth settings can take a few minutes to a few hours to propagate.
2. Only test users can authorize while the consent screen is in Testing mode — add each
   pilot player's email (up to 100 lifetime users pre-verification).
3. Going beyond test users requires publishing the app + Google verification (Calendar
   scopes are "sensitive").

## Roadmap hooks (from PRODUCT_BLUEPRINT §5)

- Calendar API replaces the demo's "Add to Google Calendar" template links → two-way
  availability sync (OAuth scopes: `calendar.events` at minimum).
- Google Maps JS API for the venues map **only if** leaving Leaflet/OSM — that is the one
  feature that would require linking a billing account (with a budget alert).
- Payments stay on Stripe (not GCP).
