# CLAUDE.md — RupaWorks Website

Claude Code automatically reads this file from the project root at the start of every session — persistent project context, conventions, and rules belong here.

## Project Context

RupaWorks is a youth-run art-education NPO in Bandung, Indonesia. This repo builds their public marketing site. Full requirements: `docs/PRD.md`. All real content (event copy, team bios, resource links): `docs/CONTENT.md`. Reference screenshots of the current Canva site: `reference/01-hero/`, `reference/02-past-events/`, `reference/03-team/`, `reference/04-resources/` (catalogued in `docs/REFERENCE-ASSETS.md`).

## Tech Stack (do not deviate without asking)

Scaffolded with `create-next-app@latest` — actual installed versions:

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4 — theme is CSS-based: brand tokens live in `@theme` in `app/globals.css` (there is no `tailwind.config.ts`). Never hardcode hex inside components.
- Framer Motion (`framer-motion`) for all animation
- Lucide React for icons
- Deploy target: Vercel

> Note: `AGENTS.md` (auto-written by `next dev`) warns that Next 16 has breaking changes vs. older docs — bundled docs are in `node_modules/next/dist/docs/`.

## Design Tokens

These are the exact values from the brand artwork, not eyedropped from screenshots.

```css
--color-bg-navy: #0f1a2e;
--color-lime: #b8ff03;
--color-orange: #f5763e;
--color-sky-blue: #0693d3;
--color-text-light: #e8f2d8;
```

Defined once in the `@theme` block of `app/globals.css` (as `--color-navy`, `--color-lime`, `--color-orange`, `--color-sky`, `--color-cream`, plus navy tints). Reference them everywhere via Tailwind utilities (`bg-navy`, `text-lime`, …). Never introduce a new ad-hoc color without adding it to `@theme` first.

**Typography:** Display font must be rounded/characterful (matches the bubbly logo wordmark) — explicitly avoid Inter, Roboto, Arial, or system-ui as the heading font. Body font should be clean and highly legible, 16px minimum base size.

> The original Canva artwork uses **Cocomat Pro Bold** (display), **WC Mano Negra Bta Bold** (the brush script tagline) and **Helvetica LT Pro** (body) — all commercial licences, embedded as TrueType subsets in `rupaworks assets/RW assets.pdf`.
>
> The wordmark and tagline use the **real fonts**, not a stand-in: `scripts/extract-brand-type.mjs` reads the embedded subsets and converts them to SVG outlines (a font converted to paths, not a webfont — the program never leaves this machine). The wordmark lives inline in `components/brand/wordmark-paths.ts` (generated, do not hand-edit); the tagline is `public/brand/tagline.svg`. Both are wired in `components/brand/logo.tsx` and `components/sections/hero.tsx`.
>
> Section headings still use **Baloo 2**: the embedded Cocomat subset only contains the glyphs the PDF happened to use (no `g`, `i`, `h`, `d`), so it cannot render arbitrary text — and headings need to stay live text for search and screen readers regardless.

**Orange counters are the brand signature.** Letters with an enclosed counter —
o, e, p, a, g, b, d, q — carry an orange fill in that counter against lime type.
Apply it with `<CounterText>` (`components/brand/counter-text.tsx`), and only on
**section headings and the wordmark**: card titles and member names are plain
lime in the reference, and peppering those would turn a signature into a tic.

The fill is painted *behind* the glyph (`-z-10` inside an `isolate`d letter box),
so the letter itself masks it and only the counter shows. That is what makes it
read as a filled letter rather than a circle stuck on top — and it means a fill
can be drawn larger than the counter, since the glyph clips the overspill. Two
constraints follow: the fill must stay inside the letter's outer silhouette, and
it must not reach an open aperture (the `e` is the one to watch — everything
below its crossbar is open, so its fill is an *ellipse* sitting on the bar, not
a circle).

