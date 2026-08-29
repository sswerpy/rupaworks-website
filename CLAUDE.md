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

```css
--color-bg-navy: #0f1a2e;
--color-lime: #c4f000;
--color-orange: #f5893f;
--color-sky-blue: #4fa8e0;
--color-text-light: #e8f2d8;
```

Defined once in the `@theme` block of `app/globals.css` (as `--color-navy`, `--color-lime`, `--color-orange`, `--color-sky`, `--color-cream`, plus navy tints). Reference them everywhere via Tailwind utilities (`bg-navy`, `text-lime`, …). Never introduce a new ad-hoc color without adding it to `@theme` first.

**Typography:** Display font must be rounded/characterful (matches the bubbly logo wordmark) — explicitly avoid Inter, Roboto, Arial, or system-ui as the heading font. Body font should be clean and highly legible, 16px minimum base size.

**Texture:** Navy backgrounds get a subtle grain/noise overlay (SVG pattern or CSS filter — keep it cheap, not a large raster image).

## Animation

Full spec (what to build, what to explicitly skip, and why): `docs/ANIMATION-SPEC.md`. Read this before implementing any scroll/parallax/reveal behavior — it scopes the motion direction (inspired by a heavier reference site, but deliberately cut down for performance) and lists exact effects that are in vs. out of scope.

## Aesthetic Rules

- Commit fully to "playful maximalist youth-creative" — hand-drawn scribble doodles, star-burst accents, dense personality. This is explicitly NOT a minimal corporate/SaaS aesthetic.
- No purple gradients, no generic centered-card minimalism, no emoji as functional icons.
- One well-orchestrated entrance animation per section beats scattered micro-interactions everywhere.

## Code Conventions

- Content lives in typed data files (`lib/content.ts` or `content/*.json`) — components read from these, never hardcode event/team/link data inline in JSX. This keeps future content updates a data-file edit, not a component rewrite.
- Every animated property must be `transform`/`opacity` only — never animate `width`/`height`/`top`/`left` (kills scroll performance).
- Every animation needs a `prefers-reduced-motion` fallback — check `useReducedMotion()` from Framer Motion and simplify/disable accordingly.
- Use `next/image` for every image, always with explicit dimensions or a sized container, to avoid layout shift.
- Filter buttons (Past Events section) must carry real `aria-pressed` state — they are functional controls, not decorative pills.
- Minimum touch target 44×44px on all interactive elements, 8px+ spacing between adjacent ones.
- Mobile-first: write the mobile layout first, then add `md:`/`lg:` overrides. No horizontal scroll at any breakpoint (test 375 / 768 / 1024 / 1440).

## Workflow / How to Work in This Repo

- Work section by section, in the milestone order listed in `docs/PRD.md` §12 — don't attempt the whole page in one pass.
- After each section is built, do a quick pass against the checklist in `docs/QA-CHECKLIST.md` before moving to the next section.
- If a design token, layout question, or content gap comes up mid-build, check `docs/PRD.md` §11 (Open Questions) first — several are already flagged as pending owner input rather than something to guess at.
- Commit after each completed section with a clear message (e.g. `feat: hero section with parallax doodles`).

## Commands

```bash
npm run dev         # local dev server (http://localhost:3000)
npm run build       # production build (run before every deploy)
npm run start       # serve the production build
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
```

## Project Structure

```
app/
  layout.tsx          root layout — fonts (Baloo 2 / Figtree / JetBrains Mono), metadata
  globals.css         Tailwind import + @theme tokens + grain overlay + reduced-motion
  page.tsx            composes the single-page scroll
components/
  brand/              logo, starburst, scribble (decorative SVG)
  sections/           hero, past-events, team, resources, contact
  scroll-progress.tsx  fixed top progress bar (client)
  reveal.tsx           whileInView stagger wrapper (client)
  section-heading.tsx  shared heading + starburst trio
  site-header.tsx / site-footer.tsx
lib/
  content.ts          all copy + typed data (events, members, resources) — from docs/CONTENT.md
```
