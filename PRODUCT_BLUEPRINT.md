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

## 14. Target investor ladder
Investors are approached in sequence — each rung funds the traction the next rung requires.
Do not pitch a higher rung before the rung below is closed.

| Rung | Who | Target deal | Gate to approach | Status |
|---|---|---|---|---|
| 1. Community angels | AI Lounge investor pipeline (incl. Zaza Pachulia's syndicate network) | $25k for 10% equity ($250k post-money) | Live prototype + pro advisor approval | Prototype live; approved by Jack Moss, Professional Pickleball Player. Listing drafted, ready to post. |
| 2. Pilot proof | — (milestone, not money) | NW Georgia pilot: 100–200 players, confirmed partnerships that result in real games/tournaments | Rung 1 closed; Jack Moss club/tournament introductions | Pending rung 1 |
| 3. Strategic sports-tech seed | HBSE Ventures (hbse.vc) / Bolt Ventures (David Blitzer's family office) | Multi-million seed participation | Pilot metrics + repeat usage; warm intro preferred (via Zaza syndicate or Jack's network) | Future — Blitzer already invested in racket sports (Ballers $20M Series A, 2025) |
| 4. Ecosystem strategics | DUPR / PickleballTournaments.com (Pickleball.com) / PPA ecosystem | Partnership, distribution, or acquisition | Default partner layer in launch metros; partnership-history/reliability data graph | Long-term upside case |

Notes:
- Zaza Pachulia: former Atlanta Hawks center, two-time NBA champion, Bay Area angel (sports tech:
  Shoot 360, Kabata, KLIPY). On AI Lounge (`ai.lounge.ai/investors/zaza-pachulia`); public channels:
  LinkedIn (`linkedin.com/in/zazapachulia`), X `@zaza27`. Joins syndicates; no published check size.
  Contact via AI Lounge listing + LinkedIn connection note; no DM access confirmed without Premium.
- David Blitzer: co-founder, Harris Blitzer Sports & Entertainment (Philadelphia 76ers, NJ Devils,
  Washington Commanders group); Bolt Ventures family office; HBSE Ventures. Typical seed
  participation is well above a $25k community round — approach only with pilot traction (rung 3+).
- Never pitch rung 3/4 with prototype-only claims. The ladder is the credibility story: rung 1
  funds the pilot, the pilot earns rung 3.

### Named AI Lounge targets (researched Dec 2026) — for the $25k rung-1 round

Priority order for the $25k syndicate. Check sizes are mostly unpublished; where noted they are
third-party estimates, not confirmed offers.

| Priority | Investor | Fit for $25k PPN round | Notes |
|---|---|---|---|
| 1 | Shachar Scott (Los Angeles) | **High** | Ex-Meta/Snap/Bumble marketing exec (now Sunbit CMO); joined $4M seed syndicate for swsh (fan engagement / connecting event-goers) in Jun 2026 as one of many angels — exactly the small-ticket syndicate pattern PPN needs. Consumer/community matching adjacency. LinkedIn: `linkedin.com/in/shacharscott` |
| 2 | Julie Eddleman (Cincinnati) | **High** | Women's-sports investor (Angel City FC, Just Women's Sports, WPBL) + ex-P&G/Google/DoubleVerify marketing chief. Angle: women's + mixed doubles (43% of players are women) and go-to-market help beyond the check. LinkedIn: `linkedin.com/in/julie-eddleman-158204b6` |
| 3 | Peter Kadas | **Medium** | Joined Swish Basket's $3.2M pre-seed (AI sports data) as a participant, not lead — pre-seed stage fit is perfect. Caution: identity/contact channel unconfirmed publicly; warm intro via AI Lounge preferred. |
| 4 | Taylor Host (Michigan) | **Medium-low** | Operator, not proven investor: co-founded Miro AI (sports computer vision), acquired by Greenfly 2023; only ~1 recorded personal investment, no check size public. Value is operator advice/network, check uncertain. |
| 5 | David Sargeant (London) | **Low-medium** | Real early-stage sports-tech angel (20+ startups, exits to Sportradar/Entain); third-party listed check range $50k–$250k — larger than a $25k slice. Thesis is sports betting/iGaming, not participant sports. Syndicate participant at best. |
| 6 | Craig Fletcher (UK) | **Low** | Esports/gaming tournaments expert (founded Multiplay/Insomnia); disclosed single-angel check $125k (Raw Fury, 2018) — oversized for rung 1 and sector is games, not real-world sport. Tournament-operations perspective only. |
| 7 | Oluwatosin Abiodun Falae (Nigeria) | **Low** | Football scout/founder (Royal Football Academy, ScoutIQ Africa); ~1 recorded investment; thesis is African football talent/youth development. Geography + sector mismatch for a NW Georgia pickleball pilot. |
| — | Zaza Pachulia | **High (already identified)** | Former Hawks center, sports-tech angel (Shoot 360, Kabata, KLIPY), on AI Lounge. Tag in pipeline listing + LinkedIn connection note. See rung 1. |
| Rung 3+ | David Blitzer (Bolt Ventures / HBSE Ventures) | Not a $25k check | Multi-million seed participation; racket-sports proof point: Ballers $20M Series A (2025). Approach after pilot traction. |
| Rung 3+ | Ted Leonsis (Monumental Sports) | Not a $25k check | Team owner; led a $6M seed in 2026 per AI Lounge list. Strategic later. |
| Rung 3+ | Mark Cuban | Lottery ticket only | Lists sports tech, invests pre-seed onward; inbound access effectively nil. Tagging in AI Lounge costs nothing; do not plan around him. |

Strategy: fill the $25k from priorities 1–3 (+ Zaza's syndicate network) in small tickets;
use Sargeant/Host as advisor-flavored participants if they engage; reserve Blitzer/Leonsis for
the post-pilot seed conversation. Screenshot list was truncated at Mark Cuban — append any
remaining names when available.
