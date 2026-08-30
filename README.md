# RupaWorks Website

Public marketing site for RupaWorks — a youth-run art-education NPO in Bandung, Indonesia.
Rebuild of the current Canva site as a real, deployed web app.

## Stack

Next.js 14+ (App Router, TypeScript) · Tailwind CSS · Framer Motion · Lucide React · deployed on Vercel.
See `CLAUDE.md` for conventions and design tokens.

## Repo layout

| Path | What |
|---|---|
| `CLAUDE.md` | Project context, tech stack, design tokens, code + workflow conventions |
| `docs/ROADMAP.md` | Step-by-step build plan, every task tagged **[You]** / **[Claude]** / **[Done]** |
| `docs/ASSETS-NEEDED.md` | Checklist of brand assets + photos to upload to match the reference |
| `docs/PRD.md` | Product requirements, scope, milestones, open questions |
| `docs/CONTENT.md` | All real copy (hero, events, team bios, resource links) — source for data files |
| `docs/ANIMATION-SPEC.md` | Scroll/motion direction — what to build, what to skip |
| `docs/QA-CHECKLIST.md` | Per-section QA pass (visual, a11y, perf, responsive, content) |
| `docs/REFERENCE-ASSETS.md` | Catalogue of the Canva reference screenshots |
| `reference/01-hero/` … `04-resources/` | Reference screenshots of the current Canva site |

The app itself is not scaffolded yet — Milestone 1 in `docs/PRD.md` §12.

## Build order (full detail in `docs/ROADMAP.md`)

1. Scaffold + design tokens + fonts
2. Hero (animated doodle/parallax background, scroll cue)
3. Past Events (working Workshops/Fundraisers/Artist Spotlight filters, real content)
4. Team + Art Resources
5. Contact (placeholder — content pending Alwin)
6. Accessibility / performance / responsiveness audit
7. Deploy to Vercel

## Commands

Placeholder until `package.json` exists:

```bash
npm run dev     # local dev server
npm run build   # production build
npm run lint    # lint check
```
