import type { Faq } from "./faq";

/**
 * The words on each /services/{slug} page. `services.ts` holds the one line
 * every card on the site shows; this file holds what only the service page
 * says: what the job covers, how it runs, who it is for and what I have
 * already built that looks like it.
 *
 * Every page has to say something the other five do not, or it is a doorway
 * page, so the sections below are written per service and not filled from a
 * template. Nothing here is a price, a rating or a result I cannot show.
 */

export type ServicePage = {
  /** The <title>, written to fit 60 characters with the site name. */
  metaTitle: string;
  /** Under 155 characters. */
  metaDescription: string;
  /** The page h1, with the phrase people search near the front. */
  heading: string;
  /** Opening paragraph. The first sentence answers "what is this". */
  intro: string;
  imageAlt: string;
  /** What the job covers, as short concrete items. */
  covers: { title: string; body: string }[];
  stack: string[];
  /** How a project runs, in order. */
  steps: { title: string; body: string }[];
  forWho: string[];
  /** Project slugs from projects.json that show this kind of work. */
  projects: string[];
  /** Post slugs from posts.ts that go deeper on a part of it. */
  posts: string[];
  faqs: Faq[];
  keywords: string[];
  whatsapp: string;
};

export const servicePages: Record<string, ServicePage> = {
  "web-apps": {
    metaTitle: "Web App Development in Thrissur, Kerala",
    metaDescription:
      "Custom web apps with logins, payments and admin screens, built with React, Next.js and TypeScript by a freelance developer in Thrissur, Kerala.",
    heading: "Web app development in Thrissur, Kerala",
    intro:
      "A web app is a site people sign in to and use, like a booking system, an ordering tool or a customer portal. I build them from the database to the screen with React, Next.js and TypeScript, so you deal with one developer instead of passing work between a frontend person and a backend person.",
    imageAlt:
      "Flat illustration of a browser window with a sidebar, a grid of cards and a login form with a green button",
    covers: [
      {
        title: "Accounts and permissions",
        body: "Sign up, sign in, password reset and roles, so staff see one thing and customers see another.",
      },
      {
        title: "Payments and orders",
        body: "Checkout, invoices and the unglamorous cases: a failed payment, a refund, a customer who pays twice.",
      },
      {
        title: "The API and the database",
        body: "REST endpoints, a schema that can change later, and validation on the server so the app does not trust the browser.",
      },
      {
        title: "Email and notifications",
        body: "Confirmation mails, reminders and alerts that actually arrive, with the sending set up on your own domain.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python and Django",
      "MongoDB",
      "Tailwind CSS",
      "TanStack Query",
    ],
    steps: [
      {
        title: "A call about the job",
        body: "Twenty minutes on who uses the app and what they must be able to do on day one. I write that down as a short scope you can read.",
      },
      {
        title: "The smallest working version",
        body: "The core flow first, running on a real URL, so you click through it instead of looking at mockups.",
      },
      {
        title: "Weekly demos",
        body: "Each week you get a link to what changed. The repository is shared from the start.",
      },
      {
        title: "Launch and handover",
        body: "Deployment, a short note on how to run it, and the code in your own repository. I stay available after launch for fixes.",
      },
    ],
    forWho: [
      "A shop, clinic or school that runs on paper and WhatsApp and needs one place for bookings or records.",
      "A startup that needs a first version it can show investors and real users.",
      "A team on a spreadsheet that has outgrown it.",
    ],
    projects: ["email-sender", "trello-clone", "result-management-system", "resume-builder"],
    posts: ["job-outreach-from-your-own-gmail", "pdf-resume-back-into-editable-json"],
    faqs: [
      {
        q: "How long does a web app take to build?",
        a: "It depends on the scope, so I give a range after the first call. A focused first version with sign in and one core flow is a matter of weeks, and each addition after that is quoted on its own.",
      },
      {
        q: "Will I own the code?",
        a: "Yes. The code lives in a repository under your account, and I use widely known tools (React, Next.js, TypeScript) so another developer can take it over without a rewrite.",
      },
      {
        q: "Can you add to an app that already exists?",
        a: "Yes. I read the existing code first, tell you what is solid and what is not, and then add the feature without rewriting what already works.",
      },
    ],
    keywords: [
      "web app development Thrissur",
      "custom web application developer Kerala",
      "React Next.js developer for hire",
      "full stack developer in Thrissur",
    ],
    whatsapp:
      "Hi Nevil, I read your web apps page. I would like to talk about an app.",
  },

  "websites-that-rank": {
    metaTitle: "SEO Website Developer in Thrissur, Kerala",
    metaDescription:
      "Websites built to rank on Google and load fast on a phone: server rendered Next.js, structured data, Search Console and a Business Profile, in Thrissur.",
    heading: "Website developer in Thrissur, built to rank on Google",
    intro:
      "A website that cannot be found only works for people you already told about it. I build business sites on Next.js so the text is in the page when it loads, which is what Google reads first, and I set up the parts of SEO that live in code: titles, structured data, sitemaps and speed.",
    imageAlt:
      "Flat illustration of a browser window next to a bar chart with a tall green bar rising on the right",
    covers: [
      {
        title: "Pages Google can read",
        body: "Server rendered pages, one clear heading per page, descriptive links and a sitemap, so crawlers see the same content your visitors do.",
      },
      {
        title: "Titles, descriptions and structured data",
        body: "A title and description written per page, and JSON-LD (labels that tell search engines whether a page is a business, a service or an article).",
      },
      {
        title: "Speed on a phone",
        body: "Images sized for the screen, little JavaScript and fonts that do not shift the layout. Most visitors in Kerala arrive on a phone over mobile data.",
      },
      {
        title: "Local search setup",
        body: "A Google Business Profile, a page for each town you serve with its own text, and your name, address and phone number written the same way everywhere.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JSON-LD",
      "Google Search Console",
      "Bing Webmaster Tools",
      "Lighthouse",
    ],
    steps: [
      {
        title: "Find what people search",
        body: "We list the jobs your customers type into Google and give each one a page, instead of one page that tries to answer everything.",
      },
      {
        title: "Build and measure",
        body: "The site is built with the checks running: one h1 per page, canonical links, a valid sitemap and structured data that matches what is visible.",
      },
      {
        title: "Submit and watch",
        body: "The sitemap goes to Search Console and Bing, and I send changed URLs for indexing after each deploy.",
      },
      {
        title: "Fix from real data",
        body: "After a few weeks the Search Console numbers show which pages get impressions and which titles get skipped. We change those first.",
      },
    ],
    forWho: [
      "A local business in Thrissur or elsewhere in Kerala that wants calls from Google, not only from word of mouth.",
      "A site that used to rank and dropped, where I start with an audit before touching anything.",
      "A new business that wants its first site to be crawlable from day one.",
    ],
    projects: ["donut-website", "email-sender"],
    posts: ["nextjs-on-cloudflare-workers-with-opennext", "nextjs-to-nuxt-file-by-file"],
    faqs: [
      {
        q: "Can you guarantee a first page ranking?",
        a: "No, and anyone who does is guessing. What I control is the technical side: crawlable pages, fast loading, correct metadata and structured data. Ranking also depends on competition and on content, and I tell you where the realistic gaps are.",
      },
      {
        q: "How long before the site shows up on Google?",
        a: "A new page is usually found within days once the sitemap is submitted, but moving up for competitive searches takes months. Local searches with little competition move faster.",
      },
      {
        q: "Do you also write the page text?",
        a: "I write the structure and the first draft with you, using what you tell me about the work. You know your customers, so the final wording is yours to correct.",
      },
    ],
    keywords: [
      "website developer Thrissur",
      "SEO web developer Kerala",
      "web developer in Thrissur",
      "Next.js SEO",
      "local SEO Thrissur",
    ],
    whatsapp:
      "Hi Nevil, I read your websites that rank page. I would like a website for my business.",
  },

  "mobile-apps": {
    metaTitle: "Mobile App Developer in Thrissur, Kerala",
    metaDescription:
      "Android and iOS apps from one codebase with React Native, or native Android and Android TV in Kotlin. Freelance mobile app developer in Thrissur, Kerala.",
    heading: "Mobile app developer in Thrissur, Kerala",
    intro:
      "I build apps for the Play Store and the App Store with React Native, and fully native Android apps, including Android TV, in Kotlin with Jetpack Compose. Which one fits depends on what the app has to do, and I tell you before the work starts.",
    imageAlt:
      "Flat illustration of a phone and a tablet side by side, each with a blank screen and a green button",
    covers: [
      {
        title: "One app for both stores",
        body: "React Native shares one codebase between Android and iOS, which cuts the cost of building and maintaining two apps.",
      },
      {
        title: "Native Android and Android TV",
        body: "Kotlin and Jetpack Compose when the app needs the camera, background work, a media player or a remote-controlled TV screen done properly.",
      },
      {
        title: "Backend and sync",
        body: "Sign in, push notifications and an API behind the app, so the data is the same on every device.",
      },
      {
        title: "Store release",
        body: "Signing, listing, screenshots and the review process for the Play Store, and the App Store account steps for iOS.",
      },
    ],
    stack: [
      "React Native",
      "Kotlin",
      "Jetpack Compose",
      "Android TV",
      "Media3 ExoPlayer",
      "TypeScript",
      "Node.js",
    ],
    steps: [
      {
        title: "Pick the approach",
        body: "A form-and-list business app is a React Native job. A media app or anything close to the hardware is usually native. We decide that on the first call.",
      },
      {
        title: "A build on your phone",
        body: "Within the first weeks you get an installable test build, so you judge the app on a real device.",
      },
      {
        title: "Test on real devices",
        body: "I test on actual phones and a TV, not only an emulator, because remote keys, low memory and slow storage show up there.",
      },
      {
        title: "Release and update",
        body: "I submit to the stores, then keep shipping fixes, since the first release is rarely the last.",
      },
    ],
    forWho: [
      "A business that wants a customer app on both Android and iPhone without paying for two builds.",
      "A product that needs a real Android TV interface, which most freelancers have not built.",
      "A founder with a web app who now needs the mobile version.",
    ],
    projects: ["tmplayer", "tmplayer-music", "taptl", "sukkiri-launcher"],
    posts: [
      "android-tv-remote-keys-compose",
      "media3-decoder-fallback-remedy-ladder",
      "tmplayer-music-telegram-audio-player",
    ],
    faqs: [
      {
        q: "React Native or Kotlin, which should I choose?",
        a: "React Native when the app is mostly screens, forms and lists and you want Android and iOS together. Kotlin when it is Android only and leans on the system: video playback, background services, the TV remote. I have shipped both.",
      },
      {
        q: "Do you build Android TV apps?",
        a: "Yes. TMPlayer, my open source video player for Android TV, is a Kotlin and Compose app with its own remote control handling, and its code is public on GitHub.",
      },
      {
        q: "Can you publish the app for me?",
        a: "Yes. The store accounts stay in your name, and I handle the build, signing and submission with you.",
      },
    ],
    keywords: [
      "mobile app developer Thrissur",
      "React Native developer Kerala",
      "Android app developer Kerala",
      "Android TV app developer",
      "Kotlin developer India",
    ],
    whatsapp:
      "Hi Nevil, I read your mobile apps page. I would like to talk about an app.",
  },

  dashboards: {
    metaTitle: "Admin Dashboard Developer in Thrissur, Kerala",
    metaDescription:
      "Admin panels and dashboards that stay fast with thousands of rows: tables, filters, charts and roles, built in React and Next.js in Thrissur, Kerala.",
    heading: "Admin dashboard and panel development",
    intro:
      "A dashboard is the screen your team has open all day to see and change its data. The hard part is not the charts, it is keeping a table of thousands of rows quick, saving edits without losing someone's place, and showing each person only what they should see.",
    imageAlt:
      "Flat illustration of a dashboard with a table of rows, a line chart and two stat tiles, one filled green",
    covers: [
      {
        title: "Tables that stay quick",
        body: "Server side paging, sorting and filtering, and long lists that scroll smoothly, so the page does not slow down as the data grows.",
      },
      {
        title: "Forms and bulk actions",
        body: "Edit a row without leaving the list, select many and act on all of them, and get a clear message when something fails.",
      },
      {
        title: "Charts and exports",
        body: "The few numbers the team actually checks, drawn as charts, with a CSV export for the rest.",
      },
      {
        title: "Roles and audit",
        body: "Admin, staff and read-only views, and a record of who changed what.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "shadcn/ui",
      "Zustand",
      "Tailwind CSS",
    ],
    steps: [
      {
        title: "Watch the work",
        body: "I ask what your team does with the data on a normal day and build the screens around those actions, not around a feature list.",
      },
      {
        title: "Connect to your data",
        body: "Your existing database or API, or a new one if there is none. Reads and writes are checked on the server.",
      },
      {
        title: "Build the main list first",
        body: "The table everyone lives in comes first, tested with a realistic amount of data, not ten sample rows.",
      },
      {
        title: "Train and adjust",
        body: "A short walkthrough for the team and a round of changes after they have used it for a week.",
      },
    ],
    forWho: [
      "A company running operations from spreadsheets that now need shared, controlled access.",
      "A product team that needs an internal admin tool next to its customer-facing app.",
      "An existing panel that is slow or hard to use and needs a rebuild of its screens.",
    ],
    projects: ["trello-clone", "result-management-system", "image-cropper"],
    posts: ["shadcn-registry-image-cropper"],
    faqs: [
      {
        q: "Can you build the dashboard on top of my existing database?",
        a: "Usually yes. I read the schema, add an API layer that checks permissions, and build the screens on that, so your current system keeps running while the dashboard is added.",
      },
      {
        q: "How do you keep large tables fast?",
        a: "The server does the paging, sorting and filtering, so the browser only holds the rows on screen. Long lists are virtualised, and a slow query gets an index instead of a workaround.",
      },
      {
        q: "Can different staff see different data?",
        a: "Yes. Roles decide which screens and which rows each person gets, and the check happens on the server, not only by hiding buttons.",
      },
    ],
    keywords: [
      "admin dashboard developer",
      "admin panel development Kerala",
      "React dashboard developer",
      "internal tools developer India",
    ],
    whatsapp:
      "Hi Nevil, I read your dashboards page. I would like to talk about an admin panel.",
  },

  "cloudflare-and-deployment": {
    metaTitle: "Cloudflare Workers and Deployment Help in India",
    metaDescription:
      "Deploy Next.js on Cloudflare Workers or Vercel, set up CI/CD, domains and caching. A freelance developer in Kerala who ships on Cloudflare every week.",
    heading: "Cloudflare Workers and deployment for Next.js apps",
    intro:
      "Cloudflare serves your site from a data centre near each visitor, and a small app can run on it for a few hundred rupees a month. I deploy Next.js to Cloudflare Workers with OpenNext, wire the domain and the build pipeline, and leave you a setup you can read.",
    imageAlt:
      "Flat illustration of a cloud with a green upward arrow, connected by thin lines to three small server blocks",
    covers: [
      {
        title: "Next.js on Workers",
        body: "OpenNext, or vinext, on Cloudflare Workers, with the caveats written down (which Next.js features work and which need a change).",
      },
      {
        title: "Domains, DNS and caching",
        body: "Your domain pointed at the app, HTTPS on, redirects from the old URLs and cache rules that do not serve stale pages.",
      },
      {
        title: "Storage and databases",
        body: "Cloudflare D1, R2 and Durable Objects where they fit, and a plain Postgres where they do not.",
      },
      {
        title: "CI/CD",
        body: "GitHub Actions that test, build and deploy on a push, with secrets kept out of the repository.",
      },
    ],
    stack: [
      "Cloudflare Workers",
      "OpenNext",
      "Cloudflare D1",
      "Cloudflare R2",
      "Durable Objects",
      "GitHub Actions",
      "Docker",
      "Vercel",
    ],
    steps: [
      {
        title: "Read what you have",
        body: "I check how the app runs today, what it costs and what breaks on Workers, before moving anything.",
      },
      {
        title: "Deploy a preview",
        body: "A working copy on a temporary URL first, so you compare it with the live site.",
      },
      {
        title: "Cut over",
        body: "DNS moves in a planned window, the old host stays up until the new one is proven, and redirects cover every old URL.",
      },
      {
        title: "Hand over notes",
        body: "A page on how to deploy, roll back and read the logs, so you are not dependent on me for a routine release.",
      },
    ],
    forWho: [
      "A team paying too much for hosting a small Next.js app.",
      "A site on shared hosting that is slow or goes down when traffic spikes.",
      "A developer who built the app and wants a second pair of hands on the deployment.",
    ],
    projects: ["langsync", "taptl"],
    posts: [
      "opennext-vs-vinext-on-cloudflare-workers",
      "nextjs-on-cloudflare-workers-with-opennext",
      "counting-downloads-github-cant-see-cloudflare-workers-mirror",
      "tmplayer-web-app-in-the-browser",
    ],
    faqs: [
      {
        q: "Is Cloudflare cheaper than Vercel?",
        a: "For a small or mid-sized app it often is, because Workers bills by request and has a generous free tier. The honest answer depends on your traffic, so I estimate it from your numbers before suggesting a move.",
      },
      {
        q: "Does every Next.js feature work on Cloudflare Workers?",
        a: "Most do through OpenNext, but a few need changes, for example anything that relies on a long-running Node server. I list what applies to your app before we start.",
      },
      {
        q: "Can you set up the deployment but leave the code to my team?",
        a: "Yes. Many jobs here are only the pipeline, the domain and the hosting, with your developers keeping the application code.",
      },
    ],
    keywords: [
      "Cloudflare Workers developer",
      "deploy Next.js on Cloudflare",
      "OpenNext Cloudflare",
      "Next.js deployment help India",
      "CI/CD setup freelance",
    ],
    whatsapp:
      "Hi Nevil, I read your Cloudflare and deployment page. I need help getting an app live.",
  },

  "performance-fixes": {
    metaTitle: "Website Speed Fixes and Code Rescue in Kerala",
    metaDescription:
      "Slow site or a half finished project? A freelance developer in Thrissur audits the code, fixes Core Web Vitals and takes over where the last developer stopped.",
    heading: "Fix a slow website or rescue a half finished project",
    intro:
      "Two kinds of job land here: a site that is slow and loses visitors, and a project the last developer left half built. In both I start by reading the code and measuring, then fix the biggest problem first and tell you what I found in plain words.",
    imageAlt:
      "Flat illustration of a round speed gauge with a green needle, and a wrench leaning against it",
    covers: [
      {
        title: "Speed audit and fixes",
        body: "Lighthouse and real device tests, then the changes that move the numbers: image sizes, unused JavaScript, render blocking requests and slow server responses.",
      },
      {
        title: "Core Web Vitals",
        body: "Google's loading, responsiveness and layout shift scores, which affect how a page ranks on mobile.",
      },
      {
        title: "Taking over a project",
        body: "I read the repository, list what works, what is broken and what is risky, and agree a plan before writing new code.",
      },
      {
        title: "Memory and size on Android",
        body: "Apps that run out of memory on low end phones, and builds that are far larger than they need to be.",
      },
    ],
    stack: [
      "Lighthouse",
      "Chrome DevTools",
      "Next.js",
      "React",
      "TypeScript",
      "Kotlin",
      "Cloudflare",
    ],
    steps: [
      {
        title: "Measure first",
        body: "I record the current scores and where the time goes, so every change is judged against a number.",
      },
      {
        title: "Fix the largest cost",
        body: "One change at a time, biggest first, and I re-measure after each so you can see which fix paid off.",
      },
      {
        title: "Report in plain words",
        body: "A short written summary: what was slow, what I changed and what is still worth doing.",
      },
      {
        title: "Stabilise a rescue",
        body: "For a half finished project I get the build running, add the missing pieces and leave notes so the next developer is not lost.",
      },
    ],
    forWho: [
      "A business site that loads slowly on phones and has dropped in Google results.",
      "A founder whose freelancer disappeared or whose agency left a codebase nobody understands.",
      "An Android app that crashes or stutters on cheaper devices.",
    ],
    projects: ["sukkiri-launcher", "tmplayer"],
    posts: [
      "sukkiri-launcher-low-ram-android-launcher",
      "tmplayer-1-26-low-storage-mode",
      "media3-decoder-fallback-remedy-ladder",
    ],
    faqs: [
      {
        q: "Why is my website slow on mobile?",
        a: "The usual causes are oversized images, too much JavaScript for what the page does, and a slow server response. I find which of these applies to you by testing on a phone and in Lighthouse, then fix them in order of impact.",
      },
      {
        q: "Can you take over a project another developer started?",
        a: "Yes. I begin with a read-through of the code and a written list of what I find, so you know the state of it before you commit to more work.",
      },
      {
        q: "Will speed fixes help my Google ranking?",
        a: "They can. Page speed is one ranking signal and it affects whether visitors stay, but it does not replace good content and a crawlable site. I tell you how much of the problem is speed.",
      },
    ],
    keywords: [
      "website speed optimisation freelancer",
      "Core Web Vitals fix",
      "fix slow Next.js site",
      "take over unfinished project developer",
    ],
    whatsapp:
      "Hi Nevil, I read your performance fixes page. My site or project needs fixing.",
  },
};
