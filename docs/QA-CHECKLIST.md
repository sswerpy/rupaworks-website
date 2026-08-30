# QA-CHECKLIST.md

Run through this after building each section, and again in full before deploying.

## Visual / Brand
- [ ] Uses only the defined CSS variable colors — no ad-hoc hex values in components
- [ ] Display font is distinctive (not Inter/Roboto/Arial/system-ui)
- [ ] Doodle/star-burst decorative elements are the real extracted artwork, not generic shapes
- [ ] A variety of marks is used — the same star repeated everywhere reads as stamped
- [ ] Decorative marks don't collide with headings or the wordmark at any width
- [ ] Section headings and the wordmark carry the orange counter discs; card titles and names do not
- [ ] Grain/noise texture applied to navy backgrounds where appropriate

## Animation
- [ ] All animated properties are `transform`/`opacity` only
- [ ] `prefers-reduced-motion` respected — verify by toggling OS setting
- [ ] Entrance/scroll animations use ease-out, 150–400ms range
- [ ] No more than 1–2 key animated elements per view (nothing feels chaotic/overwhelming)
- [ ] Max 2 parallax layers per section (per `docs/ANIMATION-SPEC.md` — no WebGL, no 4+ layer stacks)
- [ ] Entrance reveals use `once: true` (don't re-trigger on scroll-back)
- [ ] Tested with Chrome CPU throttling (4x) or an actual mid-range phone — not desktop-only

## Accessibility
- [ ] Color contrast checked for every text/background pair (4.5:1 body, 3:1 large text)
- [ ] All interactive elements have visible focus rings
- [ ] All meaningful images have descriptive alt text
- [ ] Heading hierarchy is sequential (no skipped levels)
- [ ] Filter buttons expose `aria-pressed` state
- [ ] Full keyboard navigation works (tab order matches visual order)

## Layout / Responsive
- [ ] No horizontal scroll at 320px, 390px, 768px, 1440px — check with
      `node scripts/shot.mjs <url> mobile-sm mobile tablet desktop`, which reports
      `scrollW > vw`. Do **not** trust `chrome --screenshot --window-size`: it
      clamps to ~485px on Windows and crops the desktop layout instead.
- [ ] Touch targets ≥44×44px with ≥8px spacing
- [ ] No layout shift on image load (dimensions/containers reserved)
- [ ] Tested in both portrait and landscape on mobile widths

## Performance
- [ ] All images use `next/image`
- [ ] Below-the-fold content lazy-loaded
- [ ] No unused/duplicate font weights loaded

## Routing & navigation
- [ ] Every header/footer nav link changes the URL and renders a distinct page
- [ ] Active route is visually indicated and carries `aria-current="page"`
- [ ] Mobile menu is reachable and every route works from it at 375px
- [ ] Browser back/forward behave correctly, including after filtering events
- [ ] `/events?category=fundraisers` loads with that filter already applied
- [ ] An unknown URL renders the 404 page, not a crash
- [ ] Skip-to-content link appears on first Tab and jumps to `#main`

## SEO
- [ ] Every route has a unique `<title>`, description and canonical URL
- [ ] `/sitemap.xml` and `/robots.txt` resolve and list the real origin
- [ ] OpenGraph card renders at `/opengraph-image` and looks right at small sizes
- [ ] JSON-LD parses (paste into Google's Rich Results Test)

## Contact form
- [ ] With no `RESEND_API_KEY`, the mailto fallback shows and is clearly labelled
- [ ] Empty submit shows per-field errors, wired via `aria-describedby`
- [ ] Errors and success are announced (`aria-live`), not just shown
- [ ] Typed values survive a failed submit
- [ ] Submit button shows a pending state and cannot be double-fired

## Content
- [ ] Copy matches `docs/CONTENT.md` exactly (no paraphrasing of factual details like dates/locations)
- [ ] Placeholder content (resource URLs, contact address, Fundraisers, Artist Spotlight) clearly marked as pending, not silently left broken
- [ ] No invented facts anywhere — no made-up handles, URLs, or figures standing in for missing data
