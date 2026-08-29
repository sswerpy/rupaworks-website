# QA-CHECKLIST.md

Run through this after building each section, and again in full before deploying.

## Visual / Brand
- [ ] Uses only the defined CSS variable colors — no ad-hoc hex values in components
- [ ] Display font is distinctive (not Inter/Roboto/Arial/system-ui)
- [ ] Doodle/star-burst decorative elements present and on-brand, not generic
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
- [ ] No horizontal scroll at 375px, 768px, 1024px, 1440px
- [ ] Touch targets ≥44×44px with ≥8px spacing
- [ ] No layout shift on image load (dimensions/containers reserved)
- [ ] Tested in both portrait and landscape on mobile widths

## Performance
- [ ] All images use `next/image`
- [ ] Below-the-fold content lazy-loaded
- [ ] No unused/duplicate font weights loaded

## Content
- [ ] Copy matches `docs/CONTENT.md` exactly (no paraphrasing of factual details like dates/locations)
- [ ] Placeholder sections (Contact, Fundraisers, Artist Spotlight) clearly marked as pending, not silently left broken
