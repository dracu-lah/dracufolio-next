/**
 * The work history, as data. `points` are the things that shipped, one line
 * each: a bullet that runs to three lines stops being scanned, and the resume
 * PDF carries the long version.
 *
 * `stack` is a list rather than a sentence so the UI can render it as badges.
 * The same goes for every toolkit row.
 */
export type Job = {
  role: string;
  company: string;
  /** Employer logo. Self-employed work has none, so the card draws an icon chip instead. */
  logo?: string;
  site?: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Developer",
    company: "Lascade LLP",
    logo: "/logos/lascade.png",
    site: "https://lascade.com",
    period: "Nov 2025 - Present",
    points: [
      "Cut a Next.js Worker bundle from 10.16 MB to 9.00 MB gzipped by lazy-loading analytics and chart libraries, fixing deploys that hit Cloudflare's 10 MiB limit",
      "Set up next-intl with 33 locale files, including right-to-left Arabic and Hebrew",
      "Improved load speed on a travel product (36 commits): edge-cached pages, WebP thumbnails (1.9 MB to 0.8 MB) and LCP image fixes",
      "Set up the SEO baseline and analytics tagging, and shipped 65 merged pull requests in 8 months with a designer and a team lead",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Zustand",
      "TanStack Query",
      "Cloudflare Workers",
      "next-intl",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Udyata Information Systems",
    logo: "/logos/udyata.png",
    site: "https://udyata.com",
    period: "Jun 2023 - Aug 2025",
    points: [
      "Built a shared library of 20+ React components that cut the team's build time by about 30 percent",
      "Cut first load with code splitting and lazy loading, and cut network calls by 20 percent",
      "Set up GitHub Actions CI/CD, which cut deploy errors by 15 percent",
      "Shipped B2B and healthcare apps in React and React Native, plus an admin panel and a self hosted OpenStreetMap stack (Nominatim, OSRM)",
    ],
    stack: [
      "React",
      "React Native",
      "Flutter",
      "Next.js",
      "Tailwind",
      "Redux",
      "Zustand",
      "GitHub Actions",
      "Docker",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed, Kerala (part time)",
    period: "2022 - Present",
    points: [
      "Build websites and web apps for Kerala businesses in Next.js and Astro, hosted on Cloudflare and Vercel",
      "Own delivery end to end: domain, hosting, handover, and two weeks of free bug fixes",
    ],
    stack: ["Next.js", "Astro", "Cloudflare", "Vercel"],
  },
];

/** Same line as the resume's Education block. */
export const education = {
  credential: "Diploma, Computer Engineering",
  school: "Maharaja's Technological Institute (MTI), Thrissur",
  period: "2020 - 2023",
};

export const toolkit = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Kotlin", "Python", "HTML", "CSS"],
  },
  {
    label: "Frameworks",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Jetpack Compose",
    ],
  },
  {
    label: "Platform",
    items: [
      "Cloudflare Workers",
      "D1",
      "R2",
      "Durable Objects",
      "OpenNext",
      "Wrangler",
      "Docker",
      "AWS",
      "GCP",
      "Vercel",
    ],
  },
  {
    label: "Practices",
    items: [
      "Component-driven UI",
      "React Server Components",
      "REST APIs",
      "i18n with next-intl",
      "SEO",
      "CI/CD",
    ],
  },
];

/**
 * Facts that sit beside the jobs, from the resume's Achievements and Leadership
 * block and from the project's own public numbers. The about page and the
 * answers in `faq.ts` read these so a number is written down once.
 */
export const leadership = [
  "Mentored junior developers on React patterns, wiring up backends and running servers",
];

/**
 * TMPlayer's public numbers, as of 7 Dec 2026. Stars, forks and releases come
 * from the GitHub repo, downloads from the counter on tmplayer.org. They are
 * strings so a sentence can print them as written, and they are the only copy:
 * the home page, the hiring section, the FAQ and llms.txt all read from here.
 * Update them together when the numbers are re-checked.
 */
export const tmplayerProof = {
  stars: "275",
  downloads: "31.4K",
  forks: "42",
  languages: "22",
  releases: "18",
  /** How many of those releases are stable, not pre-releases. */
  stableReleases: "15",
  /** The 18 releases landed in about this many weeks. */
  releaseWeeks: "12",
  checked: "2026-12-07",
};

/** The year the freelance work started. The resume, FAQ, hire page and llms.txt read this. */
export const freelanceSince = "2022";

/** Years in the React and Next.js ecosystem, as the resume and about page state it. */
export const yearsInReact = "3+";
