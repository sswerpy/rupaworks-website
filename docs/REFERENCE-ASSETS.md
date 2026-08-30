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

  All three are commercial licences. The site ships free stand-ins: **Baloo 2**
  for display and **Figtree** for body. Licensing the originals and swapping the
  `@theme` font variables in `app/globals.css` is the only change needed for
  exact fidelity.
- **Decorative artwork** — the blue scribble tangles, the lime spiky
  star-bursts, the lime/sky/orange flower trio and the hand-drawn scroll-cue
  arrow were all pulled out as **vector paths** from the PDF's content streams
  (not traced, not redrawn). The tangles live in `public/doodles/` (~20kB each,
  too large to inline); the star-burst and flowers are inlined in
  `components/brand/starburst.tsx`.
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
