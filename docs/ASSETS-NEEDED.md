# ASSETS-NEEDED.md — what to upload to match the reference

The current build has the right structure and palette but is missing the **brand
assets** and **real photos** that make the Canva reference look finished. Gather
the items below (Alwin / the RupaWorks brand kit / the original Canva file are the
likely sources) and drop them into the repo — most are a one-time upload.

Priority: **P1** blocks a good-looking result · **P2** strong improvement · **P3** nice to have.

---

## 1. Logo  — P1

The paintbrush-as-person mark is custom; the typographic placeholder can't match it.

| Need | Format | Notes |
|---|---|---|
| Full **wordmark lockup** ("RupaWorks") | **SVG** preferred, or PNG ≥ 2000px wide, transparent | the blue brush-person "R" + lime "upa" + orange dots + "Works" |
| Standalone **"R" brush-person mark** | SVG / transparent PNG ≥ 512px | used small next to every section heading and as the favicon |
| (opt) one-colour / white version | SVG | for tight spots |

→ put in `public/brand/` — I'll wire `components/brand/logo.tsx` to it.

## 2. Fonts  — P1

Two typefaces in the reference, both need identifying:

1. **Display / heading font** — the chunky geometric-round face on "past events",
   "our team", "SRMP 11 – Workshop I", names, resource links. My guess: **Fredoka**
   or **Poppins**. 
2. **Tagline brush script** — "inspiring creative youth." — a marker/brush font.

**How to get the names:** open the Canva design, click the text, the font name shows
in the top toolbar. Tell me both names.
- If they're **Google Fonts** → I just switch to them, no upload.
- If they're **Canva-only / paid** → upload the files (`.woff2`, `.otf` or `.ttf`)
  to `public/fonts/`, or pick the closest Google Font and I'll match it.

## 3. Decorative doodle assets  — P2

The blue scribble tangles, lime spiky brush-starbursts, and multi-colour 6-petal
flower bursts. If RupaWorks has these as assets (brand kit, or exportable from the
Canva file):

| Asset | Format |
|---|---|
| Blue scribble / tangle line-art (2–3 variations) | transparent PNG ≥ 1500px, or SVG |
| Lime spiky brush "starburst" (2 sizes) | transparent PNG / SVG |
| 6-petal flower burst — **lime, blue, orange** versions | transparent PNG / SVG |
| Hand-drawn circle + down-arrow (scroll cue) | transparent PNG / SVG |
| Small hand-drawn marks (arrow, cross, squiggle) | transparent PNG / SVG |

→ `public/doodles/`. **If you can't export these**, I'll recreate them as SVG — close,
but the hand-painted brush texture won't be identical.

## 4. Photos  — P1 for hero + events, P3 for the rest

All should be the **original files**, not crops from the composite screenshots.

| Where | What | Spec |
|---|---|---|
| **Hero** | the classroom-workshop photo, **without** any logo/text baked in | landscape, ≥ 2400px wide, JPG |
| **Past Events** | **one photo per workshop** (7 total) | ≥ 1400px, roughly 4:3, JPG — name them so I can match: `srmp11-i.jpg`, `srmp11-ii.jpg`, … `sarijadi179-iv.jpg` |
| **Art Resources** | 3–6 workshop photos for the side collage (can reuse event photos) | ≥ 1200px |
| **Team** (optional) | headshots for the 4 members | ≥ 800px square — the reference cards are text-only, so skip unless you want faces |

→ `public/images/` (I'll organise into subfolders).

## 5. Exact brand colours  — P3

I'm using close approximations. If there's a brand guide with exact hex values for
navy / lime / orange / sky-blue / text, send them and I'll correct the tokens.

## 6. Real content  — P1 (needed before launch, not before it looks good)

- **6 resource URLs** (RupaWorks Slidedecks Drive, Sinix Design, Proko, NMA, Line of Action, Winged Canvas)
- **Contact**: email address + any socials (Instagram handle, etc.)
- Confirm Fundraisers / Artist Spotlight ship as "coming soon" for v1

---

## What I can do without any upload (design polish pass)

- Frosted-glass card & filter-button styling (matches the translucent panels)
- Multi-colour heading words ("our" orange + "team" lime, etc.)
- Stronger, more visible grain; decorative bursts bleeding off section edges
- Type scale / weight / spacing tuned to the reference's density
- SVG approximations of the doodles (placeholder until real assets arrive)
- Hero two-layer parallax

Tell me to start that pass any time — it doesn't need to wait for the uploads.
