# ROADMAP.md — RupaWorks Website Build

Step-by-step plan from reference material to deployed site. Every task is tagged by owner:

- **[You]** — your decision, your asset, your review, or an account/DNS action only you can do
- **[Claude]** — built in the Claude Code session; you kick each phase off, then review the output
- **[Done]** — already complete

Phases run in order (milestone order from `PRD.md` §12) — don't run ahead. Claude never commits
or deploys without you asking.

---

## The whole map

| # | Phase | Your part |
|---|---|---|
| 00 | Before you start | all yours — 5 decisions + assets that gate the build |
| 01 | Scaffold & foundation | review the result |
| 02 | Hero | test on a real phone |
| 03 | Past Events | proofread every card |
| 04 | Team & Art Resources | supply real URLs |
| 05 | Contact | finalize content with Alwin |
| 05b | Multi-page routing, nav, SEO, assets | review the new pages |
| 06 | Full audit | final device pass + Lighthouse |
| 07 | Deploy & handoff | mostly yours |

---

## Phase 00 — Before you start

Nothing here blocks Claude from scaffolding, but the build can't finish until these land. Start
gathering now.

- **[You]** Decide what the **Contact** section contains — email only, or also Instagram / other socials. *(PRD §11 Q1)*
- **[You]** Get the **6 real resource URLs** from Alwin: RupaWorks Slidedecks Drive, Sinix Design, Proko, NMA Figure Drawing, Line of Action, Winged Canvas. Until then the links ship as `#`. *(CONTENT.md §4)*
- **[You]** Confirm **Fundraisers** and **Artist Spotlight** ship as empty "coming soon" states for v1 — filter UI visible, no entries. *(PRD §11 Q2)*
- **[You]** Provide a clean **high-res logo file** (SVG preferred), separate from the one baked into the hero photo. *(PRD §11 Q3)*
- **[You]** Decide the **domain** — custom domain or the default `*.vercel.app` subdomain. If custom, have your registrar login ready for DNS. *(PRD §11 Q4)*
- **[You]** Sort out **photos** — crop the 7 individual event photos out of the composite screenshots in `reference/02-past-events/`, plus a clean hero photo. *Or* hand Claude the original full-res files and it will place and size them. Team photos too if you want faces on the cards.
- **[You]** Create an empty **GitHub repo** for the project — or tell Claude to just `git init` locally and connect a remote later.

---

## Phase 01 — Scaffold & foundation

A running Next.js app that already looks like RupaWorks, before any section exists.

- **[Done]** Reorganised the asset dump into a repo layout (`CLAUDE.md` at root, `docs/`, `reference/`) and read every doc + screenshot.
- **[Claude]** `git init` + a Next.js `.gitignore`. Skip if you made a GitHub repo — clone that instead.
- **[Claude]** Scaffold **Next.js 14** (App Router, TypeScript) with Tailwind CSS.
- **[Claude]** Add **Framer Motion** and **Lucide React**.
- **[Claude]** Define the 5 brand tokens as CSS variables in `globals.css` and wire them into `tailwind.config.ts` — navy, lime, orange, sky-blue, text-light. No hardcoded hex in components after this.
- **[Claude]** Choose and load the **display + body fonts** via `next/font` — rounded characterful display, clean 16px-min body. Not Inter / Roboto / Arial / system-ui.
- **[Claude]** Build the cheap **grain / noise overlay** for navy backgrounds (SVG pattern or CSS filter, not a big raster).
- **[Claude]** Create typed **content data files** (`lib/content.ts`) from `CONTENT.md` — events, team, resources. Components read from these; nothing hardcoded in JSX.
- **[You]** Run the dev server and **review the foundation** — do the fonts, colors, and texture read as RupaWorks? Flag anything off before sections get built on top.

---

## Phase 02 — Hero section

Full-bleed classroom photo, logo lockup, tagline, two-layer doodle parallax, scroll cue.

- **[Claude]** Build the hero layout — full-bleed photo + dark overlay, logo lockup, tagline *"inspiring creative youth."*, and the *"learn more about our initiative"* scroll cue.
- **[Claude]** Add scribble-doodle and star-burst SVG accents with **two-layer parallax** (background slow, one foreground faster) via `useScroll` / `useTransform`, animating `translateY` only. No WebGL, max 2 layers.
- **[Claude]** Add the thin fixed **scroll-progress bar** at the top of the viewport (`scaleX` driven by `useScroll`).
- **[Claude]** `prefers-reduced-motion` fallback — parallax static, reveals instant, progress bar stays.
- **[Claude]** QA pass against `QA-CHECKLIST.md`.
- **[You]** Check the hero on **an actual mid-range phone** (or Chrome 4× CPU throttle) — the animation spec requires this, not desktop-only. If it's janky, tell Claude to cut the parallax here.
- **[Claude]** Commit — `feat: hero section with parallax doodles`.

---

## Phase 03 — Past Events section

Event cards, three *working* category filters, honest empty states, staggered reveal.

