// Strategy Room content: one entry per brand problem we've cracked. Each one
// reads as six steps (brief → real problem → levers → moves → flagship →
// shift). Brands are kept unnamed. To add a brand, add an entry here; the
// index card and the breakdown page are built from it.

export interface Reference {
  /** Image in public/ (a still of the post). */
  image: string;
  /** The original post. */
  href: string;
}

export interface Lever {
  /** Short name, e.g. "Influencers". */
  name: string;
  /** The lever's job, in one line. */
  job: string;
  /** What brands usually do. */
  usually: string;
  /** What this lever gets the brand. */
  gets: string;
  /** Our move: tiers (influencers), a before/after (looks) or signals (reels). */
  move:
    | { kind: "tiers"; tiers: { title: string; detail: string }[] }
    | { kind: "beforeAfter"; before: string; after: string }
    | { kind: "signals"; intro: string; signals: string[] };
  /** What shaped our thinking. */
  refsCaption: string;
  refs: Reference[];
}

export interface Strategy {
  /** The name shown for the (unnamed) brand. */
  name: string;
  category: string;
  place: string;
  /** Tag for the type of job, e.g. "Social relaunch". */
  job: string;
  /** The brand's ask in their words; the part inside [ ] is highlighted. */
  brief: string;
  /** Short version of the ask for the index card. */
  briefShort: string;
  /** What they asked for, as tags. */
  asks: string[];
  /** The real problem: the struck-out word, then the real one. */
  notA: string;
  realProblem: string;
  offline: { title: string; items: string[] };
  online: { title: string; items: string[]; note: string };
  levers: Lever[];
  flagship: {
    name: string;
    what: string;
    timeline: { time: string; moment: string; highlight?: boolean }[];
    titleCardLabel: string;
    titleCard: string;
  };
  shift: { from: string; to: string };
}

const ref = (n: number, href: string): Reference => ({
  image: `/strategy/expo-ref-${String(n).padStart(2, "0")}.webp`,
  href,
});

export const STRATEGIES: Strategy[] = [
  {
    name: "Ethnic wear brand",
    category: "Bridal & ethnic wear",
    place: "Hyderabad",
    job: "Social relaunch",
    brief: "We're already [well known offline]. Now we want to tell people we're back on social.",
    briefShort: "We're known offline. We want to be back on social.",
    asks: ["Influencer marketing", "Classy content", "Engaging reels", "More organic reach"],
    notA: "content",
    realProblem: "translation",
    offline: {
      title: "Offline · years of trust",
      items: ["Real footfall", "Loyal customers", "Word of mouth across cities"],
    },
    online: {
      title: "On the feed · today",
      items: ["None of it shows", "No visual proof of prestige", "Reach has stalled"],
      note: "The algorithm doesn't remember your reputation. Only your last 90 days.",
    },
    levers: [
      {
        name: "Influencers",
        job: "Who carries the message, and how much trust they lend.",
        usually: "Send a creator an outfit. One post. A spike. Then nothing.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "1–2 macro names", detail: "hosted in-store" },
            { title: "4–6 Telugu creators", detail: "a recurring “My Style” series" },
            { title: "Always-on", detail: "nano creators + real customers" },
          ],
        },
        gets: "Reach, trust and volume, from a creator family people link to the brand.",
        refsCaption: "How luxury brands run creator ecosystems",
        refs: [
          ref(1, "https://www.instagram.com/reel/CWD2TLgFRKu/"),
          ref(2, "https://www.instagram.com/reel/DbBd3XaBCd4/"),
          ref(3, "https://www.instagram.com/reel/DbBRhDmorKQ/"),
          ref(4, "https://www.instagram.com/reel/DZAMxLnAIaJ/"),
        ],
      },
      {
        name: "Classy content",
        job: "How the brand looks the moment someone stops scrolling.",
        usually: "Flat white backdrop. Harsh light. Products captioned like a catalogue.",
        move: { kind: "beforeAfter", before: "Category today", after: "Luxury-house look, shot in Hyderabad" },
        gets: "A visual signature that reads premium in a single frame.",
        refsCaption: "How luxury houses look premium in one frame",
        refs: [
          ref(5, "https://www.instagram.com/p/DcdlqByiKg7/"),
          ref(6, "https://www.instagram.com/reel/DaiOulOtIZC/"),
          ref(7, "https://www.instagram.com/p/Db6wYEOCN8P/"),
          ref(8, "https://www.instagram.com/p/DavMGMDiOQc/"),
        ],
      },
      {
        name: "Engaging reels",
        job: "Why someone stays, saves, and comes back for the next one.",
        usually: "Beautiful, static product cuts. Seen once, then gone.",
        move: {
          kind: "signals",
          intro: "Episodes built for what Instagram actually rewards:",
          signals: ["Watch time", "Saves", "Shares"],
        },
        gets: "Reels that get finished, saved and followed, episode to episode.",
        refsCaption: "Reels that get finished and followed",
        refs: [
          ref(9, "https://www.instagram.com/reel/DaNxPfrMH7V/"),
          ref(10, "https://www.instagram.com/reel/DZ7uuwGoUKg/"),
          ref(11, "https://www.instagram.com/reel/DUxQvmKAAO7/"),
          ref(12, "https://www.instagram.com/reel/Db8i0GauWbG/"),
        ],
      },
    ],
    flagship: {
      name: "A day with the brand",
      what: "One real bride-to-be finding her look. One timestamped day. Released as a series across the relaunch.",
      timeline: [
        { time: "10:00 AM", moment: "Arrival" },
        { time: "11:30 AM", moment: "Trying on pieces across the collection" },
        { time: "1:00 PM", moment: "A real conversation with a designer" },
        { time: "3:30 PM", moment: "The “this is the one” moment", highlight: true },
        { time: "6:00 PM", moment: "Walking out at golden hour" },
      ],
      titleCardLabel: "Opens on a black title card",
      titleCard: "“A legacy of bringing the best together.”",
    },
    shift: {
      from: "Renting attention, one paid post at a time.",
      to: "A recurring creator ecosystem the audience links to the brand.",
    },
  },
];
