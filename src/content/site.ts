import type { ComponentProps } from "react";
import type { Compare } from "@/components/work/compare";

// Single source of truth for site copy, matching the approved canvas ("The Plot").
// Voice rules live in PLAN.md (no em dashes). The CV is the source of truth for facts.

export const profile = {
  name: "Ifeanyi Anyanwu",
  initials: "IA",
  role: "Full-Stack Engineer",
  location: "Malta",
  headline: { lead: "I ship TypeScript products", accent: "end to end." },
  /** Under the hero headline: what the work covers and where it happens now. */
  lede: "From the interface to the API behind it, in production since 2022. Now building the events platform at LetsDap.",
  glance: ["Full-stack engineer", "3+ years", "Next.js · NestJS · TypeScript", "Malta, open to remote"],
  intro:
    "Full-stack engineer shipping TypeScript products end to end, from the interface to the API behind it. Now building the events platform at LetsDap, from Malta.",
  note: "that's me, probably thinking about the next dish I want to cook",
  signature: "For the plot.",
  email: "anyanwuifeanyi001@gmail.com",
  portrait: { src: "/images/portrait-2026-11-full.jpg", alt: "Portrait of Ifeanyi Anyanwu" },
};

export const links = {
  linkedin: "https://www.linkedin.com/in/ifeanyianyanwu",
  github: "https://github.com/ifeanyianyanwu",
  /** Built from the CV without phone, location or placeholders. Re-export when the CV changes. */
  cv: "/cv/ifeanyi-anyanwu-cv.pdf",
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
] as const;

export const marquee = [
  "Ships on time",
  "Experiments in the kitchen",
  "Learning lawn tennis",
  "Reopening the sketchbook",
  "Says yes, for the plot",
] as const;

export const timeline = [
  { year: "2019", label: "Pharmacy wasn't it" },
  { year: "2020", label: "A mentor, then Aptech" },
  { year: "2022", label: "First production code" },
  { year: "2025", label: "Moved to Malta" },
  { year: "2026", label: "First Class · Top 10" },
] as const;

export const proof = [
  { value: "1.5s", label: "load time, down from 9 to 15s" },
  { value: "75%", label: "test coverage, built from zero" },
  { value: "Top 10", label: "CodeSprintMT 2026, solo, one day" },
  { value: "3+ yrs", label: "shipping TypeScript in production" },
] as const;

/** How I work with AI: the rule, then three real checks, each backed by its case study. */
export const checks = {
  eyebrow: "How I work with AI",
  headline: { lead: "Quick to build.", accent: "Slow to trust." },
  lede: "I build with AI tools every day. The faster code gets written, the more the checking matters, so I work the same way every time:",
  steps: [
    { title: "Plan first.", body: "I plan each change with the AI tool before any code gets written." },
    { title: "Small steps.", body: "One change at a time, each in its own small commit." },
    { title: "Read it all.", body: "I read every change before I keep it, and look hardest at payment and security code." },
    { title: "Fix it for good.", body: "When I catch a mistake, I turn the fix into a rule or a test so it can't come back." },
  ],
  proofIntro: "Three times the checking paid off:",
  items: [
    {
      slug: "codesprintmt",
      title: "Know every line.",
      body: "I built a hackathon project in a day with AI tools and checked each change before keeping it. Days later, the judges asked me to explain my code, and I could.",
    },
    {
      slug: "connecthub",
      title: "Passing isn't proof.",
      body: "All 24 test cases passed. Months later I reviewed the code again, found security holes the tests never looked for, and fixed them.",
    },
    {
      slug: "fraud-detection",
      title: "Check the claims too.",
      body: "I reread our machine learning report against its own code. Three claims didn't hold, so I published the corrections.",
    },
  ],
} as const;

