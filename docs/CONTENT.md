# CONTENT.md — RupaWorks Real Copy

All text content extracted from the current Canva site, ready to drop into data files. Photos referenced here live in the numbered reference folders under `reference/` (`reference/01-hero/`, `reference/02-past-events/`, `reference/03-team/`, `reference/04-resources/`) — re-export/crop as needed for web use.

## 1. Hero

- **Logo/wordmark:** RupaWorks
- **Tagline:** "inspiring creative youth."
- **Scroll cue text:** "learn more about our initiative"
- **Background:** photo of a classroom workshop in progress (see `reference/01-hero/hero-section.png`)

## 2. Past Events

**Section heading:** past events

**Intro copy:**
> RupaWorks is committed to creating an impact through a variety of events. Here is a collection of some of the things we've done!
>
> Click the buttons below to browse a specific category.

**Filter categories:** Workshops / Fundraisers / Artist Spotlight

### Workshops

| Title | Date | Location | Description |
|---|---|---|---|
| SRMP 11 – Workshop I | 01.10.2025 | Bandung Independent School | The first workshop from our flagship collaboration with Sekolah Rakyat Menengah Pertama 11. RupaWorks guided students through a hands-on study on the art fundamental of shape and form. |
| SRMP 11 – Workshop II | 15.11.2025 | Sekolah Rakyat Menengah Pertama 11 | Our team visited the SRMP 11 campus in Cisarua to host a workshop that focuses on the initial stages of ideation to create a unique character of their own. |
| SRMP 11 – Workshop III | 19.11.2025 | Bandung Independent School | We concluded our collaboration with SRMP 11 with a workshop centered around the collaborative aspects of character designs as students produce their final works. |
| SDN Sarijadi 179 – Workshop I | 04.02.2026 | Bandung Independent School | RupaWorks kickstarted our collaboration with SDN Sarijadi 179 with an in-depth exploration of shape language based on existing characters. |
| SDN Sarijadi 179 – Workshop II | 18.02.2026 | Bandung Independent School | After observing these students' passion for color, the RupaWorks team organized our next workshop centered around an art fundamental they love: color theory. |
| SDN Sarijadi 179 – Workshop III | 11.03.2026 | Bandung Independent School | In this workshop, our team explained the way professionals create characters and started walking students through the process with the very first step: silhouette exploration. |
| SDN Sarijadi 179 – Workshop IV | 07.04.2026 | SDN Sarijadi 179 | During this workshop, the RupaWorks team guided students through their final character design project. They came up with unique designs collaboratively and presented their ideas with the rest of the class. |

Each entry has an accompanying photo in `reference/02-past-events/past-events-list-1.png` through `-3.png` (crop individual photos from these composite screenshots).

### Fundraisers

Shown newest first (most recent fundraiser at the top of the list).

| Title | Date | Description |
|---|---|---|
| Doodle Photobooth I | 12.12.2025 | Gen-Z's favorite photobooth, but with a fun twist: it's hand drawn! |
| Merchandise Booth | 12.12.2025 | Our team rendered and produced SRMP 11 students' designs into a variety of merchandise. |
| Silent Art Auction | 08.12.2025 | We organized an art auction where the community can place confidential bids on an assortment of works. |
| Bake Sale I | 04.11.2025 | To support our service activities, we prepared an assortment of mouth-watering baked goods. |
| Bake Sale II | 04.11.2025 | To support our service activities, we prepared an assortment of mouth-watering baked goods. |
| Slime Booth Fundraiser | 25.09.2025 | RupaWorks offered customizable slime to the school community as a way to raise funds. |
| Doodle Photobooth II | 11.02.2025 | Gen-Z's favorite photobooth, but with a fun twist: it's hand drawn! This time, Valentine's themed. |

No location was given for any fundraiser entry in the source material, so `location` is left unset on these (the field is optional) rather than guessed. Photos are cropped from `rupaworks assets/fundrasiers1.png`, `fundraisers2.png` and `fundraisers3.png` by `scripts/extract-fundraiser-photos.mjs`.

### Artist Spotlight

| Title | Date | Location | Description |
|---|---|---|---|
| Artist Spotlight: Redmiller Blood | 04.11.2025 | Bandung Independent School | RupaWorks invited Redmiller Blood (Peter Rhian) to the BIS campus to share about his work as an Indonesian artist. It was an interactive event with a fun QnA that provided insight to what it's like to be an artist. |

Photo cropped from `rupaworks assets/artistspotlight.png` by `scripts/extract-fundraiser-photos.mjs`.

## 3. Our Team

**Section heading:** our team
**Intro copy:** "A group of highschool students with a passion for all things creative and a drive to give back to the world."

| Name | Role | Bio |
|---|---|---|
| Valerie Sastrasumita | Founder | Valerie Sastrasumita is a highschool student in Bandung, Indonesia. She utilizes her passion for art – be it visual, written, oratory, or musical – to give back to the world around her. |
| Jane Ji | Core Member | Jane Ji is a high-schooler from Bandung, Indonesia. |
| Michelle Tedjalaksana | Core Member | Michelle Tedjalaksana is a high-schooler from Bandung, Indonesia. |
| Keanu Djauhari | Core Member | Keanu Djauhari is a high-schooler from Bandung, Indonesia. |

## 4. Art Resources

**Section heading:** art resources
**Intro copy:** "As part of our commitment to making art more accessible for everyone, we've compiled useful art education sources, as well as our own!"

| Resource | Description |
|---|---|
| RupaWorks Slidedecks & Other | The Google Drive comprising our past slidedecks and other lesson tools. |
| Sinix Design | Useful videos on design theory, as well as comprehensive anatomy and painting tips. |
| Proko | High-quality art instruction, especially in building art fundamentals and structure in your art. |
| NMA Figure Drawing References | Playlist of timed figure drawing references to practice with. |
| Line of Action | A website providing art practice tools, including customizable figure drawing sessions. |
| Winged Canvas | Art channel that covers a variety of more specific topics to help improve more unique aspects of your craft. |

Each of these is a hyperlink in the original — actual URLs weren't visible in the reference screenshots; get real URLs from Alwin before launch (currently `#` placeholders are fine for dev).

## 5. Contact

**Status: not yet defined.** No reference material captured yet. Build the section as a placeholder (email contact method minimum) and flag for content once Alwin confirms — see `PRD.md` §11 Open Questions.
