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
  location: string;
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

export const hero = {
  wordmark: "RupaWorks",
  tagline: "inspiring creative youth.",
  scrollCue: "learn more about our initiative",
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
  },
  {
    id: "srmp11-ii",
    title: "SRMP 11 – Workshop II",
    date: "15.11.2025",
    location: "Sekolah Rakyat Menengah Pertama 11",
    description:
      "Our team visited the SRMP 11 campus in Cisarua to host a workshop that focuses on the initial stages of ideation to create a unique character of their own.",
    category: "workshops",
  },
  {
    id: "srmp11-iii",
    title: "SRMP 11 – Workshop III",
    date: "19.11.2025",
    location: "Bandung Independent School",
    description:
      "We concluded our collaboration with SRMP 11 with a workshop centered around the collaborative aspects of character designs as students produce their final works.",
    category: "workshops",
  },
  {
    id: "sarijadi179-i",
    title: "SDN Sarijadi 179 – Workshop I",
    date: "04.02.2026",
    location: "Bandung Independent School",
    description:
      "RupaWorks kickstarted our collaboration with SDN Sarijadi 179 with an in-depth exploration of shape language based on existing characters.",
    category: "workshops",
  },
  {
    id: "sarijadi179-ii",
    title: "SDN Sarijadi 179 – Workshop II",
    date: "18.02.2026",
    location: "Bandung Independent School",
    description:
      "After observing these students' passion for color, the RupaWorks team organized our next workshop centered around an art fundamental they love: color theory.",
    category: "workshops",
  },
  {
    id: "sarijadi179-iii",
    title: "SDN Sarijadi 179 – Workshop III",
    date: "11.03.2026",
    location: "Bandung Independent School",
    description:
      "In this workshop, our team explained the way professionals create characters and started walking students through the process with the very first step: silhouette exploration.",
    category: "workshops",
  },
  {
    id: "sarijadi179-iv",
    title: "SDN Sarijadi 179 – Workshop IV",
    date: "07.04.2026",
    location: "SDN Sarijadi 179",
    description:
      "During this workshop, the RupaWorks team guided students through their final character design project. They came up with unique designs collaboratively and presented their ideas with the rest of the class.",
    category: "workshops",
  },
];

/** Categories with no confirmed entries yet — ship the filter, show an empty state. */
export const emptyCategoryNote: Record<
  Exclude<EventCategory, "workshops">,
  string
> = {
  fundraisers:
    "We're putting our fundraiser highlights together — check back soon.",
  "artist-spotlight":
    "Artist spotlights are on the way — check back soon.",
};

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
};

export const resourceLinks: Resource[] = [
  {
    name: "RupaWorks Slidedecks & Other",
    description:
      "The Google Drive comprising our past slidedecks and other lesson tools.",
    url: "#",
  },
  {
    name: "Sinix Design",
    description:
      "Useful videos on design theory, as well as comprehensive anatomy and painting tips.",
    url: "#",
  },
  {
    name: "Proko",
    description:
      "High-quality art instruction, especially in building art fundamentals and structure in your art.",
    url: "#",
  },
  {
    name: "NMA Figure Drawing References",
    description: "Playlist of timed figure drawing references to practice with.",
    url: "#",
  },
  {
    name: "Line of Action",
    description:
      "A website providing art practice tools, including customizable figure drawing sessions.",
    url: "#",
  },
  {
    name: "Winged Canvas",
    description:
      "Art channel that covers a variety of more specific topics to help improve more unique aspects of your craft.",
    url: "#",
  },
];

/* ------------------------------------------------------------------ */

export const contact = {
  heading: "get in touch",
  /** Placeholder — final content pending Alwin (PRD §11 Q1). */
  intro:
    "Interested in bringing RupaWorks to your school, or want to support what we do? Reach out.",
  email: "hello@rupaworks.org",
  pending: true,
};

export const nav = [
  { label: "Past Events", href: "#past-events" },
  { label: "Our Team", href: "#team" },
  { label: "Art Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];