export type Recipe = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  serves: string;
  prep: string;
  ingredients: string;
  result: { value: string; note: string };
  footnote?: string;
  flagship?: boolean;
  /** Flagship only: a before/after diagram wipe (see `components/work/diagrams.tsx`). */
  compare?: ComponentProps<typeof Compare>;
  /** Flagship only: the plotted result. `down` = lower is better. */
  chart?: { label: string; from: string; to: string; trend: "down" | "up" };
};

/** Project facts in recipe-card form: Serves · Prep · Ingredients · Result. */
export const recipes: Recipe[] = [
  {
    slug: "deimr",
    name: "DEIMR",
    eyebrow: "DEIMR · Marketplace · 2023",
    headline: "Fast is a feature.",
    serves: "~1,000 users, storefront and buyer dashboard",
    prep: "2023 · sole storefront engineer",
    ingredients: "Next.js, React.lazy + Suspense, WebP, caching",
    result: { value: "1.5s", note: "page load, from 9 to 15s" },
    footnote:
      "Measured with Lighthouse before and after route-level code-splitting, WebP images and Next.js caching.",
    flagship: true,
    compare: {
      label: "Compare DEIMR's architecture before and after the move to Next.js",
      before: { label: "Before · React", note: "9 to 15s", diagram: "deimr-before" },
      after: { label: "After · Next.js", note: "~1.5s", diagram: "deimr-after" },
    },
    chart: { label: "Load time", from: "9 to 15s", to: "~1.5s", trend: "down" },
  },
  {
    slug: "health-recipes-app",
    name: "Wellness recipe app",
    eyebrow: "Wellness app · AI chat · 2026",
    headline: "Answers that stay on topic.",
    serves: "A health-tech client, under NDA",
    prep: "Mar to Jun 2026 · sole engineer on v1",
    ingredients: "Next.js, Supabase + pgvector, Vercel AI SDK, Stripe",
    result: { value: "~10 weeks", note: "from empty repo to working v1" },
  },
  {
    slug: "codesprintmt",
    name: "CodeSprintMT 2026",
    eyebrow: "CodeSprintMT 2026 · Hackathon",
    headline: "One day. One API. Top 10.",
    serves: "Charity donors, contactless",
    prep: "One day, solo",
    ingredients: "Signed Mastercard API client with a mock mode, OAuth 1.0a, RSA-SHA256, .p12 keystores",
    result: { value: "Top 10", note: "Open Category" },
  },
];

export const chapters = [
  {
    id: "screwdrivers",
    num: "01",
    title: "Screwdrivers first.",
    body: "I fixed extension cords, voltage stabilizers and standing fans. Gadgets too far gone to fix, I opened up for their small motors, and built toy fans and toy cars from them. Pharmacy was the expected path and microbiology the fallback. A mentor pointed me to software, and I chose the thing I loved.",
  },
  {
    id: "shipping",
    num: "02",
    title: "Shipping since 2022.",
    body: "Fintech, marketplaces, events and education, from the interface to the API behind it. I also waited tables, where I was the one they called for the heavy lifting. Pace and people, learned early.",
  },
  {
    id: "plot",
    num: "03",
    title: "For the plot.",
    body: "I plan my weeks carefully and still say yes to the unexpected. In a busy week I saw CodeSprintMT on Instagram, felt underprepared, and signed up before I could overthink it. It landed on my day off, the morning after a waiting shift. I expected a rough build and finished a good one, and a few weeks later the email came: top 10, through to the finals. New dishes, tennis and the sketchbook get the same yes.",
  },
] as const;

