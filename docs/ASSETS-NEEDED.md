# ASSETS-NEEDED.md — what's still wanted from Alwin

Most of the original list is now resolved: the asset PDF supplied the logo, the
decorative artwork, the exact brand colours and the font names, and 495 original
photographs arrived alongside it. What's left is below.

Priority: **P1** blocks launch · **P2** strong improvement · **P3** nice to have.

---

## Still needed

### 1. Real resource URLs — P1

All six links on `/resources` render as "link pending": RupaWorks Slidedecks
Drive, Sinix Design, Proko, NMA Figure Drawing, Line of Action, Winged Canvas.
One-line edit each in `lib/content.ts`.

### 2. Resend API key — P1

Free tier. Until `RESEND_API_KEY` is set, `/contact` shows a labelled mailto
link instead of the message form — deliberately, so nothing fails silently. See
`.env.example`.

### 3. Photos for SDN Sarijadi 179 – Workshop I — P2

The `SDN SARIJADI 2026 Feb. 4` folder contains one video and no photographs, so
that card is the only place still using a crop from the Canva screenshots. Any
photo from that session fixes it: name it `sarijadi179-i.jpg`, drop it in
`rupaworks assets/`, run `npm run assets:import`.

### 4. A clean hero photograph — P2

The hero currently uses a real classroom shot from the Oct. 1 workshop, which
works well. A photo chosen *for* the hero — wide, with calm space in the middle
for the wordmark — would be better. The original Canva hero image can't be
reused: the logo and artwork are baked into it.

### 5. Body font — P2

| Role | Original | Shipping instead |
|---|---|---|
| Body | **Helvetica LT Pro** | Figtree |

Commercial licence. If RupaWorks licenses it, drop the `.woff2` files into
`public/fonts/` and update the `@theme` block in `app/globals.css`.

**Resolved for the wordmark and tagline** — the embedded Cocomat Pro Bold and
WC Mano Negra Bta Bold subsets in the asset PDF were converted to SVG outlines
(`scripts/extract-brand-type.mjs`), so the hero and header lockup now render in
the actual brand typefaces, not a substitute. Headings elsewhere still use
Baloo 2, since the embedded subsets only contain the glyphs the PDF used.

### 6. Team headshots — P3

Optional. The reference cards are text-only, and the layout reads correctly
without them. To add: name the files `valerie` / `jane` / `michelle` / `keanu`,
run the import, then set `image: "/photos/team-<name>.webp"` on that member in
`lib/content.ts`.

### 7. An SVG of the logo mark — P3

The current file is a 600px PNG extracted from the PDF, sharp at every size the
site uses. Vector would be cleaner and smaller.

---

## Resolved

- **Logo** — the paintbrush-figure mark was extracted from the asset PDF and now
  drives the header lockup, hero, favicon, Apple touch icon and share card.
  `public/brand/`.
- **Decorative artwork** — the blue scribble tangles, lime star-bursts, flower
  trio and hand-drawn arrow are the real brand shapes, pulled from the PDF as
  vector paths rather than approximated. `public/doodles/` and
  `components/brand/starburst.tsx`.
- **Exact brand colours** — read from the PDF's own fill operators and applied
  to the tokens in `app/globals.css` (lime `#b8ff03`, sky `#0693d3`, orange
  `#f5763e`). No more eyedropped guesses.
- **Workshop photography** — six of the seven workshops now use real originals,
  picked from the 495 supplied. See `docs/REFERENCE-ASSETS.md`.
- **Instagram** — [@rupa.works](https://www.instagram.com/rupa.works/), linked
  in the footer and on the contact page.
- **Contact email** — rupaworkss@gmail.com, live on the contact page and in the
  footer. The "placeholder" notice is gone.
- **Wordmark and tagline typefaces** — Cocomat Pro Bold and WC Mano Negra Bta
  Bold, converted to outlines from the subsets embedded in the asset PDF. See
  `docs/REFERENCE-ASSETS.md`.
