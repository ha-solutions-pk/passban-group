# The Passban Group — build + QC record (5 Dec 2026)

## Build
- Project: ~/workspace/income-ladder/build-first/pakistan-property/passban-group-nextjs/
- Next.js 15.5.29 static export. `npm run build` clean (compiled, 4/4 static pages).
- Production output: out/index.html (154,535 bytes). Served locally for QC.
- NOT deployed, NOT pitched (per task). No repo created.

## Verification (the So Smile lesson applied)
- Phone +92 321 7277226 confirmed on FIVE independent sources: the DHA
  official registered-dealer PDF (entry R.P. 6/065), the agency's official
  Facebook page, the Google Business listing, dhaplus.com and
  arempires.com. The stray number 0321-5272626 appears in ONE conflicting
  source only — never used anywhere on the site (grep-verified absent).
- DHA-registered dealer, registration R.P. 6/065 (DHA list). Owner:
  Muhammad Asif Ur Rehman (DHA list; Facebook names him Asif Chaudhry) —
  both names shown in the owner section.
- Address (registered office): Sector 3-AA Commercial, Phase 4, DHA,
  Lahore. Phase 6 and Phase 8 addresses also appear in directories —
  Phase 4 only is used.
- Hours (Google listing): Mon–Sat 10:00 AM – 7:00 PM, Sunday 11:00 AM –
  8:00 PM.
- NO Google rating or review count was found anywhere — none is shown on
  the site (grep-verified: no "out of 5", no "stars" as a rating claim).
  Trust signal is DHA-registered dealer.
- Services (verified): DHA property sale, purchase and rent only.
- The agency has NO website of its own (thepassbangroup.com mentioned on
  tijarco.com does not resolve). This is a first website, not a redesign.
  No email published anywhere — enquiries go to WhatsApp only.
- Featured-property cards are SAMPLES, clearly labelled on-page ("Sample
  listing" badge + "Illustrative example — not a live listing" note on
  each card). Type + phase only — no prices, no sizes, no invented
  details.

## Design
- Deep ink navy #0d1b2a + brass gold #b98a2f, warm stone #faf8f4
  background; Fraunces display serif + Inter. Keyline motif (thin brass
  rule with square posts, like a property boundary line) — distinct from
  the dental clinics' motifs.
- Sections: hero (benefit headline "Find your place in DHA, Lahore.") +
  trust strip (DHA-registered / owner-led / Phase 4 / WhatsApp-first) +
  services (Buy / Sell / Rent, grouped with images) + why-us (dark) +
  owner (monogram AR, no fake portrait) + featured sample properties +
  how-it-works (3 steps) + enquiry form + FAQ (7) + visit us (hours
  table, directions link) + final CTA + footer.
- Enquiry form (name, phone, interest buy/sell/rent, property type,
  message) composes into a WhatsApp message to wa.me/923217277226.
  Floating WhatsApp button + mobile action bar (Call + WhatsApp).

## QC — Playwright 23/23 (passban-qc.py, 1440px + 390px)
- Desktop: title, 0px overflow, single h1, disclaimer visible + dismisses,
  hero heading, DHA registration shown, 10 wa.me links in the DOM,
  no Rs/PKR text, no rating/review claims, stray number absent,
  3 sample listings labelled + 3 sample disclaimers, all reveals fire
  40/40 (stepped slow scroll), FAQ opens, 0 console errors.
- Mobile: 0px overflow, single h1, menu opens, form validation errors,
  form thanks state ("your enquiry is ready in WhatsApp"), success note
  ("Preview form — no enquiry is sent yet"), 0 console errors.
- Screenshots visually reviewed (qc/passban-*.png): hero, full page
  desktop + mobile, menu, form success. Layout clean, no overflow, no
  clipping. "Prefer to talk?" line fixed (was fragmenting across lines
  on mobile) and re-verified.
- Known non-defects (sandbox proxy): all 8 Unsplash images + Google
  Fonts fail in headless Chromium with ERR_TUNNEL_CONNECTION_FAILED.
  All 10 image URLs were curl-verified HTTP 200 before use; they load
  live. The mobile full-page stitched screenshot shows blank bands —
  a stitching artifact of smooth scroll-behavior; clipped viewport
  shots of the same sections render fully, and mobile reveals fire
  40/40.
- First QC run was 21/23: wa.me links 8 (needed 10 — added WhatsApp
  links in the footer and the enquiry section) and one reveal missed
  by the single-jump scroll (QC script now uses the stepped slow
  scroll). Both fixed; re-run 23/23.

## Files for deploy (21 files, incl. package.json, no README.md)
- Manifest: ../passban-group-paths.txt (NUL-delimited, trailing NUL).
- QC script: ../passban-qc.py; screenshots + results: ../qc/.
