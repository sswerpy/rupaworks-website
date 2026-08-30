# RupaWorks Website Assets — extracted from Canva

Organized reference screenshots pulled from the existing Canva site, grouped by section.

## Brand quick reference
- **Palette:** dark navy (#0f1a2e-ish background), lime green (#c4f000-ish), orange (#f5893f-ish), sky blue accents
- **Style:** hand-drawn scribble/doodle line art, star/asterisk/flower burst accents, rounded playful sans-serif type, grainy noise texture overlay on backgrounds
- **Logo:** paintbrush-as-person icon mark, paired with "RupaWorks" wordmark (lime "R", blue/orange details) and tagline "inspiring creative youth"

## Folders (under `reference/`)
- **reference/01-hero/** — `hero-section.png`: full-bleed classroom photo w/ dark overlay, logo lockup, tagline, "learn more about our initiative" scroll cue
- **reference/02-past-events/** — `past-events-intro-filters.png` (section intro + filter buttons: workshops / fundraisers / artist spotlight) and `past-events-list-1..3.png` (scrollable event entries: photo + title + date/location + description). Real entries so far: SRMP 11 Workshops I–III, SDN Sarijadi 179 Workshops I–IV
- **reference/03-team/** — `our-team.png`: founder + core member cards (name, role tag, short bio)
- **reference/04-resources/** — `art-resources-1..2.png`: "art resources" curated external link list (Google Drive slidedecks, Sinix Design, Proko, NMA Figure Drawing References, Line of Action, Winged Canvas) with photo accompaniment

## Brand asset pack — `rupaworks assets/RW assets.pdf`

The supplied asset PDF contains the real brand files, extracted and installed:

- **Logo mark** — the figure-with-paintbrush that forms the "R". Full-colour and
  dark variants are in `public/brand/`, and the mark drives the favicon and the
  OpenGraph share card. This resolved PRD §11 Q3.
- **Fonts used in the original** (all embedded in the PDF):
  - `Cocomat Pro Bold` — display / headings / wordmark
  - `WC Mano Negra Bta Bold` — the brush script in "inspiring creative youth."
  - `Helvetica LT Pro` — body

  All three are commercial licences, so none ship as webfonts. **Baloo 2** stands
  in for section headings and **Figtree** for body copy.

  The wordmark and tagline are the exception: `scripts/extract-brand-type.mjs`
  reads the embedded Cocomat Pro Bold and WC Mano Negra Bta Bold subsets
  directly and converts them to SVG path outlines — the same thing a designer
  means by "convert to outlines" in Illustrator. The font program never leaves
  this machine; what ships is artwork of RupaWorks' own lockup, not a font
  file. Output: `components/brand/wordmark-paths.ts` (wordmark, inlined — it's
  small and it's LCP content) and `public/brand/tagline.svg` (tagline, ~29kB,
  served as a file). Wired into `components/brand/logo.tsx` and
  `components/sections/hero.tsx`.

  This only works because the embedded subsets happen to contain every glyph
  each string needs (`upaWorks` and `inspiring creative youth.`) — a PDF only
  embeds the glyphs it used, so this approach can't render arbitrary text.
  Section headings therefore stay in Baloo 2.

  The wordmark's counters (the *o*, *p*, *a* fills) come out exact for free:
  they're the glyphs' real inner contours. Section headings can't do this —
  they're live Baloo 2 text — so `components/brand/counter-text.tsx`
  approximates the same look with a positioned disc per letter.
- **Decorative artwork** — pulled out as **vector paths** from the PDF's content
  streams (not traced, not redrawn) by `scripts/extract-brand-vectors.mjs`.
  Which shape sits on which page of the asset PDF, established by walking the
  page tree:

  | Asset page | Object | Shapes | Where they end up |
  |---|---|---|---|
  | 1 | 27 | Big painterly star-burst | `public/doodles/brush-burst.webp` |
  | 2 | 29 | Three rough brush marks | `public/doodles/brush-star-a/-b/-blob.svg` |
  | 3 | 31 | Two clean spiky star-bursts | inlined in `components/brand/starburst.tsx` |
  | 4 | 34 | Hand-drawn scroll-cue arrow | `public/doodles/arrow-down.svg` |
  | 5 | 36 | Lime/sky/orange flower trio | inlined in `components/brand/starburst.tsx` |
  | 8 | 45 | A duplicate of the page-5 trio | unused |

  The page-1 burst is **rasterised**, not kept as a path: at ~46,500 bezier
  points it is 437kB as SVG, and it reads as a texture rather than a crisp
  shape, so a 900px WebP at 86kB is indistinguishable and a fifth the weight.
  The `raster: N` option in the extractor handles this.

  **Placement:** the burst and brush marks (pages 1–2) carry the hero and the
  inner-page backgrounds; the spiky stars (page 3) are the lighter accent; the
  flower trio (page 5) appears *only* beside section headings, as in the
  reference. Don't scatter flowers in backgrounds — that was explicitly undone.
- **Exact brand colours**, read straight off the PDF's fill operators — these
  replaced the eyedropped approximations in `app/globals.css`:

  | Token | Was (eyedropped) | Is (from artwork) |
  |---|---|---|
  | lime | `#c4f000` | `#b8ff03` |
  | sky | `#4fa8e0` | `#0693d3` |
  | orange | `#f5893f` | `#f5763e` |

  The navy scale was already within a shade of the artwork's `#172c47`, so it
  was left alone.
- The section-heading artwork in the PDF is live vector text, not images — the
  only raster layers behind it are near-transparent drop shadows. Headings on
  the site are therefore real text, which is better for search and screen
  readers anyway.

## Photos

495 original workshop photographs were supplied in `rupaworks assets/`, one
folder per workshop. The site uses eight of them, chosen by scoring every image
for sharpness, exposure and aspect and then reviewing the top candidates per
workshop against that workshop's description in `CONTENT.md`. The selection is
recorded in `scripts/selected-photos.json` and applied by
`npm run assets:import` — edit that file and re-run to change a pick.

Two gaps remain:

- **SDN Sarijadi 179 – Workshop I (Feb. 4)** — that folder contains a single
  video and no photographs, so this card still uses its reference-screenshot
  crop. It is the only stand-in left on the site.
- **The hero** uses a real classroom photo from the Oct. 1 workshop. The
  original hero image could not be recovered from
  `reference/01-hero/hero-section.png` at all — the logo, scribbles and
  starbursts are composited on top of it, and the cleanest 500x281 window still
  measures 3.6% brand-colour pixels.

## Status
MVP scope per Alwin (supervisor): hero, past events showcase, contact info section (not yet captured in references), team, art resources. More reference images to follow.
