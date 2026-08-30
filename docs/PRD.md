# RupaWorks Website — Product Requirements Document

## 1. Summary

RupaWorks is a Bandung, Indonesia highschool student collective ("inspiring creative youth") that runs free art workshops for younger students at partner schools. The current site lives on Canva and needs to be rebuilt as a real, deployed web app.

**Owner:** Alwin Sastrasumita (supervisor of the NPO)
**Build tool:** Claude Code
**Hosting:** Vercel

## 2. Goals

- Give RupaWorks a professional, fast, real website (not a Canva page) that credibly represents the org to schools, parents, and potential partners/sponsors
- Showcase past events (workshops, fundraisers, artist spotlights) as social proof of impact
- Make it easy for visitors to learn who runs RupaWorks and how to get in touch
- Preserve and elevate the existing hand-drawn, playful, youth-creative visual identity — this is a differentiator, not something to sand down into generic template design

## 3. Non-Goals (out of scope for v1)

- No CMS/admin panel — content is hardcoded/data-file-driven for now; a CMS can be a v2 consideration if the events list grows large
- No database and no user accounts. Server-side code is limited to a single Server Action that relays the contact form to an email provider — there is nothing to persist and nothing to log in to.
- No e-commerce or donation processing (a "donate" link/CTA to an external platform is fine if requested later, but no in-house payment handling)
- No multi-language support (English content only, per source material)

## 4. Users

- **Prospective partner schools** — evaluating whether to invite RupaWorks to run workshops
- **Parents/students** — curious about past workshops or the team behind them
- **Potential donors/sponsors** — assessing legitimacy and track record
- **RupaWorks team members** — will reference this site when introducing the org

## 5. Success Criteria

- Site loads fast and scores well on Core Web Vitals (no layout shift, quick LCP on hero)
- Fully responsive — no horizontal scroll or broken layout from 375px to 1440px+
- Accessible — passes basic WCAG AA checks (contrast, keyboard nav, alt text)
- Visually distinctive — someone landing on the site should immediately register "youth art collective," not "generic startup landing page"
- Deployable to Vercel with zero manual config beyond connecting the repo

## 6. Scope — Sections (v1 / MVP)

| Section | Route | Status | Notes |
|---|---|---|---|
| Hero | `/` | Content ready | See `CONTENT.md` §1 |
| Past Events | `/events` | Partially ready | Workshops content ready; Fundraisers & Artist Spotlight are placeholder categories pending more material |
| Our Team | `/team` | Content ready | 4 members confirmed |
| Art Resources | `/resources` | Content ready | 6 curated external links |
| Contact | `/contact` | **Partially defined** | Form + email built; final address pending Alwin — see Open Questions |

## 7. Functional Requirements

1. **Hero section** with animated doodle/parallax background elements and a scroll cue.
2. **Past Events section** with three functional filters (Workshops / Fundraisers / Artist Spotlight) that filter a card list client-side — not just decorative buttons.
3. **Team section** displaying member name, role (Founder vs. Core Member visually distinguished), and bio.
4. **Art Resources section** listing external links with descriptions, opening in new tabs.
5. **Contact page** with an email contact method and a working message form (see §7a).
6. **Multi-page routing** — each section is its own route with its own URL, title and description. The home page carries the hero, an impact strip and teaser cards linking onward. Navigation is real page navigation, not anchor scrolling.

   > Reversed from the original v1 decision (single-page scroll, no routes) at the owner's request. Distinct URLs make sections linkable and shareable, and give each one its own search-engine entry.
7. Fully responsive across mobile/tablet/desktop, including a working mobile navigation menu.
8. **SEO baseline** — per-route metadata, canonical URLs, generated OpenGraph share cards, `sitemap.xml`, `robots.txt`, and JSON-LD organization schema.

### 7a. Contact form

- Three fields (name, email, message), server-side validated, with inline errors announced to assistive tech.
- Submitted through a Next.js Server Action; delivery via Resend (`RESEND_API_KEY`).
- **Degrades honestly:** with no API key configured, the page shows a labelled `mailto:` link instead of a send button — never a button that silently fails.
- Honeypot field for basic spam resistance. No stored submissions.

## 8. Non-Functional Requirements

- **Performance:** optimized images (`next/image`), lazy-loaded below-the-fold content, no layout shift
- **Accessibility:** WCAG AA color contrast, visible focus states, semantic heading order, alt text on all meaningful images, `aria-pressed` on filter buttons
- **Motion:** all animation respects `prefers-reduced-motion`; transform/opacity only (no layout-triggering animation properties)
- **Maintainability:** content (events, team members, links) stored in structured data files (e.g. `content.ts`/JSON), not hardcoded inline in JSX, so future updates don't require touching component logic

## 9. Tech Stack

- Next.js 14+ (App Router), TypeScript
- Tailwind CSS (custom theme via CSS variables — see `CLAUDE.md` for tokens)
- Framer Motion (scroll/parallax/reveal animation)
- Lucide React (icons — no emoji as functional icons)
- Vercel (hosting)

## 10. Design Direction

Dark navy background, lime/orange/sky-blue accent palette, hand-drawn scribble doodle line art, star-burst decorative accents, grainy texture overlay, playful rounded display typography. Full detail in `CLAUDE.md` and the reference screenshots in `reference/01-hero/` through `reference/04-resources/`.

## 11. Open Questions (need Alwin's input before final polish)

1. What should the Contact section actually contain — email only, or also Instagram/other socials? *(Form and email method are built; `contact.email` in `lib/content.ts` is still a placeholder, and `socials` ships with an empty URL so the footer renders nothing rather than an invented handle.)*
2. Do Fundraiser and Artist Spotlight event categories have real content yet, or should the filters ship with only Workshops populated (and the other two showing an empty state) for now?
3. ~~Is there a clean, high-resolution logo file available?~~ **Resolved** — the mark was supplied in `rupaworks assets/RW assets.pdf` and is now used site-wide (`public/brand/logo-mark.png`). The wordmark is set in Cocomat Pro Bold, a commercial licence; the site uses Baloo 2 as a free stand-in.
4. Is a custom domain planned, or is the default Vercel subdomain fine for now?

## 12. Milestones

1. Project scaffold + design tokens + fonts configured
2. Hero section built and animated
3. Past Events section built with working filters and real content
4. Team + Art Resources sections built
5. Contact page built with a working form
6. Multi-page routing, navigation, and the SEO baseline
7. Full accessibility/performance/responsiveness audit pass
8. Deploy to Vercel
