# Pickleball Partner Network (PPN) — Product Blueprint & Investor MVP Plan

**Tagline:** The right partner changes the game.
**Decisions locked:** Name = Pickleball Partner Network · Launch = tournament-first, recreational included · Platforms = Web + iOS + Android · Model = freemium subscription

## 1. Thesis
Pickleball is doubles-first, and finding a compatible partner is a recurring, unsolved problem.
Tournament platforms sell registration; rating systems publish numbers. Nobody owns the
**connection between players**. PPN is that layer — it sits alongside DUPR and
PickleballTournaments.com rather than replacing them.

## 2. Who it's for
| Segment | Need | Priority |
|---|---|---|
| Tournament players | Partner matching DUPR band, gender/age division, event, distance | Primary |
| Mixed-doubles players | Opposite-gender partner with compatible mixed rating | Primary |
| Recreational players | Regular games at their level, nearby | Secondary (retention + acquisition) |
| Clubs / organizers | Member rostering, filled divisions | Phase 3 revenue |

## 3. Core product — the matching engine
1. **Hard eligibility filters first** (never scored around): format (Men's/Women's/Mixed), gender, age division, DUPR range, max distance, specific tournament.
2. **Weighted compatibility score** (starting weights, tuned with pilot data):
   Skill 35% · Location 20% · Availability 15% · Playing style 15% · Goals 10% · Position 5%.
3. **Mutual preferences:** a match must satisfy both players' stated criteria, not just the searcher's.
4. **"Why this match" explanation** on every result — transparency is the trust feature.
5. **Reliability score** from documented behavior only (confirmations, no-shows), never popularity.

## 4. Ratings integrity
- **DUPR is the rating of record** (singles / doubles / mixed). PPN never presents itself as a rating provider.
- Until an approved DUPR API/OAuth connection exists, ratings are **manual entry, labeled unverified**.
  Self-claimed 4.5s are exactly the trust problem this product must avoid.
- PPN adds its own measures on top: skill compatibility, partner compatibility, reliability.

## 5. Integrations — honest status
| Integration | MVP approach | Production path |
|---|---|---|
| DUPR | Manual entry + verified/unverified badge | Partner API/OAuth — requires written approval |
| PickleballTournaments.com | Demo listings + outbound registration links | Partnership agreement; **no scraping** of player data |
| Google Calendar | "Add to Google Calendar" template links (works today) | Calendar API OAuth, two-way availability sync |
| Calendly | Connect placeholder | Embed/API booking links for partner sessions |
| Payments | Pricing page (no charge in demo) | Stripe subscriptions |

The MVP is deliberately buildable **without** any third-party approval. Approvals accelerate,
they don't gate, launch.

## 6. Business model
- **Free:** profile, basic search, 3 requests/mo — genuinely useful, grows the network.
- **Pro $9.99/mo or $79.99/yr:** unlimited requests/messaging, advanced + tournament filters, compatibility insights, full calendar sync.
- **Club $49–99/mo (later),** tournament/club partnerships.
- Network effect: more players → better matches → more players. Basic discovery stays free on purpose.
- Pricing is a hypothesis to validate in the pilot, not validated willingness-to-pay.

## 7. MVP scope (what this prototype proves)
Registration/profile · DUPR display with verification status · gender/age/format eligibility ·
location search · adjustable filters · compatibility scoring with explanations ·
partner invitation → acceptance → confirmed partnership · messaging · proposed time +
Google Calendar link · tournament listings with "find a partner" · Free/Pro pricing.
**Proved in this demo:** a player sets criteria, sees scored compatible partners, invites one,
gets acceptance, schedules, and messages — end to end, in the browser.

Deferred (post-MVP): official DUPR OAuth, tournament-platform datafeed, Calendly two-way,
club dashboards, partnership history analytics.

## 8. Architecture (production)
One TypeScript codebase: Next.js/React (web) + React Native/Expo (iOS/Android) → shared backend
(Supabase/Postgres, Auth, Realtime messaging, Stripe). Matching service and each third-party
integration isolated behind its own service so a partner-API change never forces a rebuild.
Priorities from day one: privacy controls, permission-based location/calendar sharing, account
deletion/export, moderation tools.

## 9. Pilot & metrics — launch local, prove matches
- **Where:** Northwest Georgia first (Rome/Cartersville/Dalton/Chattanooga corridor), then expand regionally.
- **Founding cohort:** ~100–200 competitive + mixed-doubles players recruited via clubs and tournaments.
- **North-star metric:** confirmed partnerships that result in actual games/tournaments played.
- Supporting: searches → matches shown → invitations → acceptances → scheduled → played → repeat usage.
- Subscription revenue follows match success; it is not the first thing to optimize.

## 10. Risks & mitigations
| Risk | Mitigation |
|---|---|
| DUPR / tournament API access denied | Manual-entry fallback; outbound links; build partnership case with pilot traction |
| Thin local player density | Regional single-market launch; club ambassadors; recreational mode fills calendars between events |
| Inflated self-claimed ratings | Verified badges, reliability score, reporting/moderation |
| Existing "need a partner" features & rivals (Hitch, PicklePartner, etc.) | Differentiate on tournament-specific eligibility + mutual compatibility + explanations, not generic discovery |
| Brand/trademark conflict | Trademark & domain search before public launch spend |

## 11. Investor summary (one paragraph)
PPN is a professional, tournament-first player-matching platform for pickleball's doubles problem:
finding a partner who fits your verified rating, division, location, style and schedule.
It complements DUPR and tournament registration instead of duplicating them, monetizes with a
freemium subscription ($9.99/mo Pro), and launches regionally to prove one metric — partnerships
that actually happen — before scaling. Phase 1 funding covers a lean cross-platform MVP,
integration partnerships, and the founding-player pilot.

## 12. Roadmap (indicative, ~16 weeks for a focused team)
1. Wk 1–2 Foundation: brand, UX, data model, integration-feasibility outreach (DUPR, PickleballTournaments).
2. Wk 3–5 Core: accounts, profiles, ratings, admin/moderation.
3. Wk 6–9 Matching engine: filters, eligibility, scoring, invitations.
4. Wk 10–12 Comms & scheduling: messaging, calendar, tournament links, Stripe.
5. Wk 13–14 Mobile hardening: iOS/Android builds, security, performance.
6. Wk 15–16 Pilot: founding cohort, measure match success, investor demo.
Rough planning ranges: clickable prototype $1.5–5k · lean MVP $15–30k · professionally staffed $35–75k.
(Prototype in this folder = the first item, already built.)

## 13. Open decisions for founder/investor
- Investor role: equity-only funder vs operating partner (changes structure/presentation).
- Trademark/domain clearance for "Pickleball Partner Network."
- Pilot city lock-in and founding club partnerships.
