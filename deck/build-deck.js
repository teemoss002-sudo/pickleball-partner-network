/* PPN investor deck — build with: node deck/build-deck.js */
const pptxgen = require("pptxgenjs");
const React = require("react");
const RD = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const fs = require("fs");
const { applyTheme } = require("C:/Users/teemo/.agents/skills/synced/660edf2e-7d1c-4c50-b7e4-7d1535e935f0_db400c56-bb6a-4ffa-a564-4c4b91454b62/pptx/scripts/apply_theme.js");

// ---------- palette (from the live prototype) ----------
const NAVY = "0B1E35", NAVY2 = "122C4C", LIME = "B8E62E", LIME2 = "8FCE00";
const INK = "16202E", MUT = "677586", LINE = "DFE6EC", BG = "F4F6F8";
const WHITE = "FFFFFF", ICE = "A8BDD4", DKMUT = "8FA3B8";
const HEAD = "Arial", BODY = "Calibri";

const THEME = {
  name: "PPN Investor",
  headFontFace: HEAD,
  bodyFontFace: BODY,
  colors: {
    dk1: NAVY, lt1: WHITE, dk2: INK, lt2: BG,
    accent1: LIME, accent2: LIME2, accent3: NAVY2,
    accent4: MUT, accent5: "C99A2E", accent6: "C2410C",
    hlink: LIME2, folHlink: MUT,
  },
};

// Team photos are opt-in: PPN_PHOTOS=1 embeds them (for emailing investors).
// The default build uses initial-circles so the committed deck carries no faces.
const WITH_PHOTOS = process.env.PPN_PHOTOS === "1";
const OUT = WITH_PHOTOS ? "PPN_Investor_Deck_photos.pptx" : "PPN_Investor_Deck.pptx";
const DEMO_URL = "teemoss002-sudo.github.io/pickleball-partner-network";

// ---------- icons ----------
const iconCache = {};
async function icon(name, hex) {
  const key = name + hex;
  if (iconCache[key]) return iconCache[key];
  const svg = RD.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + hex, size: "256" }));
  const buf = await sharp(Buffer.from(svg), { density: 300 })
    .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toBuffer();
  iconCache[key] = "image/png;base64," + buf.toString("base64");
  return iconCache[key];
}
async function iconCircle(slide, name, x, y, d, bg, fg) {
  slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color: bg } });
  const pad = d * 0.26;
  slide.addImage({ data: await icon(name, fg), x: x + pad, y: y + pad, w: d - 2 * pad, h: d - 2 * pad });
}
function card(slide, x, y, w, h, fill, borderColor, r) {
  slide.addShape("roundRect", {
    x, y, w, h, rectRadius: r === undefined ? 0.12 : r,
    fill: { color: fill || WHITE },
    line: { color: borderColor || LINE, width: 1 },
  });
}
function tb(slide, text, opts) {
  slide.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: BODY, valign: "top", align: "left" }, opts));
}
function bullets(items, size, color) {
  return items.map((t, i) => ({
    text: t,
    options: { bullet: true, fontSize: size, color, paraSpaceAfter: 6, breakLine: i < items.length - 1 },
  }));
}

