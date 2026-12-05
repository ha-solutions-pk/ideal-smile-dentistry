# Ideal Smile Dentistry — Build & QC

Preview website for a pitch (build-first outreach). REDESIGN pitch — the
clinic already has a strong modern site (idealsmiledentistry.pk); this
preview offers a fresher, better-converting design. The current site is
NOT linked from this preview.

## Business (verified, 5 Dec 2026 — brief / own site + Google Business)

- Ideal Smile Dentistry, 185-CCA, DD Phase IV, DHA, Lahore
- Phone/WhatsApp +92 323 4000101 (own site labelled WhatsApp + Google Business)
- Email Idealsmile.dentist@gmail.com exists — deliberately NOT shown
  anywhere (WhatsApp-first only, per brief)
- Hours: Mon–Thu 12:00–8:00 PM, Fri 3:00–9:00 PM, Sat 1:00–6:00 PM, Sun closed
- Rating: 4.8 stars from 322 Google reviews
- Lead dentist: Dr. Aqib Mudassar — DDS (USA), 15 years in the US,
  California board-certified 2003
- Services: smile makeover / Digital Smile Design, cosmetic dentistry,
  implants incl. same-day full-arch, oral surgery, extractions

## Design plan (frontend-design skill)

- Direction: editorial luxury for a US-trained smile-design clinic —
  ivory `#faf7f1`, warm espresso `#241d14`/`#3a2f22`, champagne gold
  `#b08d3e` accent; Fraunces serif display + Inter body. Distinct from
  all previous clinics (forest, plum, navy, terracotta, petrol,
  slate/teal, indigo).
- Memorable element: the hero photo in a tall arch (a smile curve in
  architecture) + gold hairline smile-arc dividers. Primary CTAs are
  dark espresso with white text (gold-on-white fails contrast).
- Sections: hero (arch photo, benefit headline) → count-up stats →
  doctor (monogram AM) → services (3 photo-led + 2 compact) → Digital
  Smile Design 3-step feature (dark band; a real sequence, so numbered
  steps are appropriate) → why-us + fees → new patients → booking form
  → FAQ → visit (hours table) → final CTA.
- NO individual reviews section: no verified review text was supplied,
  so only the aggregate Google rating (4.8, 322) is shown as a stat.
  No prices anywhere — 0 Rs/PKR in the built HTML (verified by grep).

## Build

- Next.js 15 static export, `npm run build` clean (compiled 114s —
  slow because four sibling builds ran concurrently on the shared VM).
- `out/index.html` — 169,104 bytes; `out/` total 1.2M.
- 13 wa.me links, all to wa.me/923234000101 (verified in built HTML
  and in the browser).
- 5 Unsplash images, all curl-verified HTTP 200 before use (same
  images as sibling builds).

## Playwright QC — 27/27 passed (1440px + 390px)

Script: /tmp/qc_ideal.py (served `out/` locally). Checks per width:
0px horizontal overflow; single h1; hero visible; disclaimer present
and dismisses; all 42 reveals fire on a slow stepped scroll; FAQ
opens; form validates empty submit; form composes the exact WhatsApp
URL (`wa.me/923234000101?text=…Test User…03001234567`); form success
state + "Preview form — no request is sent yet"; all wa.me links to
the right number; no JS errors. Mobile menu opens (390px only).

Two first-run failures were QC-script artifacts, not site defects:
(1) jump-scroll skipped reveals — fixed with a slow stepped scroll
(42/42 desktop; mobile needed a longer settle, then 42/42);
(2) `window.open` popup hit the sandbox proxy block on wa.me
(ERR_TUNNEL_CONNECTION_FAILED) — verified instead by stubbing
`window.open` and asserting the composed URL.
Screenshots: hero/services at both widths visually reviewed —
clean layout, serif headlines render, no overflow. External images
render blank in sandbox screenshots only (proxy blocks Unsplash in
headless Chromium); URLs are curl-verified 200 and the same images
render on live sibling deploys.

## Web Interface Guidelines audit (fresh fetch, 5 Dec 2026)

Pass: icon buttons have aria-labels; all form controls labelled;
all images have alt + width/height; hero images fetchPriority high,
below-fold loading lazy; no `transition: all`; no `...` (uses `…`);
every `outline-none` has a focus-ring replacement; reduced-motion
honoured; skip link + single h1 + scroll-mt anchors; touch-action
manipulation; aria-live on form errors; theme-color meta.

## Could not verify

- The clinic's real patient review wording (none supplied) — no
  reviews section built, by design.
- Live rendering of the Unsplash images (sandbox proxy blocks them in
  headless Chromium; curl-verified 200 instead).
- No social profiles (Facebook/Instagram) were supplied for the
  clinic — none linked.
