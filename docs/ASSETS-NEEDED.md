# ASSETS-NEEDED.md — what's still wanted from Alwin

Priority: **P1** blocks a good-looking result · **P2** strong improvement · **P3** nice to have.

Two of the original P1 items — the logo and the font identification — were
answered by `rupaworks assets/RW assets.pdf`. What's left is below.

---

## ✅ Resolved

### Logo
The paintbrush-as-person mark was extracted from the asset PDF and is now used
site-wide: the header/hero lockup, the favicon, the Apple touch icon and the
OpenGraph share card. Files live in `public/brand/` (full-colour and dark).

*Still nice to have (P3):* a true **SVG** of the mark. The current file is a
600px PNG, which is sharp at every size the site uses it, but vector would be
cleaner and smaller.

### Fonts
Identified from the PDF's embedded font table — no guessing needed:

| Role | Original | Shipping instead |
|---|---|---|
| Display / headings / wordmark | **Cocomat Pro Bold** | Baloo 2 |
| Tagline brush script | **WC Mano Negra Bta Bold** | Baloo 2 (no script substitute) |
| Body | **Helvetica LT Pro** | Figtree |

All three originals are commercial licences. If RupaWorks licenses them, drop
the `.woff2` files into `public/fonts/` and the swap is a few lines in
`app/layout.tsx` plus the `@theme` block in `app/globals.css`.

The tagline is the most visible gap — "inspiring creative youth." is a brush
script in the reference and currently renders in the rounded display face.

---

## 1. Photos — P1

**This is the biggest remaining gap.** `public/photos/` currently holds crops
lifted out of the Canva reference screenshots — they're only ~492px wide and
screenshot-grade.

Drop the originals into `rupaworks assets/` and run:

```bash
npm run assets:import
```

See `rupaworks assets/README.md` for the exact filenames. Files can arrive a few
at a time; anything not supplied keeps its current stand-in.

| Where | What | Spec |
|---|---|---|
| **Hero** | the classroom-workshop photo, **without** logo/text baked in | landscape, ≥ 2400px wide |
| **Past Events** | one photo per workshop (7 total) | ≥ 1400px wide |
| **Art Resources** | one workshop photo for the side panel | ≥ 1200px |
| **Team** (optional) | headshots for the 4 members | ≥ 800px square — the reference cards are text-only, so only if you want faces |

> The hero photo genuinely cannot be recovered from the reference: the logo,
> scribbles and starbursts are composited on top of it, and the cleanest window
> anywhere in that image still contains 3.6% brand-colour pixels. It currently
> reuses a real workshop photo.

## 2. Real content — P1 before launch

- **6 resource URLs** — RupaWorks Slidedecks Drive, Sinix Design, Proko, NMA
  Figure Drawing, Line of Action, Winged Canvas. All currently render as
  "link pending".
- **Contact email** — `hello@rupaworks.org` in `lib/content.ts` is invented and
  marked as a placeholder on the page.
- **Instagram handle / other socials** — the footer and contact page have slots
  built; they render nothing until a URL is filled in.
- **Resend API key** — free tier. Until it's set, the contact page shows a
  mailto link instead of the message form.
- Confirm **Fundraisers / Artist Spotlight** ship as "coming soon" for v1.

## 3. Decorative doodle assets — P2

The blue scribble tangles, lime spiky brush-starbursts and multi-colour 6-petal
flower bursts are currently SVG approximations. The asset PDF did **not** contain
them as images (the section headings in it are live vector text, and the only
raster layers behind them are near-transparent drop shadows).

| Asset | Format |
|---|---|
| Blue scribble / tangle line-art (2–3 variations) | transparent PNG ≥ 1500px, or SVG |
| Lime spiky brush "starburst" (2 sizes) | transparent PNG / SVG |
| 6-petal flower burst — lime, blue, orange | transparent PNG / SVG |
| Hand-drawn circle + down-arrow (scroll cue) | transparent PNG / SVG |

→ `public/doodles/`. Without these the shapes stay clean-vector rather than
hand-painted — close in layout, different in texture.

## 4. Exact brand colours — P3

The tokens in `app/globals.css` are eyedropped approximations. If there's a
brand guide with exact hex values for navy / lime / orange / sky-blue / text,
send them and the tokens get corrected in one place.