// ---------- deck ----------
async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.title = "Pickleball Partner Network — Investor Deck";
  pres.author = "Tyler Moss";
  pres.company = "Pickleball Partner Network";
  pres.subject = "Pre-seed: $25,000 for 10%";

  // ----- layouts -----
  pres.defineSlideMaster({
    title: "COVER_DARK",
    background: { color: NAVY },
    objects: [
      { text: { text: "Live prototype · " + DEMO_URL, options: { x: 0.9, y: 7.08, w: 8, h: 0.3, fontSize: 9, color: DKMUT, fontFace: BODY, margin: 0 } } },
    ],
    slideNumber: { x: 12.53, y: 7.08, w: 0.4, h: 0.3, fontSize: 9, color: DKMUT, fontFace: BODY, align: "right", margin: 0 },
  });
  pres.defineSlideMaster({
    title: "CONTENT_LIGHT",
    background: { color: WHITE },
    objects: [
      { text: { text: "Pickleball Partner Network · Investor deck · Confidential", options: { x: 0.6, y: 7.1, w: 7, h: 0.3, fontSize: 9, color: MUT, fontFace: BODY, margin: 0 } } },
    ],
    slideNumber: { x: 12.53, y: 7.1, w: 0.4, h: 0.3, fontSize: 9, color: MUT, fontFace: BODY, align: "right", margin: 0 },
  });
  pres.defineSlideMaster({
    title: "CLOSING_DARK",
    background: { color: NAVY },
    objects: [
      { text: { text: "Pickleball Partner Network · Investor deck · Confidential", options: { x: 0.6, y: 7.1, w: 7, h: 0.3, fontSize: 9, color: DKMUT, fontFace: BODY, margin: 0 } } },
    ],
    slideNumber: { x: 12.53, y: 7.1, w: 0.4, h: 0.3, fontSize: 9, color: DKMUT, fontFace: BODY, align: "right", margin: 0 },
  });

  // ================= 1 · COVER =================
  pres.addSection({ title: "Opening" });
  {
    const s = pres.addSlide({ masterName: "COVER_DARK", sectionTitle: "Opening" });
    tb(s, "PRE-SEED · $25,000 FOR 10% EQUITY", { x: 0.9, y: 1.9, w: 8, h: 0.35, fontSize: 13, bold: true, color: LIME, charSpacing: 3 });
    s.addText("Pickleball Partner Network", { isTextBox: true, x: 0.9, y: 2.35, w: 9.9, h: 1.4, fontSize: 48, bold: true, color: WHITE, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    s.addText("The right partner changes the game.", { isTextBox: true, x: 0.9, y: 3.9, w: 9.9, h: 0.7, fontSize: 22, color: LIME, fontFace: BODY, margin: 0, valign: "top", align: "left" });
    // logo motif: lime ball with players icon
    s.addShape("ellipse", { x: 11.05, y: 4.5, w: 1.45, h: 1.45, fill: { color: LIME } });
    s.addImage({ data: await icon("FaUserFriends", NAVY), x: 11.41, y: 4.86, w: 0.73, h: 0.73 });
    tb(s, "The tournament-first partner-matching platform for pickleball.", { x: 0.9, y: 5.55, w: 9.9, h: 0.35, fontSize: 14, color: ICE });
    tb(s, "Tyler Moss · teemoss002@gmail.com · 706-506-8320", { x: 0.9, y: 6.35, w: 9.9, h: 0.35, fontSize: 13, color: ICE });
    s.addNotes("Open: this is a live, playable prototype — not a mockup. The ask is $25k for 10% to fund the real build and a local pilot. Everything in this deck is grounded in the product blueprint.");
  }

  // ================= 2 · PROBLEM =================
  pres.addSection({ title: "Problem" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Problem" });
    s.addText("Doubles sport. Solo discovery.", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const rows = [
      ["FaCommentDots", "Solved today by group chats", "Finding the right partner — right DUPR band, division, distance, schedule — happens in DMs and luck."],
      ["FaTrophy", "Platforms sell registration", "Tournament sites register players; nobody owns the connection between them."],
      ["FaLink", "No partner = no game", "Players sit out events, divisions come up empty, and the sport loses entries it already has."],
    ];
    let y = 1.55;
    for (const [ic, h1, h2] of rows) {
      await iconCircle(s, ic, 0.6, y, 0.46, LIME, NAVY);
      tb(s, [
        { text: h1, options: { fontSize: 15, bold: true, color: NAVY, breakLine: true, paraSpaceAfter: 3 } },
        { text: h2, options: { fontSize: 12, color: MUT } },
      ], { x: 1.3, y: y - 0.05, w: 5.6, h: 1.35 });
      y += 1.55;
    }
    // stat cards
    card(s, 7.4, 1.55, 5.33, 2.2);
    tb(s, "24.3M", { x: 7.75, y: 1.9, w: 3.6, h: 1.0, fontSize: 54, bold: true, color: NAVY, fontFace: HEAD, valign: "middle" });
    tb(s, "U.S. pickleball players in 2025", { x: 7.75, y: 3.0, w: 4.6, h: 0.4, fontSize: 13, color: MUT });
    await iconCircle(s, "FaUsers", 11.7, 1.85, 0.5, BG, NAVY);
    card(s, 7.4, 4.0, 5.33, 2.2);
    tb(s, "7.5M", { x: 7.75, y: 4.35, w: 3.6, h: 1.0, fontSize: 54, bold: true, color: NAVY, fontFace: HEAD, valign: "middle" });
    tb(s, "core players — 8+ games a year", { x: 7.75, y: 5.45, w: 4.6, h: 0.4, fontSize: 13, color: MUT });
    await iconCircle(s, "FaBolt", 11.7, 4.3, 0.5, LIME, NAVY);
    tb(s, "Sources: SFIA 2025 top-line participation report. Core players are PPN's beachhead.", { x: 0.6, y: 6.45, w: 12.13, h: 0.35, fontSize: 10.5, color: MUT });
    s.addNotes("Pickleball is doubles-first, but discovery is still manual. Tournament platforms monetize registration; rating systems publish numbers. Nobody owns the connection layer. 7.5M core players are the beachhead — they play often enough that partner friction is a weekly pain.");
  }

  // ================= 3 · SOLUTION =================
  pres.addSection({ title: "Product" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Product" });
    s.addText("Criteria → scored partners → game on", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    s.addImage({ path: "deck/assets/ppn-hero.png", x: 0.6, y: 1.5, w: 7.5, h: 4.6875,
      shadow: { type: "outer", color: NAVY, blur: 10, offset: 4, angle: 90, opacity: 0.3 } });
    tb(s, "Live at " + DEMO_URL, { x: 0.6, y: 6.3, w: 7.5, h: 0.3, fontSize: 10.5, color: MUT });
    const steps = [
      ["1", "Set hard filters", "Division, DUPR band, distance, availability — eligibility first."],
      ["2", "See scored partners", "Compatibility % with a plain-English “why this match.”"],
      ["3", "Invite → mutual accept", "Both sides confirm — a real partnership, not a wish."],
      ["4", "Schedule & message", "Google Calendar hold + built-in chat with your partner."],
    ];
    let y = 1.55;
    for (const [n, h1, h2] of steps) {
      s.addShape("ellipse", { x: 8.4, y, w: 0.4, h: 0.4, fill: { color: LIME } });
      tb(s, n, { x: 8.4, y, w: 0.4, h: 0.4, fontSize: 14, bold: true, color: NAVY, align: "center", valign: "middle" });
      tb(s, [
        { text: h1, options: { fontSize: 14.5, bold: true, color: NAVY, breakLine: true, paraSpaceAfter: 3 } },
        { text: h2, options: { fontSize: 11.5, color: MUT } },
      ], { x: 8.95, y: y - 0.04, w: 3.78, h: 1.15 });
      y += 1.2;
    }
    s.addNotes("This is the actual product, running in a browser — not a Figma file. An investor can open the link and complete the whole flow in two minutes: filter, get scored matches with explanations, invite, accept, schedule, message. Venues, tournaments and a curated shop are in the demo too.");
  }

  // ================= 4 · MATCHING ENGINE =================
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Product" });
    s.addText("The matching engine is the moat", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const rows = [
      ["FaLock", "Hard filters first", "Eligibility is never scored around: format, gender, age division, DUPR range, distance."],
      ["FaUsers", "Mutual by design", "A match must satisfy both players' stated criteria — not just the searcher's."],
      ["FaLightbulb", "Why this match", "Every result explains itself. Transparency is the trust feature."],
      ["FaShieldAlt", "Reliability score", "Documented behavior only — confirmations and no-shows, never popularity."],
    ];
    let y = 1.5;
    for (const [ic, h1, h2] of rows) {
      await iconCircle(s, ic, 0.6, y, 0.44, LIME, NAVY);
      tb(s, [
        { text: h1, options: { fontSize: 14.5, bold: true, color: NAVY, breakLine: true, paraSpaceAfter: 3 } },
        { text: h2, options: { fontSize: 11.5, color: MUT } },
      ], { x: 1.25, y: y - 0.05, w: 5.9, h: 1.1 });
      y += 1.2;
    }
    tb(s, "Starting weights, tuned with pilot data: Skill 35% · Location 20% · Availability 15% · Style 15% · Goals 10% · Position 5%.",
      { x: 0.6, y: 6.35, w: 6.6, h: 0.6, fontSize: 11, color: MUT, italic: true });
    s.addImage({ path: "deck/assets/ppn-card.png", x: 7.84, y: 1.5, w: 4.4, h: 4.97,
      shadow: { type: "outer", color: NAVY, blur: 10, offset: 4, angle: 90, opacity: 0.3 } });
    s.addNotes("The engine: hard eligibility filters first, then a weighted score, checked mutually for both players, with a plain-English explanation on every result. DUPR is the rating of record — PPN displays it and never presents itself as a rating provider; until API approval, ratings are manual-entry with an unverified badge. Reliability comes only from documented behavior.");
  }

  // ================= 5 · MARKET =================
  pres.addSection({ title: "Market" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Market" });
    s.addText("A doubles sport at national scale", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const stats = [
      ["FaUsers", "24.3M", "U.S. players (2025)", "Total participation is huge — but discovery serves none of them."],
      ["FaBolt", "7.5M", "core players · 8+/year", "The paying, playing, tournament-entering beachhead."],
      ["FaVenus", "43%", "of players are women", "Mixed doubles is a first-class format in PPN, not an afterthought."],
    ];
    const xs = [0.6, 4.74, 8.88];
    for (let i = 0; i < 3; i++) {
      const [ic, num, lab, desc] = stats[i];
      card(s, xs[i], 1.5, 3.84, 2.35);
      await iconCircle(s, ic, xs[i] + 3.0, 1.78, 0.5, i === 1 ? LIME : BG, NAVY);
      tb(s, num, { x: xs[i] + 0.3, y: 1.85, w: 2.6, h: 0.85, fontSize: 44, bold: true, color: NAVY, fontFace: HEAD, valign: "middle" });
      tb(s, lab, { x: xs[i] + 0.3, y: 2.75, w: 3.24, h: 0.35, fontSize: 13, bold: true, color: LIME2 });
      tb(s, desc, { x: xs[i] + 0.3, y: 3.15, w: 3.24, h: 0.6, fontSize: 11, color: MUT });
    }
    tb(s, "Where we start, how we expand", { x: 0.6, y: 4.1, w: 6, h: 0.4, fontSize: 15, bold: true, color: NAVY });
    const chips = [
      ["NW Georgia metro", "100–200 founding players"],
      ["Southeast region", "club + tournament rollout"],
      ["Ecosystem default", "the partner layer for the sport"],
    ];
    const cx = [0.6, 4.86, 9.12];
    for (let i = 0; i < 3; i++) {
      card(s, cx[i], 4.6, 3.5, 1.0, BG, BG);
      tb(s, [
        { text: chips[i][0], options: { fontSize: 13, bold: true, color: NAVY, breakLine: true, paraSpaceAfter: 2 } },
        { text: chips[i][1], options: { fontSize: 11, color: MUT } },
      ], { x: cx[i] + 0.25, y: 4.75, w: 3.0, h: 0.75 });
      if (i < 2) s.addImage({ data: await icon("FaArrowRight", LIME2), x: cx[i] + 3.66, y: 4.93, w: 0.34, h: 0.34 });
    }
    tb(s, "Base case: a profitable niche (1–4k paying players). Upside: the partner + reliability data graph becomes the default layer — and the moat.",
      { x: 0.6, y: 6.05, w: 12.13, h: 0.6, fontSize: 12.5, color: MUT, italic: true });
    s.addNotes("Launch local, prove one metric, then expand. Single-metro launch manages the density risk; recreational mode fills calendars between events. Pricing is a hypothesis to validate in the pilot, not validated willingness-to-pay.");
  }

  // ================= 6 · BUSINESS MODEL =================
  pres.addSection({ title: "Business model" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Business model" });
    s.addText("Freemium — discovery stays free on purpose", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const tiers = [
      { x: 0.6, name: "Free", price: "$0", sub: "Profile · basic search · 3 requests/mo",
        pts: ["Genuinely useful on day one", "Grows the network effect"], hot: false },
      { x: 4.74, name: "Pro", price: "$9.99/mo", sub: "$79.99/year",
        pts: ["Unlimited requests & messaging", "Advanced + tournament filters", "Compatibility insights", "Full calendar sync"], hot: true },
      { x: 8.88, name: "Club", price: "$49–99/mo", sub: "Later — clubs & organizers",
        pts: ["Member rostering", "Filled divisions, less churn"], hot: false },
    ];
    for (const t of tiers) {
      card(s, t.x, 1.5, 3.84, 4.35, WHITE, t.hot ? NAVY : LINE);
      if (t.hot) {
        s.addShape("roundRect", { x: t.x + 2.0, y: 1.72, w: 1.55, h: 0.36, rectRadius: 0.18, fill: { color: LIME } });
        tb(s, "CORE REVENUE", { x: t.x + 2.0, y: 1.72, w: 1.55, h: 0.36, fontSize: 9.5, bold: true, color: NAVY, align: "center", valign: "middle" });
      }
      tb(s, t.name, { x: t.x + 0.3, y: 1.78, w: 2.0, h: 0.45, fontSize: 17, bold: true, color: NAVY, fontFace: HEAD });
      tb(s, t.price, { x: t.x + 0.3, y: 2.3, w: 3.24, h: 0.6, fontSize: 30, bold: true, color: t.hot ? LIME2 : NAVY, fontFace: HEAD });
      tb(s, t.sub, { x: t.x + 0.3, y: 2.95, w: 3.24, h: 0.35, fontSize: 12, color: MUT });
      tb(s, bullets(t.pts, 12, INK), { x: t.x + 0.3, y: 3.45, w: 3.3, h: 2.2 });
    }
    await iconCircle(s, "FaShoppingBag", 0.6, 6.05, 0.4, LIME, NAVY);
    tb(s, "+ Affiliate gear shop — pro-curated picks, live in the demo, zero inventory.", { x: 1.15, y: 6.1, w: 11.5, h: 0.35, fontSize: 12.5, bold: true, color: NAVY });
    tb(s, "Network effect: more players → better matches → more players. Basic discovery stays free so the network can grow around it.",
      { x: 1.15, y: 6.5, w: 11.5, h: 0.35, fontSize: 12, color: MUT, italic: true });
    s.addNotes("Free tier is customer acquisition, not a giveaway — discovery only works with density. Pro unlocks the tournament workflow. Club plans and affiliate revenue come after the pilot. Pricing is the hypothesis we validate with the founding cohort.");
  }

  // ================= 7 · TRACTION & PILOT =================
  pres.addSection({ title: "Traction" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Traction" });
    s.addText("Prove one metric, then scale", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const done = [
      { x: 0.6, t: "Live prototype — playable today", d: "Full flow in the browser: filter → score → invite → schedule → message." },
      { x: 6.83, t: "Approved by Jack Moss, Professional Pickleball Player", d: "Credibility with the hardcore tournament crowd + club distribution." },
    ];
    for (const c of done) {
      card(s, c.x, 1.45, 5.9, 1.5);
      await iconCircle(s, "FaCheckCircle", c.x + 0.3, c.x === 0.6 ? 1.9 : 1.9, 0.5, LIME, NAVY);
      tb(s, c.t, { x: c.x + 1.0, y: 1.7, w: 4.6, h: 0.6, fontSize: 14.5, bold: true, color: NAVY });
      tb(s, c.d, { x: c.x + 1.0, y: 2.3, w: 4.6, h: 0.55, fontSize: 11.5, color: MUT });
    }
    tb(s, "The 16-week build", { x: 0.6, y: 3.2, w: 5, h: 0.35, fontSize: 14, bold: true, color: NAVY });
    const road = [["Wk 1–2", "Foundation"], ["Wk 3–5", "Core"], ["Wk 6–9", "Matching"], ["Wk 10–12", "Comms"], ["Wk 13–14", "Mobile"], ["Wk 15–16", "Pilot"]];
    const rw = (12.13 - 5 * 0.15) / 6;
    for (let i = 0; i < road.length; i++) {
      const rx = 0.6 + i * (rw + 0.15);
      card(s, rx, 3.65, rw, 0.9, BG, BG);
      tb(s, [
        { text: road[i][0], options: { fontSize: 11.5, bold: true, color: NAVY, breakLine: true, paraSpaceAfter: 1, align: "center" } },
        { text: road[i][1], options: { fontSize: 10.5, color: MUT, align: "center" } },
      ], { x: rx, y: 3.78, w: rw, h: 0.65, align: "center" });
    }
    await iconCircle(s, "FaMapMarkerAlt", 0.6, 4.9, 0.44, LIME, NAVY);
    tb(s, "After Rung 1 closes → NW Georgia pilot: 100–200 founding players via clubs and tournaments.",
      { x: 1.25, y: 4.94, w: 11.4, h: 0.4, fontSize: 14.5, bold: true, color: NAVY, valign: "middle" });
    s.addShape("roundRect", { x: 0.6, y: 5.6, w: 12.13, h: 1.05, rectRadius: 0.12, fill: { color: NAVY } });
    await iconCircle(s, "FaBullseye", 1.0, 5.87, 0.5, LIME, NAVY);
    tb(s, "North-star metric: confirmed partnerships that result in real games and tournaments played.",
      { x: 1.75, y: 5.75, w: 10.6, h: 0.75, fontSize: 15, bold: true, color: WHITE, valign: "middle" });
    s.addNotes("Not vanity metrics — the one number that matters is partnerships that actually happen. Supporting funnel: searches → matches shown → invitations → acceptances → scheduled → played → repeat. Subscription revenue follows match success.");
  }

  // ================= 8 · TEAM =================
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Traction" });
    s.addText("Founder + pro at the table", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const team = [
      { x: 0.6, initials: "TM", av: NAVY, fg: WHITE, photo: "deck/assets/tyler.jpg", name: "Tyler Moss", pill: "FOUNDER", pw: 1.5, pillFill: NAVY, pillFg: WHITE,
        pts: ["Built the entire working prototype — product, matching engine, go-to-market", "Owns the $25k raise, pilot execution and partnerships", "teemoss002@gmail.com · 706-506-8320"] },
      { x: 6.83, initials: "JM", av: LIME, fg: NAVY, photo: "deck/assets/jack.jpg", name: "Jack Moss", pill: "ADVISOR · PRO PLAYER", pw: 2.6, pillFill: LIME, pillFg: NAVY,
        pts: ["Professional pickleball player — real distribution into clubs and tournaments", "The credibility to sell this to the competitive tournament crowd", "Founding-club and tournament introductions for the pilot"] },
    ];
    for (const t of team) {
      card(s, t.x, 1.5, 5.9, 4.5);
      s.addShape("ellipse", { x: t.x + 0.37, y: 1.92, w: 1.16, h: 1.16, fill: { color: t.av } });
      if (WITH_PHOTOS && t.photo && fs.existsSync(t.photo)) {
        s.addImage({ path: t.photo, x: t.x + 0.4, y: 1.95, w: 1.1, h: 1.1, rounding: true });
      } else {
        s.addShape("ellipse", { x: t.x + 0.4, y: 1.95, w: 1.1, h: 1.1, fill: { color: t.av } });
        tb(s, t.initials, { x: t.x + 0.4, y: 1.95, w: 1.1, h: 1.1, fontSize: 26, bold: true, color: t.fg, fontFace: HEAD, align: "center", valign: "middle" });
      }
      tb(s, t.name, { x: t.x + 1.7, y: 2.05, w: 4.0, h: 0.5, fontSize: 21, bold: true, color: NAVY, fontFace: HEAD });
      s.addShape("roundRect", { x: t.x + 1.7, y: 2.6, w: t.pw, h: 0.36, rectRadius: 0.18, fill: { color: t.pillFill } });
      tb(s, t.pill, { x: t.x + 1.7, y: 2.6, w: t.pw, h: 0.36, fontSize: 9.5, bold: true, color: t.pillFg, align: "center", valign: "middle" });
      tb(s, bullets(t.pts, 12.5, INK), { x: t.x + 0.4, y: 3.4, w: 5.1, h: 2.4 });
    }
    tb(s, "Tournament-first positioning — built for competitors, not casual rec play.",
      { x: 0.6, y: 6.3, w: 12.13, h: 0.4, fontSize: 12.5, color: MUT, italic: true });
    s.addNotes("Two-person founding team with complementary strengths: Tyler builds and runs it, Jack gives it distribution and credibility in the exact crowd the product is for. Pro-advisor approval was a gate on rung 1 — it's cleared.");
  }

  // ================= 9 · THE ASK =================
  pres.addSection({ title: "The ask" });
  {
    const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "The ask" });
    s.addText("$25,000 for 10% — fund the build and the pilot", { isTextBox: true, x: 0.6, y: 0.4, w: 12.13, h: 0.95, fontSize: 34, bold: true, color: NAVY, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    // deal card
    s.addShape("roundRect", { x: 0.6, y: 1.5, w: 4.4, h: 4.35, rectRadius: 0.12, fill: { color: NAVY } });
    s.addShape("roundRect", { x: 1.0, y: 1.85, w: 1.7, h: 0.36, rectRadius: 0.18, fill: { color: LIME } });
    tb(s, "RAISING NOW", { x: 1.0, y: 1.85, w: 1.7, h: 0.36, fontSize: 10, bold: true, color: NAVY, align: "center", valign: "middle" });
    tb(s, "$25K", { x: 1.0, y: 2.4, w: 3.6, h: 1.1, fontSize: 58, bold: true, color: LIME, fontFace: HEAD, valign: "middle" });
    tb(s, "for 10% equity", { x: 1.0, y: 3.5, w: 3.6, h: 0.45, fontSize: 19, bold: true, color: WHITE });
    tb(s, "$250K post-money", { x: 1.0, y: 3.98, w: 3.6, h: 0.35, fontSize: 14, color: ICE });
    tb(s, "Milestones in ~16 weeks: production MVP → pilot cohort → partnerships played.",
      { x: 1.0, y: 4.6, w: 3.6, h: 1.0, fontSize: 12, color: ICE });
    // use of funds
    tb(s, "Use of funds", { x: 5.4, y: 1.5, w: 7.3, h: 0.4, fontSize: 17, bold: true, color: NAVY, fontFace: HEAD });
    const uses = [
      ["FaHammer", "Lean production build", "Web + iOS/Android, accounts, database, matching, messaging"],
      ["FaMapMarkerAlt", "NW Georgia pilot", "~100–200 founding players recruited via clubs"],
      ["FaGlobe", "Domain & trademark", "Clearance for “Pickleball Partner Network”"],
      ["FaServer", "Hosting & tools", "Infrastructure for the MVP and the pilot"],
    ];
    const ux = [5.4, 9.26], uy = [2.1, 3.85];
    for (let i = 0; i < 4; i++) {
      const x = ux[i % 2], y = uy[Math.floor(i / 2)];
      await iconCircle(s, uses[i][0], x, y, 0.5, LIME, NAVY);
      tb(s, uses[i][1], { x: x + 0.65, y: y - 0.02, w: 2.85, h: 0.35, fontSize: 14, bold: true, color: NAVY });
      tb(s, uses[i][2], { x: x + 0.65, y: y + 0.35, w: 2.85, h: 0.9, fontSize: 11.5, color: MUT });
    }
    s.addShape("roundRect", { x: 0.6, y: 6.0, w: 12.13, h: 0.85, rectRadius: 0.12, fill: { color: BG } });
    await iconCircle(s, "FaFlag", 0.9, 6.2, 0.44, NAVY, LIME);
    tb(s, "MVP is deliberately independent of third-party APIs — approvals accelerate launch, they never gate it.",
      { x: 1.55, y: 6.0, w: 11.0, h: 0.85, fontSize: 13, bold: true, color: NAVY, valign: "middle" });
    s.addNotes("The ask: $25k for 10% at a $250k post-money valuation. Funds go to the lean production build and the NW Georgia pilot — the pilot is what earns the next rung (strategic seed). Honest risk statement: local density (single-metro launch), incumbents (tournament-specific eligibility + mutual matching), API approvals (fallback built in), self-claimed ratings (verification badging + reliability).");
  }

  // ================= 10 · CLOSING =================
  {
    const s = pres.addSlide({ masterName: "CLOSING_DARK", sectionTitle: "The ask" });
    s.addText("The ladder — each rung funds the next", { isTextBox: true, x: 0.6, y: 0.55, w: 12.13, h: 1.1, fontSize: 36, bold: true, color: WHITE, fontFace: HEAD, margin: 0, valign: "middle", align: "left" });
    const rungs = [
      ["RUNG 1 · NOW", "$25k community round", "Live prototype + pro approval — cleared"],
      ["RUNG 2", "Pilot proof", "100–200 players, real games played"],
      ["RUNG 3", "Strategic seed", "Sports-tech seed on pilot metrics"],
      ["RUNG 4", "Ecosystem", "DUPR · tournament platforms · PPA"],
    ];
    const rx = [0.6, 3.74, 6.88, 10.02];
    for (let i = 0; i < 4; i++) {
      s.addShape("roundRect", { x: rx[i], y: 2.3, w: 2.7, h: 1.7, rectRadius: 0.1, fill: { color: NAVY2 } });
      tb(s, rungs[i][0], { x: rx[i] + 0.22, y: 2.5, w: 2.3, h: 0.3, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1 });
      tb(s, rungs[i][1], { x: rx[i] + 0.22, y: 2.82, w: 2.3, h: 0.5, fontSize: 14.5, bold: true, color: WHITE, fontFace: HEAD });
      tb(s, rungs[i][2], { x: rx[i] + 0.22, y: 3.32, w: 2.3, h: 0.6, fontSize: 10.5, color: ICE });
      if (i < 3) tb(s, "→", { x: rx[i] + 2.7, y: 2.9, w: 0.44, h: 0.5, fontSize: 18, bold: true, color: LIME, align: "center", valign: "middle" });
    }
    s.addShape("roundRect", { x: 2.4, y: 4.55, w: 8.5, h: 0.7, rectRadius: 0.35, fill: { color: LIME } });
    tb(s, "Tap the prototype → " + DEMO_URL, { x: 2.4, y: 4.55, w: 8.5, h: 0.7, fontSize: 15, bold: true, color: NAVY, align: "center", valign: "middle" });
    tb(s, "Tyler Moss · teemoss002@gmail.com · 706-506-8320", { x: 0.6, y: 5.6, w: 12.13, h: 0.4, fontSize: 14.5, color: ICE, align: "center" });
    tb(s, "The right partner changes the game.", { x: 0.6, y: 6.3, w: 12.13, h: 0.4, fontSize: 15, italic: true, color: LIME, align: "center" });
    s.addNotes("Close on discipline: we don't pitch rung 3 before rung 1 is closed. The ladder IS the credibility story — $25k funds the pilot, the pilot earns the seed. Leave them with the live link and the contact line.");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("Wrote " + OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
