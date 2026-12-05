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
  /** Why we proposed this lever: the reasoning from the deck, 2–4 sentences. */
  why?: string;
  /** Examples from the deck (topics, series, formats, channels), e.g.
   *  { label: "Example topics", items: ["…", "…"] }. */
  examples?: { label: string; items: string[] };
  /** What shaped our thinking (optional: leave out when there are no refs). */
  refsCaption?: string;
  refs?: Reference[];
}

export interface Strategy {
  /** The name shown for the (unnamed) brand. */
  name: string;
  category: string;
  place: string;
  /** Tag for the type of job, e.g. "Social relaunch". */
  job: string;
  /** Photo on the brand's Strategy Room stack panel (in public/). */
  cover: string;
  /** Part of the cover to keep when a panel crops it (CSS object-position). */
  coverFocus?: string;
  /** The brand's ask in their words; the part inside [ ] is highlighted. */
  brief: string;
  /** Short version of the ask for the index card. */
  briefShort: string;
  /** The real problem: the struck-out word, then the real one. */
  notA: string;
  realProblem: string;
  /** Under the verdict: why this is the real problem, in a short paragraph. */
  insight?: string;
  /** The deck's challenges, each with why it matters. */
  challenges?: { issue: string; why: string }[];
  offline: { title: string; items: string[] };
  online: { title: string; items: string[]; note: string };
  levers: Lever[];
  flagship: {
    /** Step 5's name; defaults to "Flagship" / "Flagship format". */
    step?: { short: string; title: string };
    name: string;
    what: string;
    timeline: {
      time: string;
      moment: string;
      highlight?: boolean;
      /** Phase detail (shown as a card under the timeline). */
      goal?: string;
      focus?: string[];
      why?: string;
    }[];
    titleCardLabel?: string;
    titleCard?: string;
  };
  /** Expected impact, each with what it means. */
  outcomes?: { title: string; detail: string }[];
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
    cover: "/strategy/cover-ethnic-wear.webp",
    coverFocus: "50% 45%",
    brief: "We're already [well known offline]. Now we want to tell people we're back on social.",
    briefShort: "We're known offline. We want to be back on social.",
    notA: "content",
    realProblem: "translation",
    insight:
      "Years of trust were earned the offline way: footfall, loyal customers, word of mouth across cities. None of that equity exists on a feed. And the brief's three levers each demand a different discipline, so we treated them as three separate, solvable problems, not one blended content plan.",
    challenges: [
      { issue: "Offline trust doesn't transfer", why: "Real footfall and word of mouth leave no trace on Instagram." },
      { issue: "The algorithm forgets", why: "It has no memory of your reputation, only of your last 90 days of posting." },
      { issue: "One-off creator posts", why: "A reach spike, then nothing: no compounding trust, no ongoing relationship." },
      { issue: "A comeback that reads as paid", why: "After a quiet spell, a string of disconnected paid posts reads as exactly that." },
      { issue: "Every feed looks the same", why: "Mid-scroll, it's impossible to tell one premium brand in the category from another." },
      { issue: "Built to be seen once", why: "Static product cuts give no reason to stay, so reach stalls even on well-shot content." },
    ],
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
            { title: "1–2 macro names", detail: "hosted in-store, for wider visibility" },
            { title: "4–6 Telugu creators", detail: "bridal and fashion voices running a recurring “My Style” series" },
            { title: "Always-on", detail: "nano creators + real customers, posting all the time" },
          ],
        },
        gets: "Reach, trust and volume, from a creator family people link to the brand.",
        why: "One creator, one post, one tag, then gone. That builds no trust, no relationship, and a single product drop can't show a curated world of designers. Walking back onto social, disconnected paid posts won't rebuild the relationship. Global luxury brands run creators as an ecosystem where every tier has a clear job.",
        examples: {
          label: "What each tier earns",
          items: [
            "Macro names: reach and legitimacy",
            "Telugu creators: engagement and trust",
            "Nano + customers: relatability and volume",
          ],
        },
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
        why: "Scroll the category and every feed looks the same, so years of offline prestige have no visual proof online. “Classy” isn't a mood-board word here: it's the one differentiator the whole category has left unclaimed. We benchmarked how global luxury houses look premium in a single frame, then made each pattern shootable in Hyderabad.",
        examples: {
          label: "Feeds we scrolled",
          items: ["Bridal jewellery", "Ethnic wear", "Wedding expos"],
        },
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
        why: "The most beautiful content can still fail: Instagram doesn't reward beauty, it rewards watch time, saves and shares. That's very likely why reach stalled even on posts that weren't badly shot. We looked past pretty frames to why certain reels get finished and followed, and found one format to build the whole relaunch around.",
        examples: {
          label: "A static product cut gives no reason to",
          items: ["Stay", "Rewatch", "Come back tomorrow"],
        },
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
    outcomes: [
      { title: "Earned, compounding trust", detail: "A recognisable creator family the audience links to the brand: trust a single paid collab can never buy." },
      { title: "Premium in one frame", detail: "A repeatable visual signature, across statics and reels, that reads premium the moment someone scrolls past." },
      { title: "Offline and online, matched", detail: "Closes the gap between what the brand is offline and how it looks online." },
      { title: "Organic reach, fixed at the root", detail: "Reels finished, saved and followed episode to episode: exactly what Instagram's distribution rewards." },
      { title: "The relaunch becomes the story", detail: "Each episode of the flagship builds anticipation while making the comeback part of the narrative." },
    ],
    shift: {
      from: "Renting attention, one paid post at a time.",
      to: "A recurring creator ecosystem the audience links to the brand.",
    },
  },
  {
    name: "Paediatrician's personal brand",
    category: "Parenting & child health",
    place: "Hyderabad",
    job: "Personal brand",
    cover: "/strategy/cover-paediatrician.webp",
    coverFocus: "50% 35%",
    brief: "We already have [35K+ parents] who follow us. We want to become a parenting brand people trust, not just another doctor posting tips.",
    briefShort: "35K parents follow us. We want to be a brand they trust.",
    notA: "growth",
    realProblem: "positioning",
    insight:
      "The hard part is already done: 35K+ parents, real paediatric expertise and an audience that trusts her. What's missing is a shape. Without a clear strategy, look or narrative, the feed reads as useful tips, not a brand parents recognise and come back to.",
    challenges: [
      {
        issue: "No clear content strategy",
        why: "Posts are one-offs. Nothing builds on the last, so trust never compounds.",
      },
      {
        issue: "Inconsistent branding and visual identity",
        why: "If the feed looks different every week, parents can't recognise her at a glance.",
      },
      {
        issue: "Weak content packaging",
        why: "Good advice gets scrolled past when the hook and frame don't pull parents in.",
      },
      {
        issue: "Limited narrative consistency",
        why: "No through-line from post to post means no story parents follow over time.",
      },
      {
        issue: "Uneven video quality and editing",
        why: "A premium, trusted voice needs a finish that matches the expertise.",
      },
      {
        issue: "Informative, not emotionally engaging",
        why: "Parents act on content that reassures them. Facts alone can leave them anxious.",
      },
    ],
    offline: {
      title: "Already there · the doctor",
      items: ["Real paediatric expertise", "An audience that trusts her", "Strong emotional connect"],
    },
    online: {
      title: "On the feed · today",
      items: ["No clear content strategy", "Inconsistent look and editing", "Informative, not emotionally engaging"],
      note: "The audience exists. The positioning can go much bigger.",
    },
    levers: [
      {
        name: "Trust",
        job: "Make parents feel safe before teaching them anything.",
        usually: "Facts, warnings and dos and don'ts. Correct, but it makes parents anxious.",
        move: {
          kind: "signals",
          intro: "Every post built so parents come away feeling:",
          signals: ["Safe", "Understood", "Reassured", "Informed, without fear"],
        },
        gets: "Parents who relax, relate and keep coming back.",
        why: "Parenting content performs strongest when parents feel safe, understood and reassured. So the first job is emotional comfort and clarity, not more information. Lead with the everyday worries parents already have, and the expertise lands softer.",
        examples: {
          label: "Content pillars",
          items: [
            "Child Health Education",
            "Parenting Myths",
            "Nutrition & Lactation",
            "FAQ & Parenting Doubts",
          ],
        },
      },
      {
        name: "Authority",
        job: "Turn one-off tips into formats people recognise.",
        usually: "A different topic every day, with no format anyone remembers.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Parenting Explained", detail: "common parenting worries, made simple and relatable" },
            { title: "Ask the Doctor", detail: "real parenting doubts and child health questions, answered" },
            { title: "Myth Busters", detail: "misconceptions around babies, immunity, feeding and parenting, settled" },
          ],
        },
        gets: "A modern paediatric voice, with signature series parents wait for.",
        why: "Once trust is there, parents are more open to deeper, evidence-based teaching. Signature series turn that teaching into IP: named formats parents recognise and return to. That positions her as a trusted educator and a modern paediatric authority, not just a source of tips.",
        examples: {
          label: "Signature series (IP)",
          items: [
            "Parenting Explained: common concerns, made relatable",
            "Ask the Doctor: real doubts and child health questions",
            "Child Health Myths: babies, immunity, feeding, parenting",
            "Growth & Development: milestones, understood better",
            "Mom Survival Guide: lactation, nutrition, sleep, postpartum",
            "Everyday Parenting Mistakes: habits parents unknowingly ignore",
          ],
        },
      },
      {
        name: "Community",
        job: "Why parents remember her, and feel safe asking.",
        usually: "Talking at parents from behind a white coat.",
        move: { kind: "beforeAfter", before: "A doctor posting tips", after: "A mom and doctor parents talk with" },
        gets: "Recall, repeat visibility and a community that asks back.",
        why: "Parenting creators grow strongest when parents feel consistently supported, emotionally connected and safe asking questions. Humanised storytelling, behind-the-scenes moments and real interaction turn followers into a community that remembers her.",
        examples: {
          label: "Content pillars",
          items: [
            "Everyday Parenting Content",
            "Humanized Content",
            "Child Growth & Development",
            "Trend Adaptation",
          ],
        },
      },
    ],
    flagship: {
      step: { short: "60-day plan", title: "The 60-day plan" },
      name: "Trust first, then authority, then recall",
      what: "Three phases, each one earning the right to the next.",
      timeline: [
        {
          time: "Weeks 1–3",
          moment: "Trust: parenting anxiety, feeding myths, lactation support",
          goal: "Help parents feel reassured, relate, and trust the way she talks.",
          focus: ["Parenting anxiety", "Child health basics", "Feeding myths", "Lactation support", "Common child health concerns"],
          why: "Parenting content works best when parents feel safe, understood and informed without fear. The first step is emotional comfort and clarity.",
        },
        {
          time: "Weeks 4–6",
          moment: "Authority: nutrition, growth milestones, immunity",
          goal: "Position her as a trusted educator and modern paediatric authority.",
          focus: ["Nutrition education", "Growth milestones", "Immunity awareness", "Evidence-based parenting", "Professional paediatric insights"],
          why: "Once emotional trust is in place, parents are more receptive to deeper educational authority.",
        },
        {
          time: "Weeks 7–8",
          moment: "Recall: behind the scenes, motherhood, Q&As, trends",
          highlight: true,
          goal: "Build long-term familiarity, community recall and repeat visibility.",
          focus: ["Behind the scenes", "Motherhood relatability", "Audience interaction", "Trend adaptation", "Humanised storytelling"],
          why: "Parenting creators grow when parents feel consistently supported, safe asking questions and repeatedly reassured.",
        },
      ],
    },
    outcomes: [
      {
        title: "Trust",
        detail: "Parents feel safe and reassured, so they come back instead of scrolling past.",
      },
      {
        title: "Authority and credibility",
        detail: "Evidence-based expertise, packaged so it reads as a modern paediatric voice.",
      },
      {
        title: "Relatability",
        detail: "A mom and doctor parents connect with, not a lecture from behind a white coat.",
      },
      {
        title: "Long-term recall",
        detail: "Signature series and a consistent look parents recognise and remember.",
      },
      {
        title: "More premium, more emotionally intelligent",
        detail: "Built on how parents actually feel, and on how successful children's health creators actually grow.",
      },
    ],
    shift: {
      from: "A doctor posting helpful tips.",
      to: "One of the most trusted parenting and child health brands online.",
    },
  },
  {
    name: "Government doorstep service",
    category: "Public services",
    place: "Telangana",
    job: "Statewide launch",
    cover: "/strategy/cover-doorstep.webp",
    brief: "We're bringing government services to people's doorsteps. Now we need [the whole state] to know it, trust it and use it.",
    briefShort: "A new doorstep government service. The whole state needs to use it.",
    notA: "awareness",
    realProblem: "habit",
    insight: "People already know where to get a certificate: the centre down the road. They still queue there out of habit, even when it costs them trips, waiting and the odd rejection. So telling them the service exists isn't enough; they need to see it's easier, and trust a stranger at the door to get it right.",
    challenges: [
      { issue: "The centre habit", why: "Citizens still prefer walking into a service centre." },
      { issue: "Elders, disabled, women & children", why: "Many face mobility, access or dependency problems getting there at all." },
      { issue: "No status updates", why: "People can't see where their application has got to." },
      { issue: "Needing a hand", why: "Many need guidance at every step of the process." },
      { issue: "Trust", why: "People need confidence that doorstep delivery is safe and real." },
      { issue: "Rural reach", why: "Awareness and adoption are lowest in villages." },
      { issue: "Finding genuine centres", why: "Users struggle to tell authorised centres from the rest." },
      { issue: "Time", why: "Every visit means needless travel and waiting." },
    ],
    offline: {
      title: "Already there · the service",
      items: ["Services people already rely on", "Government backing", "Verified agents ready to visit"],
    },
    online: {
      title: "In the way · today",
      items: ["The habit of queuing at centres", "Doubts about doorstep delivery", "Low awareness in villages"],
      note: "Nobody changes how they get a certificate because of one ad.",
    },
    levers: [
      {
        name: "Everywhere",
        job: "Reach the city and the village, each in its own channels.",
        usually: "A press release and a few hoardings in the capital.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Digital", detail: "Instagram, Facebook, YouTube, X, LinkedIn, WhatsApp, ShareChat, local news apps and regional creators" },
            { title: "Community", detail: "women's self-help group meetings, panchayats, village secretariats, drum announcements, local cable TV and kirana stores" },
            { title: "Out there", detail: "autos and buses, metro and railway stations, gated communities, malls, newspapers, radio, TV, cinema and OTT" },
          ],
        },
        gets: "Every household hears about it, in its own language, where it already looks.",
        why: "A city professional and a farmer don't see the same ads, so one channel can't reach a whole state. We split the plan in two: urban audiences through digital, OTT, transit and gated communities; rural audiences through the people and places villages already trust. The launch itself is a stunt built to be shared, so the news travels on social, news channels and creator pages long after the event.",
        examples: {
          label: "Who we're reaching",
          items: [
            "City: working professionals and families",
            "City: senior citizens and students",
            "Village: farmers and rural youth",
            "Village: women in self-help groups",
            "Village: elderly citizens",
          ],
        },
      },
      {
        name: "Show the fix",
        job: "Let people see their own problem, then the easier way.",
        usually: "Ads that list services and timings.",
        move: { kind: "beforeAfter", before: "Trips, queues, a missing document, rejected", after: "An agent at home, everything checked first" },
        gets: "A story people recognise from their own trips to the centre.",
        why: "The hero film follows a student applying for a scholarship: the repeat trips, the missing papers, then a rejection over a detail nobody caught. The point is that the hard part isn't collecting documents, it's spotting the small issue that sinks an application. The doorstep agent checks everything first, so the fix is fewer errors, not just less travel. The same before/after then plays out across everyday services.",
        examples: {
          label: "The film, scene by scene",
          items: [
            "A certificate is missing at the counter",
            "Trip after trip for photocopies and papers",
            "Finally submitted, then rejected: an inactive bank account",
            "The real problem: a detail nobody checked",
            "An agent visits and verifies every document",
            "Submitted from home, simple and stress-free",
          ],
        },
      },
      {
        name: "Proof",
        job: "Make citizens, not officials, the ones doing the convincing.",
        usually: "Officials on stage, asking people to trust it.",
        move: {
          kind: "signals",
          intro: "Trust built from people like them:",
          signals: ["Citizen stories", "Verified agents", "Elders & women", "Real numbers"],
        },
        gets: "Word of mouth and referrals that keep adoption growing.",
        why: "Discovering the service isn't the same as trusting it. Content runs in four steps (awareness, how it works, use cases, trust), so people first understand the journey, then see it work for someone like them. Over the year the voice shifts from the campaign to citizens and agents, moving from awareness to community-driven advocacy.",
        examples: {
          label: "Trust content",
          items: [
            "Beneficiary testimonials",
            "Frontline agent stories",
            "Elderly, women and student beneficiaries",
            "Walkthroughs: booking, agent check, payment, tracking",
            "Use cases: income and birth certificates, pensions, property tax, bills, scholarships",
          ],
        },
      },
    ],
    flagship: {
      step: { short: "12-month plan", title: "The 12-month roadmap" },
      name: "Launch loud, then let citizens talk",
      what: "Four quarters, moving from awareness to advocacy.",
      timeline: [
        {
          time: "Months 1–3",
          moment: "Launch: walkthrough film, launch ads, radio, citizen videos",
          goal: "Make the whole state aware, and show how it works.",
          focus: [
            "Product walkthrough and use-case videos",
            "Launch ads, radio and TV, theatre and OTT",
            "50 citizen-made videos and 10 regional creators",
            "Autos, buses, transit stations and gated communities",
          ],
          why: "First-time adoption across city, town and village, and trust built early through real citizen stories.",
        },
        {
          time: "Months 4–6",
          moment: "Try it at home: testimonials, local-language creatives, WhatsApp",
          goal: "Turn awareness into first bookings.",
          focus: [
            "A “try it at home” campaign",
            "Beneficiary, citizen and rural success stories",
            "District-level use-case videos in local languages",
            "WhatsApp community push and hyperlocal ads",
          ],
          why: "More first-time users and bookings, and deeper reach into rural and semi-urban areas through word of mouth.",
        },
        {
          time: "Months 7–9",
          moment: "Proof: documentary, agent stories, a citizen challenge",
          goal: "Let citizens and agents do the convincing.",
          focus: [
            "A documentary on the service's journey",
            "Frontline agent and rural transformation stories",
            "A citizen challenge and a referral campaign",
            "Public reaction videos and a success meet",
          ],
          why: "The service settles in as trusted and reliable, and the talk moves from campaign messages to citizens recommending it.",
        },
        {
          time: "Months 10–12",
          moment: "Impact: statewide film, results, a final PR push",
          highlight: true,
          goal: "Show the results and lock in the habit.",
          focus: [
            "Statewide impact film and success stories series",
            "Results, milestones and district highlights",
            "A beneficiary count campaign and infographics",
            "Awareness refresh, retargeting and a final PR push",
          ],
          why: "Statewide recall and long-term use, with the service becoming the preferred way to reach government services.",
        },
      ],
      titleCardLabel: "The opening move",
      titleCard: "“Leaders arrive at the launch in doorstep-service autos.”",
    },
    outcomes: [
      { title: "Statewide awareness", detail: "Known across urban, semi-urban and rural areas." },
      { title: "More people using it", detail: "Strong growth in first-time users and monthly bookings." },
      { title: "Higher trust", detail: "Confidence in verified agents, a clear process and government-backed delivery." },
      { title: "Last-mile reach", detail: "Easier access for remote and underserved communities." },
      { title: "Inclusion", detail: "More use by elders, women, people with disabilities and anyone who can't easily travel." },
      { title: "Less effort", detail: "Less travel, shorter waits, simpler access to essential services." },
      { title: "A lasting ecosystem", detail: "Ongoing engagement through social, WhatsApp, community outreach and local partners." },
      { title: "The default way", detail: "The preferred, trusted way to get government services from home." },
    ],
    shift: {
      from: "A government scheme people hear about once.",
      to: "The way citizens get government services, from home.",
    },
  },
  {
    name: "Chiropractor's personal brand",
    category: "Chiropractic & spine health",
    place: "India",
    job: "Personal brand",
    cover: "/strategy/cover-chiropractor.webp",
    coverFocus: "50% 40%",
    brief: "I'm one of the few [internationally certified chiropractors] in India. I want to be the name people trust for chiropractic, not just another health creator.",
    briefShort: "Rare credentials. I want to be India's trusted chiropractic voice.",
    notA: "credibility",
    realProblem: "packaging",
    insight: "The certifications, the practice and the industry role are already there. The profile communicates expertise, but not the scale of it, so it reads like a good wellness creator instead of the country's leading chiropractic voice. For a doctor, it's not about views. It's about what someone feels within five seconds of opening the profile.",
    challenges: [
      { issue: "Authority positioning", why: "Posting more won't fix it; every piece has to reinforce leadership, not just information." },
      { issue: "Indian audience connection", why: "Indian viewers connect with a situation, not a condition name, and some content feels too clinical or western." },
      { issue: "Content packaging", why: "The ideas are strong, but hooks don't land hard enough and the editing doesn't carry the emotional weight." },
      { issue: "Visual identity", why: "No repeatable typography, editing style or design pattern, so nobody recognises the content in the first two seconds." },
      { issue: "Low awareness", why: "Chiropractic is still misunderstood in India, and myths about safety and cracking sounds hold patients back." },
    ],
    offline: {
      title: "Already there · the chiropractor",
      items: ["Internationally certified", "Heads a chiropractic practice", "A leadership role in the profession"],
    },
    online: {
      title: "On the feed · today",
      items: ["Reads like a wellness creator", "Too clinical for Indian viewers", "No look anyone would recognise"],
      note: "The expertise is real. The feed doesn't show the scale of it.",
    },
    levers: [
      {
        name: "Authority",
        job: "Answer the fears that stop people booking.",
        usually: "Generic spine tips, with a different topic every day.",
        why: "Most potential patients hold back because of myths: the cracking sounds, safety, whether it even works. When a doctor confidently takes on the hardest questions, the audience trusts them more. And the industry role is the biggest differentiator available: almost no creator in this space can speak from that level of authority.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Myth vs Fact", detail: "Common misconceptions about chiropractic, tackled head-on until the series becomes a signature IP." },
            { title: "Ask the Chiropractor", detail: "Real audience doubts answered, so curiosity turns into a consultation." },
            { title: "Certified vs Unqualified", detail: "Safety, standards and certification: who is legally qualified, and how to choose." },
          ],
        },
        examples: {
          label: "Example topics",
          items: [
            "“Is chiropractic dangerous?”",
            "“Are the cracks and pops real or fake?”",
            "“Why you should never self-adjust your neck.”",
            "“How many sessions does chiropractic actually need?”",
            "“Who should not do chiropractic?”",
          ],
        },
        gets: "Signature series that make him the profession's voice, not just a practitioner.",
      },
      {
        name: "Relatability",
        job: "Talk about the situation, not the condition.",
        usually: "Condition names and diagrams. Correct, but it creates distance.",
        why: "Indian audiences don't connect with a condition name. They connect with their own day: long sitting hours, WFH setups, laptop posture, commutes and phone habits. This is one of the highest-engagement buckets because the audience it reaches is massive, from IT employees and students to gamers, gym beginners and bike riders. Sports content then flips the script, showing chiropractic as performance, not just pain relief.",
        move: { kind: "beforeAfter", before: "“Sciatica explained”", after: "“That pain that shoots down your leg”" },
        examples: {
          label: "Example topics",
          items: [
            "“Your office chair might be the real reason your back hurts”",
            "“Why Indian work culture is quietly destroying posture”",
            "“The real reason your neck hurts every evening after work”",
            "“Laptop posture mistakes almost every WFH person is making”",
            "“Why professional athletes use chiropractic regularly”",
          ],
        },
        gets: "Office workers, students and gym-goers thinking, “he gets my life.”",
      },
      {
        name: "Packaging",
        job: "Why someone stops, stays and knows whose video it is.",
        usually: "Slow pacing, information overload, a corporate look.",
        why: "Good information alone doesn't hold attention on Instagram; the experience around it does. Every video has to open with curiosity, a pain point or a challenged assumption in the first two seconds, then follow a storytelling arc instead of a lecture. A consistent look builds subconscious recall, which is worth more than any single viral video.",
        move: {
          kind: "signals",
          intro: "Every reel built to be recognised in two seconds:",
          signals: ["Hooks that land", "A signature edit", "Repeatable covers", "One visual language"],
        },
        examples: {
          label: "Hook directions",
          items: [
            "“Most people think this is completely normal.”",
            "“Your spine is silently getting worse if you do this daily.”",
            "“Don't try this adjustment at home, here's why.”",
            "“Most office workers are ignoring this problem entirely.”",
          ],
        },
        gets: "Reels that get finished, and a look people recall before they read the name.",
      },
    ],
    flagship: {
      step: { short: "60-day plan", title: "The 60-day plan" },
      name: "Comfort first, then authority, then recall",
      what: "Three phases. Clarity before credentials.",
      timeline: [
        {
          time: "Weeks 1–3",
          moment: "Trust: myth busting, FAQs, everyday pain points",
          goal: "Help people understand chiropractic and stop fearing it.",
          focus: ["Myth busting", "FAQ content", "Lifestyle pain points", "Intro educational reels"],
          why: "Most Indian audiences don't fully understand chiropractic, worry about safety and don't know when they need it. Before authority, they need comfort and clarity.",
        },
        {
          time: "Weeks 4–6",
          moment: "Authority: certification, industry insight, thought leadership",
          goal: "Position him as a leading authority, trusted educator and industry voice.",
          focus: ["Professional insights", "Industry awareness", "Certification & credibility", "Thought leadership"],
          why: "Once trust is there, the audience is open to deeper expertise and premium positioning. This is where a doctor creating content becomes a trusted authority.",
        },
        {
          time: "Weeks 7–8",
          moment: "Recall: behind the scenes, trends, replying to comments",
          highlight: true,
          goal: "Build recall, emotional connection and long-term familiarity.",
          focus: ["Humanised content", "BTS clinic moments", "Trend adaptation", "Replying to comments"],
          why: "People trust doctors more when they feel familiar and consistent. Sometimes the content just needs to show the person behind the doctor.",
        },
      ],
      titleCardLabel: "The insight behind it",
      titleCard: "“It's about what someone feels within 5 seconds of opening your profile.”",
    },
    outcomes: [
      { title: "Patient trust", detail: "Credibility that turns a viewer into someone who walks into the clinic." },
      { title: "Recommendations", detail: "People sending the profile to someone they care about." },
      { title: "Category leadership", detail: "A voice that protects the profession from misinformation." },
      { title: "Media & collaborations", detail: "Recognition and brand partnerships that follow authority." },
      { title: "Lasting equity", detail: "A compounding flywheel no paid ad can replicate." },
    ],
    shift: {
      from: "A chiropractor on Instagram.",
      to: "The representative voice of chiropractic in India.",
    },
  },
  {
    name: "State government schemes",
    category: "Public schemes & campaigns",
    place: "Karnataka",
    job: "Scheme communication",
    cover: "/strategy/cover-state-schemes.webp",
    coverFocus: "50% 40%",
    brief: "We launch new schemes and campaigns every year. We need people to [understand them, remember them] and actually take part.",
    briefShort: "Schemes launch every year. People need to understand and use them.",
    notA: "launch",
    realProblem: "recall",
    insight:
      "A scheme only creates impact when people understand it, remember it and take part. Most fall short not because they're badly designed, but because the communication stays formal and inaccessible. The initiatives already exist. The job is to make sure they reach every citizen, and stay with them after launch day.",
    challenges: [
      { issue: "Formal language", why: "Circular-style messaging loses people before they learn if it's for them." },
      { issue: "Announcements, not stories", why: "A one-time announcement is heard once. A public story gets retold." },
      { issue: "Stuck on official pages", why: "Only people who already follow the department ever see it." },
      { issue: "Trust from the top down", why: "Announcements alone don't convince. Real people's stories do." },
      { issue: "Silence after launch", why: "Long-term schemes fade from memory without sustained visibility." },
    ],
    offline: {
      title: "Already there · the schemes",
      items: ["Schemes that already exist", "Campaigns across health, farming, education", "Real beneficiaries in every district"],
    },
    online: {
      title: "In the way · today",
      items: ["Formal, hard-to-read announcements", "Stuck on official pages", "Forgotten once the launch ends"],
      note: "Most schemes don't fail on design. They fail on being understood.",
    },
    levers: [
      {
        name: "Make it simple",
        job: "Turn a government notice into something a citizen can act on.",
        usually: "A formal circular, a press note and a poster full of rules.",
        move: { kind: "beforeAfter", before: "A notice nobody reads to the end", after: "Who benefits, how to apply, by when" },
        why: "Citizens engage more when information is simple and relatable. So every scheme gets broken down into the questions people actually ask: am I eligible, what do I get, how do I apply, and by when. Myth-vs-fact posts clear the confusion before it spreads.",
        examples: {
          label: "Content systems",
          items: ["Scheme explainers", "FAQ videos", "Animated breakdowns", "Motion graphics", "Talking-head explainers", "Myth vs fact"],
        },
        gets: "Citizens who know if it's for them, and what to do next.",
      },
      {
        name: "Beyond official pages",
        job: "Reach every age and district, not just the department's followers.",
        usually: "Posting on the official handle and waiting.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Digital", detail: "Instagram, YouTube, X, WhatsApp circulation and regional media pages" },
            { title: "Creators", detail: "creator collaborations, youth and digital-first, Kannada-first multilingual" },
            { title: "On ground", detail: "public activations, event coverage, offline branding, district storytelling" },
          ],
        },
        why: "Awareness today is shaped by reels, regional content and real-time updates, not press notes. Communication has to reach beyond official pages, so the same message is cut for every platform, carried by creators, and backed by paid media and on-ground activity in the districts.",
        examples: {
          label: "Channels",
          items: ["Reels & YouTube", "WhatsApp circulation", "Regional media pages", "Creator amplification", "Paid media", "Outdoor media"],
        },
        gets: "Statewide reach across ages, in the language people use.",
      },
      {
        name: "Real stories",
        job: "Let beneficiaries, not announcements, build the trust.",
        usually: "Ministers on stage and numbers in a press release.",
        move: {
          kind: "signals",
          intro: "Trust built from what's happening on the ground:",
          signals: ["Beneficiary stories", "Field coverage", "District wins", "Milestone updates"],
        },
        why: "Real stories create stronger trust than announcements alone. Showing the scheme working in a citizen's own district makes it believable, and makes the next person more likely to apply. Hyperlocal stories also make a statewide scheme feel close to home.",
        examples: {
          label: "Formats",
          items: ["Beneficiary testimonials", "Documentary storytelling", "Ground implementation stories", "District-level stories", "Field documentation"],
        },
        gets: "Higher trust, more sign-ups, and schemes people keep talking about.",
      },
    ],
    flagship: {
      step: { short: "5-phase model", title: "The execution model" },
      name: "From announcement to statewide recall",
      what: "Five phases, from the first day of a scheme to the year after.",
      timeline: [
        {
          time: "Phase 1",
          moment: "Launch: films, reels, multilingual creatives, outdoor",
          goal: "Immediate visibility and statewide attention.",
          focus: ["Launch films", "Reels", "Multilingual communication", "Announcement creatives", "Outdoor media"],
          why: "A scheme needs a strong first moment. The result: launch awareness and early public recall.",
        },
        {
          time: "Phase 2",
          moment: "Simplify: eligibility explainers, FAQs, myth vs fact",
          goal: "Make it easy to understand and access.",
          focus: ["Eligibility explainers", "FAQs", "Myth vs fact", "Creator-led storytelling", "District relevance"],
          why: "Citizens engage more when information is simple and relatable. The result: better understanding and accessibility.",
        },
        {
          time: "Phase 3",
          moment: "Amplify: WhatsApp, regional pages, creators, paid media",
          goal: "Reach beyond official pages.",
          focus: ["Social distribution", "WhatsApp circulation", "Regional pages", "Creator collaborations", "Paid media"],
          why: "Communication shouldn't stop at the department's handle. The result: wider statewide reach across demographics.",
        },
        {
          time: "Phase 4",
          moment: "Trust: beneficiary stories, testimonials, field coverage",
          goal: "Turn awareness into trust and sign-ups.",
          focus: ["Beneficiary stories", "Testimonials", "Implementation coverage", "Field narratives"],
          why: "Real stories create stronger trust than announcements alone. The result: higher public trust and participation.",
        },
        {
          time: "Phase 5",
          moment: "Recall: milestone updates, reminders, yearly continuity",
          highlight: true,
          goal: "Keep the scheme in public memory.",
          focus: ["Milestone updates", "Reminder campaigns", "Yearly continuity"],
          why: "Long-term initiatives need sustained visibility. The result: lasting awareness and stronger public memory.",
        },
      ],
      titleCardLabel: "The idea",
      titleCard: "“Schemes shouldn't stay announcements. They should become public stories.”",
    },
    outcomes: [
      { title: "Better awareness", detail: "More citizens know the scheme exists, across every district." },
      { title: "Stronger accessibility", detail: "Clear eligibility and steps, so information is easy to act on." },
      { title: "Increased adoption", detail: "More eligible people actually apply and use the scheme." },
      { title: "Higher participation", detail: "Citizens take part in campaigns, not just hear about them." },
      { title: "Wider visibility", detail: "Implementation is seen statewide, not only on official pages." },
      { title: "Long-term recall", detail: "Schemes stay in public memory well after launch day." },
    ],
    shift: {
      from: "Schemes announced once, in official language.",
      to: "Public stories every district understands and remembers.",
    },
  },
  {
    name: "OTT streaming platform",
    category: "Streaming & entertainment",
    place: "India",
    job: "Creator distribution",
    cover: "/strategy/cover-ott.webp",
    coverFocus: "50% 40%",
    brief: "We invest heavily in great shows. Now we need people to [not stop talking] about every release.",
    briefShort: "Great shows. We want people talking about every one.",
    notA: "content",
    realProblem: "distribution",
    insight:
      "Every platform already invests in better content and better influencers. But the biggest shows aren't remembered for the biggest budgets. They're remembered because people couldn't stop seeing them.",
    challenges: [
      { issue: "Great content isn't enough", why: "A great show doesn't become popular on its own. People have to keep running into it." },
      { issue: "Ads aren't how people discover", why: "Shows are found because someone shared something interesting, not because of an advert." },
      { issue: "Releases fade after launch", why: "Promotion is built per campaign, so the noise stops when the campaign does." },
      { issue: "Generic pages and paid posts", why: "Official pages and paid campaigns alone can't keep a series in people's feeds." },
      { issue: "Ads made from scratch", why: "Every new creative is a guess, with no proof it works before the money goes in." },
    ],
    offline: {
      title: "Already there · the platform",
      items: ["Big bets on great shows", "Better content, better influencers", "Releases full of shareable moments"],
    },
    online: {
      title: "On the feed · today",
      items: ["Promotion stops after launch", "Generic pages and paid campaigns", "Moments that don't travel"],
      note: "Great content doesn't become popular on its own. People have to keep seeing it.",
    },
    levers: [
      {
        name: "Theme pages",
        job: "Keep every release inside people's feeds, every day.",
        usually: "One official page. A trailer drop. A few paid posts.",
        move: {
          kind: "signals",
          intro: "Creator-led pages, posting daily from what a show already has:",
          signals: ["Iconic scenes", "Dialogues", "Fan theories", "Memes"],
        },
        why:
          "Entertainment is already built for short form: every show is full of scenes, twists and lines people want to share. These aren't official brand pages. They're entertainment-first pages built for the algorithm, putting out enough volume to learn what audiences actually engage with.",
        examples: {
          label: "What the pages post",
          items: ["Trailers and episodes", "Character moments", "Reactions", "Recommendations", "Edits"],
        },
        gets: "1,200 videos a month in the algorithm, and constant testing of what lands.",
      },
      {
        name: "Conversation IPs",
        job: "Give fans a reason to come back between releases.",
        usually: "Go quiet until the next big campaign.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Scene of the Week", detail: "the moment everyone is replaying, every week" },
            { title: "Fan Theory Friday", detail: "guesses, breakdowns and debates fans join in on" },
            { title: "Watch or Skip?", detail: "honest calls that turn into recommendations" },
          ],
        },
        why:
          "Instead of waiting for the next campaign, the ecosystem stays active through recurring formats audiences return for. Repeated every week, they become recognisable, and that's what builds retention and brand recall.",
        examples: {
          label: "More recurring formats",
          items: ["Dialogue That Stayed With Me", "Guess the Next Twist", "Character Power Rankings", "Weekend Watchlist", "Hidden Details You Missed", "Best Performances This Week"],
        },
        gets: "Weekly formats people recognise, and recall that builds release to release.",
      },
      {
        name: "Organic to paid",
        job: "Only put money behind what's already working.",
        usually: "Ads made from scratch, launched on a hunch.",
        move: { kind: "beforeAfter", before: "Ads made from scratch, then hoped for", after: "Proven organic winners, amplified with paid" },
        why:
          "Thousands of videos are tested organically every month, and real audience engagement picks the winners. Those become the ads, instead of creatives made from scratch. Organic validates. Paid amplifies.",
        examples: {
          label: "Winning videos become",
          items: ["Meta ads", "YouTube ads", "App install campaigns", "Subscription campaigns", "Launch promotions"],
        },
        gets: "Proven ad creatives, lower creative risk and a system that keeps improving.",
      },
    ],
    flagship: {
      step: { short: "3-phase plan", title: "The 3-phase rollout" },
      name: "Seen, shared, talked about, must watch",
      what: "Build the creator network, find what breaks out, then turn it into a system.",
      timeline: [
        {
          time: "Phase 1",
          moment: "Build: audience map, creator personas, creators vetted and briefed",
          goal: "Set up a creator network built for entertainment.",
          focus: ["Audience and content analysis", "Creator persona map", "Source and vet creators", "Brand guardrails and briefs"],
          why: "The pages only work if the right creators run them, inside clear guardrails.",
        },
        {
          time: "Phase 2",
          moment: "Scale: campaigns live, hunting formats that break out",
          goal: "Create enough volume to find what audiences engage with.",
          focus: ["Campaigns live", "Test hooks, styles and formats", "Find breakout videos"],
          why: "Some videos perform, some outperform. The winners become the blueprint for everything after.",
        },
        {
          time: "Phase 3",
          moment: "Systemize: lock the playbook, cut what underperforms, double down on winners",
          highlight: true,
          goal: "Turn what works into an always-on engine.",
          focus: ["Lock the creator playbook", "Cut underperforming creators", "Double down on top performers", "Push winners into paid"],
          why: "Every new trailer, episode and announcement then lands in an ecosystem that's already running. The conversations, audiences and distribution compound.",
        },
      ],
      titleCardLabel: "The formula",
      titleCard: "“Virality = great formats × enough distribution.”",
    },
    outcomes: [
      { title: "An audience already listening", detail: "Every future trailer, series or announcement launches into it." },
      { title: "A viral content library", detail: "Hundreds of reusable short-form assets and proven storytelling formats." },
      { title: "Recurring conversation IPs", detail: "Weekly formats that keep fans engaged between releases." },
      { title: "Proven ad creatives", detail: "Paid built on organic winners, with lower creative risk." },
      { title: "A self-improving system", detail: "Organic and paid engines that keep getting better on their own." },
    ],
    shift: {
      from: "Marketing one release at a time.",
      to: "An always-on creator ecosystem every release launches into.",
    },
  },
  {
    name: "Leadership & government PR",
    category: "Public communication",
    place: "Karnataka",
    job: "Digital PR system",
    cover: "/strategy/cover-leadership-pr.webp",
    coverFocus: "50% 40%",
    brief: "The work is already happening on the ground. Now we want [citizens to actually see it], and to know who's behind it.",
    briefShort: "The work is happening. We want citizens to see it.",
    notA: "delivery",
    realProblem: "visibility",
    insight:
      "Schemes are running and leaders are in the field. But citizens no longer follow governance through press releases or news channels. Awareness spreads through reels, trust through stories, and perception is shaped online, so work that never reaches the feed might as well not have happened.",
    challenges: [
      { issue: "Updates still go out as press releases", why: "Citizens now get their picture of governance on their phones, not from the news." },
      { issue: "Schemes are hard to understand", why: "Many initiatives miss the people they're for because the information is hard to follow on a phone." },
      { issue: "Announcements, not stories", why: "People connect with implementation they can see and stories they relate to, not with announcements alone." },
      { issue: "Results stay invisible", why: "Trust comes when citizens can see the work being done and what it changed." },
      { issue: "Visibility comes in bursts", why: "Familiarity and recall only build when people see the work consistently." },
    ],
    offline: {
      title: "Already there · the work",
      items: ["Schemes running in every district", "Leaders out in the field", "Real impact on real families"],
    },
    online: {
      title: "On the feed · today",
      items: ["Press releases nobody shares", "Schemes too hard to follow", "Leaders seen only at events"],
      note: "Citizens judge governance on their feed now, not in the morning paper.",
    },
    levers: [
      {
        name: "Leaders",
        job: "Make the person behind the work visible, week after week.",
        usually: "A press note, a stage photo, then silence until the next event.",
        move: { kind: "beforeAfter", before: "Press notes and event photos", after: "A leader citizens see at work, every week" },
        why:
          "Citizens build familiarity with people they see regularly, not ones they see only at events. So leadership communication becomes a steady stream of governance updates, field coverage and talking-head updates. Human stories from the constituency show the impact, so the leader comes across as active and connected, not just announced.",
        examples: {
          label: "Content systems",
          items: [
            "Governance highlights and constituency updates",
            "Beneficiary and public impact stories",
            "Public appearance and event coverage",
            "Regional pages for local updates",
            "Talking-head leadership updates",
            "Human-centred governance storytelling",
          ],
        },
        gets: "Familiarity first, then trust, then recall across the state.",
      },
      {
        name: "Departments",
        job: "Turn schemes into something a citizen can follow and use.",
        usually: "Circulars and eligibility tables nobody reads to the end.",
        move: {
          kind: "tiers",
          tiers: [
            { title: "Explain", detail: "scheme explainers, FAQ videos, motion graphics and daily advisories, in several languages" },
            { title: "Show", detail: "beneficiary videos, field coverage, documentaries and district success stories" },
            { title: "Sustain", detail: "awareness campaigns, creator collaborations, youth content, every platform" },
          ],
        },
        why:
          "A scheme nobody understands is a scheme nobody uses, so departments start by making information easy to take in. Next they show the scheme working, because trust follows what citizens can see. Then they keep it going across platforms, because recall needs constant engagement, not a one-off push.",
        examples: {
          label: "Content systems",
          items: [
            "Scheme and eligibility explainers",
            "Initiative stories with district-level impact",
            "Animated and motion-graphic explainers",
            "Ground-level documentaries",
            "Real-time governance updates",
            "Targeted ads and digital distribution",
          ],
        },
        gets: "Schemes people understand, then see working, then remember.",
      },
      {
        name: "Campaign loop",
        job: "Keep every announcement alive long after launch day.",
        usually: "One big launch, then nothing until the next scheme.",
        move: {
          kind: "signals",
          intro: "Every campaign runs the same loop:",
          signals: ["Launch fast", "Simplify", "Distribute", "Prove it"],
        },
        why:
          "A launch reaches people once. The loop goes out fast, then breaks the scheme down into eligibility, benefits and myth-vs-fact, then spreads it through the channels people already use. Beneficiary proof follows, then follow-ups and milestones, so the campaign stays in public memory long after launch day.",
        examples: {
          label: "The five steps",
          items: [
            "Rapid: launch creatives, reels, multilingual updates, press adaptation",
            "Simplify: eligibility, benefits, FAQs, myth vs fact, district relevance",
            "Distribute: Instagram, YouTube, WhatsApp, regional pages, creators, paid",
            "Public trust: beneficiary stories, field coverage, testimonials",
            "Continuous recall: follow-ups, milestones, participation campaigns",
          ],
        },
        gets: "Wider reach, better retention and recall that outlasts the news cycle.",
      },
    ],
    flagship: {
      step: { short: "3-phase plan", title: "The 3-phase evolution" },
      name: "Familiar, then trusted, then remembered",
      what: "Three phases for leadership PR, each one earning the right to the next.",
      timeline: [
        {
          time: "Phase 1",
          moment: "Presence: governance updates, field coverage, regional pages, short explainers",
          goal: "Build a strong, consistent digital presence.",
          focus: ["Governance updates", "Public appearance coverage", "Regional communication", "Social programme highlights", "Short-form explainers"],
          why: "Consistency and visibility make a leader familiar and recognisable to citizens.",
        },
        {
          time: "Phase 2",
          moment: "Trust: beneficiary stories, constituency narratives, human-centred storytelling",
          goal: "Build an emotional connection through visible public impact.",
          focus: ["Beneficiary stories", "Constituency narratives", "Public-awareness content", "Human-centred storytelling"],
          why: "Citizens connect more with implementation they can see and stories they relate to than with announcements.",
        },
        {
          time: "Phase 3",
          moment: "Recall: initiative explainers, statewide issues, youth-focused outreach",
          highlight: true,
          goal: "Position the leader as active and digitally connected.",
          focus: ["Governance narratives", "Initiative explainers", "Thought-led communication", "Statewide issues", "Youth outreach"],
          why: "Long-term recall comes from clarity, consistency and communication with authority behind it.",
        },
      ],
      titleCardLabel: "The line it's built on",
      titleCard: "“The impact already exists. Our role is to make sure people see it.”",
    },
    outcomes: [
      { title: "Wider public awareness", detail: "Schemes and initiatives reach more people, in more languages." },
      { title: "Better accessibility", detail: "Information citizens can actually understand and act on." },
      { title: "Stronger public trust", detail: "Implementation and outcomes people can see for themselves." },
      { title: "Stronger leadership recall", detail: "Authority and recognition built over months, across the state." },
      { title: "Youth engagement", detail: "Digital-first content that reaches younger citizens where they are." },
      { title: "Long-term digital recall", detail: "A communication ecosystem people recognise and come back to." },
    ],
    shift: {
      from: "Governance people read about once, in a press note.",
      to: "Governance citizens see, understand and remember.",
    },
  },
];