export const faq = [
  { q: "Where are you based?", a: "Malta, and open to remote roles." },
  {
    q: "What is your stack?",
    a: "TypeScript end to end: Next.js and React on the front, NestJS and Node on the back, Postgres (Supabase) or MongoDB for data, and model APIs like Gemini for AI features.",
  },
  {
    q: "Do you design too?",
    a: "On my own projects, yes, from the first sketch to the shipped UI. On a team, I'm the engineer who cares how it feels.",
  },
  { q: "What are you looking for?", a: "Engineering roles and collaborations on ambitious products, the kind that push what software can do." },
  {
    q: "Do you actually cook?",
    a: "Yes, and I'll cook just about anything. From home, things like jollof rice, fried rice, rice and stew, ofe akwu with rice, and fufu with Nigerian soups. Beyond that, stir-fries with plenty of chopping, international dishes I want to try and recipes of my own. Pasta is still my favourite.",
  },
  {
    q: "What does “for the plot” mean?",
    a: "Being spontaneous. When there's no real downside, I try it before I overthink it: the unplanned things make the best memories, teach me the most and lead somewhere I didn't expect. Signing up for CodeSprintMT, just because I could, was one of them.",
  },
] as const;

export const contact = {
  eyebrow: "Work with me",
  headline: { lead: "Building something ambitious?", accent: "Let's talk." },
  body: "Open to engineering roles and collaborations. Or just say hi, for the plot.",
};

/**
 * /brief, the quick read: the whole site on one page, for a 30-second skim.
 * Project titles and results come from the work MDX; role titles and dates from `about.roles`.
 * Update `now.updated` whenever the Now lines change.
 */
export const brief = {
  greeting: "Hi, I'm Ifeanyi.",
  intro:
    "I'm a full-stack engineer. I ship TypeScript products end to end, from the interface to the API behind it. Right now I'm building the events platform at LetsDap.",
  proof:
    "Before that, I moved a live marketplace to Next.js and took page loads from 9 to 15 seconds down to about 1.5. I built the frontend of a crypto lending platform from scratch and took its tests from 0% to 75%. In 2026 I built AI chat and Stripe payments for a client's wellness app, and placed top 10, solo, at CodeSprintMT.",
  available: "Open to engineering roles and collaborations.",
  now: { role: "Full-Stack Engineer at LetsDap, part-time.", where: "Malta, open to remote.", updated: "Dec 2026" },
  work: [
    { slug: "deimr", when: "2023", line: "Moved a live marketplace from React to Next.js, as its only storefront engineer." },
    { slug: "health-recipes-app", when: "2026", line: "AI chat that answers from each recipe and cites its sources, plus Stripe payments. Client work, under NDA." },
    { slug: "moneypigeon", when: "2024 to 2025", line: "Pre-launch crypto lending with virtual debit cards, in a team of 7." },
    { slug: "connecthub", when: "2026", line: "A social PWA that matches people by hobbies with Gemini embeddings." },
    { slug: "codesprintmt", when: "2026", line: "Contactless charity donations with a signed Mastercard API client and simulated payments, solo, in one day." },
  ],
  /** One line per role, keyed by `about.roles[].org`. */
  roles: {
    LetsDap: "Shipped the backend for offline check-in on the events platform. NestJS, TypeScript, Docker.",
    "Freelance client, under NDA": "Sole engineer on v1 of a mobile wellness app: AI chat with cited sources, Stripe payments, and handover to two developers.",
    MoneyPigeon: "Built the frontend from scratch, from wallet sign-in to signed lending transactions on test networks. Helped shape the product with the CEO and designer.",
    DEIMR: "Sole engineer on the storefront and buyer dashboard. Interviewed, onboarded and mentored 2 interns.",
    Meksoft: "A transcript system still in use at a university today.",
  } as Record<string, string>,
  offClock:
    "I cook, from Nigerian classics to recipes of my own. I'm learning lawn tennis and reopening my sketchbook. I dabble in psychology and philosophy, and I think from first principles: the whys, then the hows. When there's no real downside, I say yes before I overthink it.",
};

/** Journal drafts in progress ("On the stove"). Listed on /journal, not linked. Remove one when its post ships. */
export const stove = [
  { title: "The curse of taste and competence", tag: "Craft" },
  { title: "The importance of competence as a leader", tag: "Leadership" },
] as const;