This approximation is only needed for Baloo 2 headings. The wordmark doesn't
need it at all — its counters are the real glyph contours from the Cocomat
outlines (see the font note above), so they're exact by construction.

The geometry is tuned per letter for Baloo 2. Changing the display font means
re-tuning `COUNTERS`, and re-checking both extremes of scale: the hero lockup
(~144px) and the header lockup (~18px).

**Fluid type needs a real CSS rule, not an arbitrary class.** Tailwind's scanner
silently drops a `text-[clamp(...)]` candidate, so the element falls back to its
inherited size — which looks like the change simply did nothing, or made the
text *smaller*. The hero wordmark uses `.logo-hero` in `globals.css` for exactly
this reason.

**Decorative marks are real artwork, not approximations.** The scribbles, star-bursts and flowers were extracted as vector paths from `rupaworks assets/RW assets.pdf`. Don't hand-draw replacements — if a new shape is needed, check the PDF first.

**Texture:** Navy backgrounds get a subtle grain/noise overlay (SVG pattern or CSS filter — keep it cheap, not a large raster image).

## Animation

Full spec (what to build, what to explicitly skip, and why): `docs/ANIMATION-SPEC.md`. Read this before implementing any scroll/parallax/reveal behavior — it scopes the motion direction (inspired by a heavier reference site, but deliberately cut down for performance) and lists exact effects that are in vs. out of scope.

## Aesthetic Rules

- Commit fully to "playful maximalist youth-creative" — hand-drawn scribble doodles, star-burst accents, dense personality. This is explicitly NOT a minimal corporate/SaaS aesthetic.
- No purple gradients, no generic centered-card minimalism, no emoji as functional icons.
- One well-orchestrated entrance animation per section beats scattered micro-interactions everywhere.

## Code Conventions

- Content lives in typed data files (`lib/content.ts`) — components read from these, never hardcode event/team/link data inline in JSX. This keeps future content updates a data-file edit, not a component rewrite. The route table lives there too (`nav`), so adding a page updates the header, footer, home teasers and sitemap at once.
- **No em dashes in user-visible copy.** Use a period, comma, or colon instead. This applies to `lib/content.ts` and any hardcoded JSX string — not to code comments, which are not the website.
- **Never invent a fact to fill a slot.** Missing URLs stay `#` and render a "link pending" note; the Instagram handle stays empty and the footer renders nothing; there is no student-reach figure because none was ever supplied. A visible placeholder is always better than a plausible fabrication.
- Navigation is real routing (`next/link`), not in-page anchors. Anything reading `nav` gets this for free.
- Every animated property must be `transform`/`opacity` only — never animate `width`/`height`/`top`/`left` (kills scroll performance).
- Every animation needs a `prefers-reduced-motion` fallback — check `useReducedMotion()` from Framer Motion and simplify/disable accordingly. The global `@media (prefers-reduced-motion)` block in `globals.css` covers the CSS keyframes.
- **Never let an animation gate real content.** The section entrance reveal (`components/reveal.tsx`) is a CSS keyframe with `animation-fill-mode: backwards`, so content is visible by default and the motion is additive. A JS scroll/observer trigger that hides content first will, when it fails, leave the page blank — that happened here and cost the whole event list. Use Framer Motion for motion whose failure is cosmetic (parallax, page transitions, `layoutId` pills), not for revealing content.
- Use `next/image` for every image, always with explicit dimensions or a sized container, to avoid layout shift.
- Filter buttons (Past Events section) must carry real `aria-pressed` state — they are functional controls, not decorative pills.
- Minimum touch target 44×44px on all interactive elements, 8px+ spacing between adjacent ones.
- Mobile-first: write the mobile layout first, then add `md:`/`lg:` overrides. No horizontal scroll at any breakpoint (test 375 / 768 / 1024 / 1440).

## Workflow / How to Work in This Repo

