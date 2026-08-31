/**
 * Single source of site content. Copy is transcribed verbatim from
 * docs/CONTENT.md — do not paraphrase factual details (dates, locations).
 * Components read from this file; nothing here is hardcoded in JSX.
 */

export type EventCategory = "workshops" | "fundraisers" | "artist-spotlight";

export interface RupaEvent {
  id: string;
  title: string;
  /** Display string exactly as written in CONTENT.md, e.g. "01.10.2025" */
  date: string;
  /** Omitted (not fabricated) when the source material never stated one. */
  location?: string;
  description: string;
  category: EventCategory;
  /** Path under /public once real photos are supplied; undefined = placeholder */
  image?: string;
  imageAlt?: string;
}

export interface TeamMember {
  name: string;
  role: "Founder" | "Core Member";
  bio: string;
  image?: string;
}

export interface Resource {
  name: string;
  description: string;
  /** "#" until Alwin supplies the real URLs (PRD §11) */
  url: string;
}

/* ------------------------------------------------------------------ */

/** Site-level identity — drives metadata, JSON-LD and the sitemap. */
export const site = {
  name: "RupaWorks",
  tagline: "inspiring creative youth.",
  description:
    "RupaWorks is a Bandung, Indonesia highschool student collective running free art workshops for younger students at partner schools.",
  locality: "Bandung",
  country: "Indonesia",
  /** Set NEXT_PUBLIC_SITE_URL in the Vercel project once the domain is final. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rupaworks.vercel.app",
};

/* ------------------------------------------------------------------ */

export const hero = {
  wordmark: "RupaWorks",
  tagline: "inspiring creative youth.",
  scrollCue: "learn more about our initiative",
  image: "/photos/hero-workshop.webp",
  imageAlt:
    "Students seated at desks in a school art room during a RupaWorks workshop, artwork pinned to the wall behind them.",
};

/* ------------------------------------------------------------------ */

export const pastEvents = {
  heading: "past events",
  intro:
    "RupaWorks is committed to creating an impact through a variety of events. Here is a collection of some of the things we've done!",
  filterHint: "Click the buttons below to browse a specific category.",
};

export const eventCategories: { id: EventCategory; label: string }[] = [
  { id: "workshops", label: "workshops" },
  { id: "fundraisers", label: "fundraisers" },
  { id: "artist-spotlight", label: "artist spotlight" },
];

export const events: RupaEvent[] = [
  {
    id: "srmp11-i",
    title: "SRMP 11 – Workshop I",
    date: "01.10.2025",
    location: "Bandung Independent School",
    description:
      "The first workshop from our flagship collaboration with Sekolah Rakyat Menengah Pertama 11. RupaWorks guided students through a hands-on study on the art fundamental of shape and form.",
    category: "workshops",
    image: "/photos/srmp11-i.webp",
    imageAlt:
      "Two RupaWorks mentors leaning over a table to help students with their drawings.",
  },
  {
    id: "srmp11-ii",
    title: "SRMP 11 – Workshop II",
    date: "15.11.2025",
    location: "Sekolah Rakyat Menengah Pertama 11",
    description:
      "Our team visited the SRMP 11 campus in Cisarua to host a workshop that focuses on the initial stages of ideation to create a unique character of their own.",
    category: "workshops",
    image: "/photos/srmp11-ii.webp",
    imageAlt:
      "A RupaWorks mentor drawing alongside students, printed reference images spread across the table.",
  },
  {
    id: "srmp11-iii",
    title: "SRMP 11 – Workshop III",
    date: "19.11.2025",
    location: "Bandung Independent School",
    description:
      "We concluded our collaboration with SRMP 11 with a workshop centered around the collaborative aspects of character designs as students produce their final works.",
    category: "workshops",
    image: "/photos/srmp11-iii.webp",
    imageAlt:
      "Students gathered around a table covered in their character drawings, talking through each other's work.",
  },
  {
    id: "sarijadi179-i",
    title: "SDN Sarijadi 179 – Workshop I",
    date: "04.02.2026",
    location: "Bandung Independent School",
    description:
      "RupaWorks kickstarted our collaboration with SDN Sarijadi 179 with an in-depth exploration of shape language based on existing characters.",
    category: "workshops",
    image: "/photos/sarijadi179-i.webp",
    imageAlt:
      "Primary school students gathered at the front of an art room whose walls are covered in student artwork.",
  },
  {
    id: "sarijadi179-ii",
    title: "SDN Sarijadi 179 – Workshop II",
    date: "18.02.2026",
    location: "Bandung Independent School",
    description:
      "After observing these students' passion for color, the RupaWorks team organized our next workshop centered around an art fundamental they love: color theory.",
    category: "workshops",
    image: "/photos/sarijadi179-ii.webp",
    imageAlt:
      "A student colouring in a character drawing beside a printed colour wheel and a row of marker pens.",
  },
  {
    id: "sarijadi179-iii",
    title: "SDN Sarijadi 179 – Workshop III",
    date: "11.03.2026",
    location: "Bandung Independent School",
    description:
      "In this workshop, our team explained the way professionals create characters and started walking students through the process with the very first step: silhouette exploration.",
    category: "workshops",
    image: "/photos/sarijadi179-iii.webp",
    imageAlt:
      "Two students filling a large sheet with blue silhouette drawings of imagined creatures.",
  },
  {
    id: "sarijadi179-iv",
    title: "SDN Sarijadi 179 – Workshop IV",
    date: "07.04.2026",
    location: "SDN Sarijadi 179",
    description:
      "During this workshop, the RupaWorks team guided students through their final character design project. They came up with unique designs collaboratively and presented their ideas with the rest of the class.",
    category: "workshops",
    image: "/photos/sarijadi179-iv.webp",
    imageAlt:
      "Young students and mentors around a table of finished, brightly coloured character drawings.",
  },

  // Fundraisers — newest first (per RupaWorks: most recent shown highest).
  {
    id: "fundraiser-doodle-photobooth-i",
    title: "Doodle Photobooth I",
    date: "12.12.2025",
    description: "Gen-Z's favorite photobooth, but with a fun twist: it's hand drawn!",
    category: "fundraisers",
    image: "/photos/fundraiser-doodle-photobooth-i.webp",
    imageAlt:
      "A student leaning over a small easel, drawing on it with markers at the doodle photobooth stand.",
  },
  {
    id: "fundraiser-merchandise-booth",
    title: "Merchandise Booth",
    date: "12.12.2025",
    description:
      "Our team rendered and produced SRMP 11 students' designs into a variety of merchandise.",
    category: "fundraisers",
    image: "/photos/fundraiser-merchandise-booth.webp",
    imageAlt: "A pile of printed character-design stickers on a table.",
  },
  {
    id: "fundraiser-silent-art-auction",
    title: "Silent Art Auction",
    date: "08.12.2025",
    description:
      "We organized an art auction where the community can place confidential bids on an assortment of works.",
    category: "fundraisers",
    image: "/photos/fundraiser-silent-art-auction.webp",
    imageAlt: "“Silent Artwork Auction by Rupaworks” event poster, December 8-12th.",
  },
  {
    id: "fundraiser-bake-sale-i",
    title: "Bake Sale I",
    date: "04.11.2025",
    description:
      "To support our service activities, we prepared an assortment of mouth-watering baked goods.",
    category: "fundraisers",
    image: "/photos/fundraiser-bake-sale-i.webp",
    imageAlt: "Students gathered around a table of baked goods for sale.",
  },
  {
    id: "fundraiser-bake-sale-ii",
    title: "Bake Sale II",
    date: "04.11.2025",
    description:
      "To support our service activities, we prepared an assortment of mouth-watering baked goods.",
    category: "fundraisers",
    image: "/photos/fundraiser-bake-sale-ii.webp",
    imageAlt: "Students gathered around a table of baked goods for sale.",
  },
  {
    id: "fundraiser-slime-booth",
    title: "Slime Booth Fundraiser",
    date: "25.09.2025",
    description:
      "RupaWorks offered customizable slime to the school community as a way to raise funds.",
    category: "fundraisers",
    image: "/photos/fundraiser-slime-booth.webp",
    imageAlt: "Students mixing colourful slime ingredients in bowls at a table.",
  },
  {
    id: "fundraiser-doodle-photobooth-ii",
    title: "Doodle Photobooth II",
    date: "11.02.2025",
    description:
      "Gen-Z's favorite photobooth, but with a fun twist: it's hand drawn! This time, Valentine's themed.",
    category: "fundraisers",
    image: "/photos/fundraiser-doodle-photobooth-ii.webp",
    imageAlt:
      "A hand-drawn cupid doodle pinned up beside a student posing with a peace sign.",
  },

  // Artist spotlight
  {
    id: "artist-spotlight-redmiller-blood",
    title: "Artist Spotlight: Redmiller Blood",
    date: "04.11.2025",
    location: "Bandung Independent School",
    description:
      "RupaWorks invited Redmiller Blood (Peter Rhian) to the BIS campus to share about his work as an Indonesian artist. It was an interactive event with a fun QnA that provided insight to what it's like to be an artist.",
    category: "artist-spotlight",
    image: "/photos/artist-spotlight-redmiller-blood.webp",
    imageAlt:
      "Redmiller Blood speaking into a microphone on stage in front of a row of national flags.",
  },
];

/** Categories with no confirmed entries yet — ship the filter, show an empty state. */
export const emptyCategoryNote: Record<
  Exclude<EventCategory, "workshops">,
  string
> = {
  fundraisers:
    "We're putting our fundraiser highlights together. Check back soon.",
  "artist-spotlight": "Artist spotlights are on the way. Check back soon.",
};

/**
 * Schools RupaWorks has partnered with. Listed explicitly rather than derived
 * from `events[].location`, because several workshops are *hosted* at Bandung
 * Independent School — a venue, not a partner.
 */
export const partnerSchools = [
  "Sekolah Rakyat Menengah Pertama 11",
  "SDN Sarijadi 179",
];

/** Year of the earliest event. Shown in the footer, not in the hero figures. */
export const runningSince = Math.min(
  ...events.map((e) => Number(e.date.split(".")[2])),
);

/**
 * The figures under the hero.
 *
 * The workshop and partner counts are derived from the event data so they
 * cannot drift as workshops are added. The reach, event and vision figures are
 * supplied by RupaWorks and are not calculable from anything in this repo.
 */
export const impactStats: { value: string; label: string }[] = [
  { value: "10,000+", label: "youth reached" },
  { value: "15+", label: "events" },
  {
    value: String(events.filter((e) => e.category === "workshops").length),
    label: "workshops run",
  },
  { value: String(partnerSchools.length), label: "partner schools" },
  { value: "1", label: "core vision" },
];

/* ------------------------------------------------------------------ */

export const team = {
  heading: "our team",
  intro:
    "A group of highschool students with a passion for all things creative and a drive to give back to the world.",
};

export const members: TeamMember[] = [
  {
    name: "Valerie Sastrasumita",
    role: "Founder",
    bio: "Valerie Sastrasumita is a highschool student in Bandung, Indonesia. She utilizes her passion for art – be it visual, written, oratory, or musical – to give back to the world around her.",
  },
  {
    name: "Jane Ji",
    role: "Core Member",
    bio: "Jane Ji is a high-schooler from Bandung, Indonesia.",
  },
  {
    name: "Michelle Tedjalaksana",
    role: "Core Member",
    bio: "Michelle Tedjalaksana is a high-schooler from Bandung, Indonesia.",
  },
  {
    name: "Keanu Djauhari",
    role: "Core Member",
    bio: "Keanu Djauhari is a high-schooler from Bandung, Indonesia.",
  },
];

/* ------------------------------------------------------------------ */

export const resources = {
  heading: "art resources",
  intro:
    "As part of our commitment to making art more accessible for everyone, we've compiled useful art education sources, as well as our own!",
  image: "/photos/resources-workshop.webp",
  imageAlt:
    "RupaWorks members and students working through printed reference images and a colour wheel at a shared table.",
};

export const resourceLinks: Resource[] = [
  {
    name: "RupaWorks Slidedecks & Other",
    description:
      "The Google Drive comprising our past slidedecks and other lesson tools.",
    url: "https://drive.google.com/drive/folders/14GWVNFm3KqInfoWwnWJIw6MNNC9qMAHX",
  },
  {
    name: "Sinix Design",
    description:
      "Useful videos on design theory, as well as comprehensive anatomy and painting tips.",
    url: "https://www.youtube.com/@sinixdesign/videos",
  },
  {
    name: "Proko",
    description:
      "High-quality art instruction, especially in building art fundamentals and structure in your art.",
    url: "https://www.youtube.com/@ProkoTV/videos",
  },
  {
    name: "NMA Figure Drawing References",
    description: "Playlist of timed figure drawing references to practice with.",
    url: "https://www.youtube.com/playlist?list=PL7EWYwaF6E-FZ8JiBlz2tF1DQUCw-GCmn",
  },
  {
    name: "Line of Action",
    description:
      "A website providing art practice tools, including customizable figure drawing sessions.",
    url: "https://line-of-action.com/",
  },
  {
    name: "Winged Canvas",
    description:
      "Art channel that covers a variety of more specific topics to help improve more unique aspects of your craft.",
    url: "https://www.youtube.com/@wingedcanvas/videos",
  },
];

/* ------------------------------------------------------------------ */

export const contact = {
  heading: "get in touch",
  intro:
    "Interested in bringing RupaWorks to your school, or want to support what we do? Reach out.",
  email: "rupaworkss@gmail.com",
  pending: false,
  formIntro:
    "A few quick questions and we'll get back to you by email. Schools looking to host a workshop are especially welcome.",
  /** The questions, phrased as questions rather than bare field labels. */
  questions: {
    role: {
      label: "First up, who are we speaking with?",
      options: [
        "A school interested in a workshop",
        "A parent or student",
        "A potential partner or sponsor",
        "Someone who wants to volunteer",
        "Something else",
      ],
    },
    name: { label: "What's your name?", placeholder: "Your name" },
    email: {
      label: "Where should we reply?",
      placeholder: "you@example.com",
    },
    message: {
      label: "What would you like to ask us?",
      placeholder:
        "Tell us about your school, your class, or whatever you'd like to know.",
    },
  },
};

/** Social profiles. An entry with an empty `url` renders nothing. */
export const socials: { label: string; handle?: string; url: string }[] = [
  {
    label: "Instagram",
    handle: "@rupa.works",
    url: "https://www.instagram.com/rupa.works/",
  },
];

/** Site credit, shown under the copyright line in the footer. */
export const siteCredit = {
  line: "Website designed & developed by",
  name: "Nathan",
  email: "nathansastrasumita@gmail.com",
};

/* ------------------------------------------------------------------ */

/** Route table — drives the header nav, the home teasers and the sitemap. */
export const nav = [
  {
    label: "Past Events",
    href: "/events",
    heading: pastEvents.heading,
    blurb:
      "Seven workshops with two partner schools, from shape and form through to final character designs.",
    image: events[0].image,
    imageAlt: events[0].imageAlt,
  },
  {
    label: "Our Team",
    href: "/team",
    heading: team.heading,
    blurb: team.intro,
    image: events[1].image,
    imageAlt: events[1].imageAlt,
  },
  {
    label: "Art Resources",
    href: "/resources",
    heading: resources.heading,
    blurb: resources.intro,
    image: resources.image,
    imageAlt: resources.imageAlt,
  },
  {
    label: "Contact",
    href: "/contact",
    heading: contact.heading,
    blurb: contact.intro,
    image: events[6].image,
    imageAlt: events[6].imageAlt,
  },
];

/** Per-route title/description copy, kept beside the content it describes. */
export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: site.tagline, description: site.description },
  "/events": { title: "Past Events", description: pastEvents.intro },
  "/team": { title: "Our Team", description: team.intro },
  "/resources": { title: "Art Resources", description: resources.intro },
  "/contact": { title: "Contact", description: contact.intro },
};