/** /about. Roles, titles and dates come from the CV; story from the profile. */
export const about = {
  headline: { lead: "The longer", accent: "version." },
  lede: "Full-stack engineer in Malta, always building toward what's next. Here's how I got here, and the CV if you'd rather skim.",
  note: "screwdrivers first, code second",
  short:
    "3+ years shipping production TypeScript. Frontend-strong, with NestJS, Node and Express on the back. First Class BSc, top 10 at CodeSprintMT 2026.",
  story: [
    { year: "Early", kind: "Life", title: "Screwdrivers first.", body: "Growing up in Nigeria, I fixed extension cords, voltage stabilizers and standing fans. Gadgets too far gone to fix, I opened up for their small motors, and built toy fans and toy cars from them." },
    { year: "2019", kind: "Study", title: "Not pharmacy.", body: "Pharmacy was the expected path. When it didn't happen, I started microbiology instead." },
    { year: "2020", kind: "Study", title: "A mentor, then Aptech.", body: "Covid closed everything. A senior engineer pointed me to software, and I chose the thing I loved. Advanced Diploma, Distinction." },
    { year: "2022", kind: "Work", title: "First production code.", body: "Meksoft: straight into a live React codebase, learning on the fly. The transcript system I helped build is still used by a university today.", href: "/work/meksoft" },
    { year: "2023", kind: "Work", title: "Fast is a feature.", body: "DEIMR: moved a live marketplace from React to Next.js and took page loads from 9 to 15s down to about 1.5s. Mentored two interns.", href: "/work/deimr" },
    { year: "2024", kind: "Work", title: "Cards, wallets, tests.", body: "MoneyPigeon: built the frontend of a pre-launch crypto lending platform with virtual debit cards from scratch, helped shape its product and design, and took tests from 0% to 75%.", href: "/work/moneypigeon" },
    { year: "Along the way", kind: "Life", title: "Pace and people.", body: "I also waited tables. I was usually the one they called for the heavy lifting." },
    { year: "2025", kind: "Life", title: "Malta.", body: "Moved to finish my degree. Screen Guide went live, and I built the BabaPlug blog for a client.", href: "/work/screen-guide" },
    { year: "2026", kind: "Award", title: "First Class. Top 10.", body: "Graduated on 13 November 2026 with First Class Honours, placed top 10 solo at CodeSprintMT, and started part-time at LetsDap.", href: "/work/codesprintmt" },
  ],
  roles: [
    {
      when: "Oct 2026 to now",
      title: "Full-Stack Engineer",
      org: "LetsDap",
      meta: "Malta, remote · part-time · events platform",
      points: [
        "Shipped the backend implementation for offline check-in on the events platform.",
        "Build and maintain NestJS APIs in TypeScript, with Docker for local development.",
        "Ship features end to end, from API integration to the frontend UI.",
        "Build, test, refactor and review with Claude Code under team rules and guardrails for the agents, with my own review and tests on every change.",
      ],
      stack: "NestJS · TypeScript · Docker · Claude Code · Jira",
    },
    {
      when: "Mar 2026 to Jun 2026",
      title: "Full-Stack Engineer",
      org: "Freelance client, under NDA",
      meta: "Contract · mobile wellness app",
      points: [
        "Sole engineer on v1, from an incomplete brief to handover to two developers.",
        "Built AI chat that answers from each recipe's content and cites its sources.",
        "Built Stripe checkout and webhooks, then redesigned access so payments are tied to user accounts.",
      ],
      stack: "Next.js · TypeScript · Supabase · pgvector · Vercel AI SDK · Stripe",
    },
    {
      when: "Mar 2024 to Oct 2025",
      title: "Software Engineer",
      org: "MoneyPigeon",
      meta: "Remote · contract · pre-launch crypto lending, team of 7",
      points: ["Built the frontend from scratch in Next.js, with wallet sign-in through MetaMask and WalletConnect.", "Connected it to the company's smart contracts on test networks with wagmi and viem: token approvals, deposits, borrowing and repayments.", "Integrated APIs for authentication and virtual debit card issuance.", "Helped shape product and design direction with the CEO and designer.", "Wrote the test suite from scratch: 0% to 75% coverage, with CI on every pull request."],
      stack: "Next.js · TypeScript · wagmi · viem · Jest · React Testing Library · GitHub Actions",
    },
    {
      when: "Feb 2023 to Jan 2024",
      title: "Frontend Engineer",
      org: "DEIMR",
      meta: "Cyprus, remote · full-time · electronics marketplace",
      points: ["Page load from 9 to 15s down to ~1.5s (Lighthouse).", "Migrated React to Next.js; sole developer of the storefront and buyer dashboard (~1,000 users).", "Interviewed, onboarded and mentored 2 frontend interns."],
      stack: "Next.js · React · WebP · code-splitting",
    },
    {
      when: "May 2022 to Dec 2022",
      title: "Frontend Engineer",
      org: "Meksoft",
      meta: "Enugu, Nigeria · contract · transcript management",
      points: ["Student and admin dashboards in React and TypeScript, live at 1 university.", "Replaced a weeks-long manual transcript process; Credo payments."],
      stack: "React · TypeScript · REST · Credo",
    },
  ],
  education: [
    { title: "BSc (Hons) Computer Science, First Class", where: "University of Wolverhampton, via STC Malta · 2026" },
    { title: "Advanced Diploma in Software Engineering, Distinction", where: "Aptech, Nigeria · 2020 to 2023" },
  ],
  kit: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Python", "HTML", "CSS"] },
    { label: "Frontend", items: ["React", "Next.js", "Redux", "Tailwind", "Lighthouse"] },
    { label: "Backend & data", items: ["Node.js", "NestJS", "Express", "REST", "PostgreSQL", "Supabase", "MongoDB", "Sanity"] },
    { label: "AI features", items: ["RAG", "Embeddings", "pgvector", "Vercel AI SDK", "Gemini API"] },
    { label: "Testing & delivery", items: ["Jest", "React Testing Library", "GitHub Actions", "Vercel", "Docker"] },
    { label: "Payments & integrations", items: ["Stripe", "Mastercard API", "OAuth 1.0a", "Credo", "wagmi", "viem", "WalletConnect", "Google Analytics API"] },
    { label: "Learning now", items: ["AI agents", "Agent harnesses", "Running models locally", "Docker, deeper"], learning: true },
    {
      label: "AI in the workflow",
      items: ["Claude Code", "GitHub Copilot", "ChatGPT"],
      note: "For building, tests, refactors, reviews and prototypes, under rules and guardrails set for the agents. I read what every change does and write the tests that prove it.",
    },
  ],
  life: [
    { what: "Cooking: Nigerian classics, dishes from everywhere, my own recipes", note: "experimenting" },
    { what: "Lawn tennis", note: "learning" },
    { what: "Psychology, philosophy and mental models", note: "dabbling" },
    { what: "First principles: breaking things down to the whys and the hows", note: "how I think" },
    { what: "The sketchbook", note: "reopening" },
    { what: "Music, all over the place", note: "always on" },
  ],
  /** What I live by: faith first, then the two mottos (Latin ones get `lang="la"`). */
  creed: [
    { line: "Jesus is King.", meaning: "I've made it this far because of Him." },
    { line: "Amor fati.", latin: true, meaning: "Love of fate. Take the good and the bad as one whole, and treat all of it as a lesson." },
    { line: "Virtus vincit aurum.", latin: true, meaning: "Virtue beats gold. Character and integrity before money." },
  ],
  next: {
    lead: "Software at the edge of what's possible,",
    accent: "built to be useful.",
    body: "Going deeper into applied AI: agents, RAG and AI features that ship inside real products, one small improvement at a time. If you're building something ambitious, I'd love to hear about it.",
  },
};