- Work section by section, in the milestone order listed in `docs/PRD.md` §12 — don't attempt the whole site in one pass.
- After each section is built, do a quick pass against the checklist in `docs/QA-CHECKLIST.md` before moving to the next section.
- If a design token, layout question, or content gap comes up mid-build, check `docs/PRD.md` §11 (Open Questions) first — several are already flagged as pending owner input rather than something to guess at.
- Commit after each completed section with a clear message (e.g. `feat: hero section with parallax doodles`).

## Photos

Originals live in `rupaworks assets/` (not served). `npm run assets:import`
resizes and installs them into `public/photos/` using the curated slot map in
`scripts/selected-photos.json`. Change a pick by editing that file and re-running
— never hand-edit files in `public/photos/`.

> Next's dev server caches optimised images aggressively. After re-importing,
> restart `next dev` or you'll keep seeing the previous photo.

## Commands

```bash
npm run dev         # local dev server (http://localhost:3000)
npm run build       # production build (run before every deploy)
npm run start       # serve the production build
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm run assets:import       # install photos from `rupaworks assets/` into public/photos
npm run assets:progressbar  # rebuild the scroll-progress brush strip from `rupaworks assets/progress bar/`
npm run assets:fundraisers  # re-crop fundraiser/artist-spotlight card photos into public/photos
node scripts/shot.mjs <url> mobile desktop   # responsive screenshots + overflow check
node scripts/extract-brand-vectors.mjs       # re-extract decorative vectors from the asset PDF
```

> **Checking mobile:** use `scripts/shot.mjs`, not `chrome --screenshot`. Chrome's
> `--window-size` clamps to roughly 485px on Windows, so a plain screenshot run
> silently renders the *desktop* layout and crops it — a phone layout looks
> broken when it isn't, and a real break goes unseen. `shot.mjs` drives Chrome
> over CDP, sets a true CSS viewport, and reports `scrollW > vw` as a horizontal
> overflow.

> On Windows a running `next dev` locks `.next`, so a concurrent `next build`
> fails with EPERM. Build beside it with `NEXT_DIST_DIR=.next-build npm run build`.

## Project Structure

```
app/
  layout.tsx           root shell — fonts, metadata, JSON-LD, header/footer, skip link
  globals.css          Tailwind import + @theme tokens + grain overlay + reduced-motion
  page.tsx             home: hero + impact stats + teasers + CTA
  events/page.tsx      /events   (wraps PastEvents in Suspense — it reads searchParams)
  team/page.tsx        /team
  resources/page.tsx   /resources
  contact/page.tsx     /contact
  contact/actions.ts   "use server" — contact form validation + Resend delivery
  not-found.tsx        404;  loading.tsx  route loading state
  sitemap.ts / robots.ts / opengraph-image.tsx / icon.png / apple-icon.png
components/
  brand/               logo (real mark + wordmark), starburst, scribble
  sections/            hero, past-events, team, resources, contact, home-teasers
  site-header.tsx      fixed header, scrolled backdrop (client)
  site-nav.tsx         routes, active pill, mobile menu (client)
  page-shell.tsx       shared wrapper for non-home routes
  page-transition.tsx  route-entry fade+rise (client)
  contact-form.tsx     useActionState form (client)
  impact-stats.tsx     figures derived from lib/content
  partner-cta.tsx      closing "work with us" block
  scroll-progress.tsx  fixed top progress bar (client)
  reveal.tsx           whileInView stagger wrapper (client)
  section-heading.tsx  shared heading + starburst trio
  site-footer.tsx
lib/
  content.ts           all copy + typed data + the route table — from docs/CONTENT.md
scripts/
  import-assets.mjs    installs real photos from `rupaworks assets/` into public/photos
  extract-photos.mjs   fallback: crops photos out of the reference screenshots
public/
  brand/               logo mark (full-colour + dark), from the asset PDF
  doodles/             scribble tangles, brush star, arrow — real brand vectors
  photos/              event, hero and resources photography
```