- **[Claude]** Build the event card component + section intro copy; wire the **7 Workshop entries** from the data file (SRMP 11 I–III, SDN Sarijadi 179 I–IV).
- **[Claude]** Functional **filter buttons** — Workshops / Fundraisers / Artist Spotlight — with real `aria-pressed` state, client-side filtering, ≥44px targets and ≥8px spacing.
- **[Claude]** Clear **"coming soon" empty states** for Fundraisers and Artist Spotlight — marked pending, not silently broken.
- **[Claude]** Staggered entrance reveal — `whileInView`, `viewport={{ once: true }}`, ~60–100ms per child.
- **[Claude]** QA pass + commit.
- **[You]** **Proofread every card** against `CONTENT.md` — dates and locations must match exactly, no paraphrasing of factual details.

---

## Phase 04 — Team & Art Resources

Member cards with Founder / Core Member distinction; external link list opening in new tabs.

- **[Claude]** **Team cards** — name, role, bio — with Founder visually distinguished from Core Member (4 members).
- **[Claude]** **Art Resources list** — 6 links with descriptions, opening in new tabs with `rel="noopener"`.
- **[You]** Hand over the **real resource URLs** (from Phase 00) so Claude can drop them into the data file. If they're not ready, the section ships with `#` and you paste them later.
- **[Claude]** Entrance reveal, QA pass, commit.
- **[You]** Confirm the 4 bios and 6 resource descriptions read correctly against `CONTENT.md`.

---

## Phase 05 — Contact section

Email contact method at minimum. Content is still undefined — build it without blocking.

- **[You]** **Finalize the contact content** with Alwin — at least an email address, plus any socials decided in Phase 00.
- **[Claude]** Build the Contact section from whatever's confirmed. If content is still pending, ship a **clearly-marked placeholder** (email method minimum) rather than a broken or missing section.
- **[Claude]** Commit.

---

## Phase 05b — Multi-page routing, navigation, SEO & real assets

Reverses the original single-page decision at the owner's request, and brings in
the supporting pieces a real site needs.

- **[Done]** Split the scroll into routes — `/`, `/events`, `/team`, `/resources`, `/contact` — with the home page carrying the hero, impact stats and teaser cards.
- **[Done]** Real navigation: `next/link` routing, active-page state, and a **mobile menu** (the old header hid its links entirely below 640px, so phones had no navigation at all).
- **[Done]** 404 page, route loading state, skip-to-content link.
- **[Done]** SEO baseline — per-route metadata and canonicals, generated OpenGraph card, `sitemap.xml`, `robots.txt`, JSON-LD, favicon from the real logo mark.
- **[Done]** Contact form via a Server Action, with a mailto fallback when no email key is set.
- **[Done]** Impact stats (derived from the content file), shareable filter URLs, "partner with us" CTA.
- **[Done]** Installed the real **logo mark** from `rupaworks assets/RW assets.pdf` — resolves Phase 00's logo item and PRD §11 Q3.
- **[You]** Create a **Resend account** (free tier) and put `RESEND_API_KEY` in the Vercel project. Until then the contact page shows a mailto link instead of the form.
- **[You]** Drop the **original photos** into `rupaworks assets/` and run `node scripts/import-assets.mjs` — see that folder's README for the filenames. The site currently uses stand-ins cropped from the Canva screenshots.
- **[You]** Still wanted: a **clean hero photo** (the reference one has artwork baked over it), the **6 resource URLs**, the **real contact email**, and the **Instagram handle**.

---

## Phase 06 — Full audit pass

One sweep across the whole page before it goes live.

- **[Claude]** **Accessibility** — contrast (4.5:1 body, 3:1 large text), visible focus rings everywhere, sequential heading order, alt text on every meaningful image, `aria-pressed` on filters, full keyboard nav in visual order.
- **[Claude]** **Performance** — every image via `next/image` with reserved dimensions, below-the-fold content lazy-loaded, no duplicate font weights, check LCP and CLS.
- **[Claude]** **Responsive** — no horizontal scroll at 375 / 768 / 1024 / 1440, touch targets ≥44px, portrait and landscape.
- **[Claude]** Full run through `QA-CHECKLIST.md`, top to bottom.
- **[You]** **Final review** on your own devices; run Lighthouse if you can and share the scores.

---

## Phase 07 — Deploy & handoff

Live on Vercel, signed off by Alwin, easy for you to keep updating.

- **[You]** **Push the repo to GitHub** (if it isn't already there).
- **[Claude]** Verify `npm run build` passes clean — no type errors, no lint failures.
- **[You]** **Connect Vercel** — log in, import the GitHub repo, deploy. No manual config beyond connecting the repo.
- **[You]** If using a **custom domain** — add it in Vercel and set the DNS records at your registrar.
- **[You]** Send the live URL to **Alwin for sign-off**.
- **[You]** As Alwin delivers the rest — resource URLs, contact details, Fundraiser / Artist Spotlight entries — paste them to Claude. Each is a **data-file edit**, not a rebuild.

---

## Source of truth

- `PRD.md` — scope, milestones, open questions
- `CONTENT.md` — all copy
- `ANIMATION-SPEC.md` — motion direction (in vs. out of scope)
- `QA-CHECKLIST.md` — per-section checks
- `CLAUDE.md` — conventions & design tokens

If a design or content question comes up mid-build, check `PRD.md` §11 first — several are already
flagged as pending Alwin's input, not yours to guess.
