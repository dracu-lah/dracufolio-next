/**
 * The blog registry. One entry per post, and it is the single source for the
 * index page, the sitemap, the RSS feed, the OG cards and the "more posts"
 * links. The MDX file holds the words; this file holds the facts about it.
 *
 * `date` is the real publish date and it goes on the page as a visible byline,
 * because a dated, signed answer is what a search engine and an AI assistant
 * will quote over an undated one.
 */

export type Post = {
  slug: string;
  title: string;
  /**
   * A shorter <title> for search results, when the headline runs past the 60
   * characters Google shows. The page still uses `title` as its h1.
   */
  seoTitle?: string;
  /** Used for the meta description, the index card and the RSS summary. */
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  readingMinutes: number;
  /** Site-relative image for the OG card and the feed, when there is one. */
  image?: string;
  /**
   * The project this post is about, by slug. The project page uses it to link
   * to the write-up, so the two pages point at each other instead of being two
   * dead ends about the same thing.
   */
  project?: string;
};

export const posts: Post[] = [
  {
    slug: "sukkiri-launcher-low-ram-android-launcher",
    title: "Sukkiri Launcher: an Android launcher under 100 KB, and how its RAM compares",
    seoTitle: "Sukkiri Launcher: a low RAM Android launcher under 100 KB",
    description:
      "An Android launcher under 100 KB (71,000 bytes) with no ads, analytics or internet permission, and its settled RAM next to KISS, Olauncher and Kvaesitso.",
    date: "2026-12-16",
    updated: "2026-12-19",
    tags: ["Android", "Java", "Open Source", "Performance"],
    readingMinutes: 4,
    image: "/appwrite/projects/sukkiri-launcher-og.png",
    project: "sukkiri-launcher",
  },
  {
    slug: "android-tv-remote-keys-compose",
    title: "Android TV remote keys in Compose: long press, stray releases and key ownership",
    seoTitle: "Android TV D-pad keys in Compose: long press and focus",
    description:
      "How a Compose app handles an Android TV remote: a long press from key events, a release that lands in the wrong window, and a test for who owns each key.",
    date: "2026-12-16",
    tags: ["Kotlin", "Jetpack Compose", "Android TV", "D-pad", "Testing"],
    readingMinutes: 6,
    image: "/appwrite/projects/tmplayer-tour-player-tv.webp",
    project: "tmplayer",
  },
  {
    slug: "media3-decoder-fallback-remedy-ladder",
    title: "A Media3 decoder fallback that never loops: a remedy ladder for cheap Android TV sticks",
    seoTitle: "Media3 decoder fallback on Android TV: a remedy ladder",
    description:
      "ExoPlayer falls back to FFmpeg, but not when a decoder claims a format and fails. A Kotlin ladder with three hops, a probation time and a memory of what worked.",
    date: "2026-12-16",
    tags: ["Kotlin", "Media3", "ExoPlayer", "Android TV", "FFmpeg"],
    readingMinutes: 6,
    project: "tmplayer",
  },
  {
    slug: "animated-login-page-from-a-video-saiprasad-sent",
    title:
      "I rebuilt an animated login page from a video a friend sent me, frame by frame",
    seoTitle: "Animated login page in plain JS and SVG, frame by frame",
    description:
      "A stranger on LinkedIn helped me get interview ready. A year later I built the animated login page he sent me, with SVG, springs and frame-by-frame measuring.",
    date: "2026-12-02",
    tags: ["JavaScript", "SVG", "Animation", "CSS", "Career"],
    readingMinutes: 8,
    image: "/appwrite/projects/animated-login-page-confetti.png",
    project: "animated-login-page",
  },
  {
    slug: "counting-downloads-github-cant-see-cloudflare-workers-mirror",
    title:
      "Counting downloads GitHub can't see: a Cloudflare Workers mirror, a Durable Object and what broke twice",
    seoTitle: "Counting downloads with a Cloudflare Workers mirror",
    description:
      "A Cloudflare Workers download mirror for TMPlayer: how it counts cached downloads GitHub cannot see, and the two incidents that broke it.",
    date: "2026-11-20",
    tags: ["Cloudflare Workers", "Durable Objects", "R2", "TypeScript", "GitHub"],
    readingMinutes: 10,
    project: "tmplayer",
  },
  {
    slug: "opennext-vs-vinext-on-cloudflare-workers",
    title: "OpenNext or vinext for a Next.js site on Cloudflare Workers",
    seoTitle: "OpenNext vs vinext on Cloudflare Workers (tested)",
    description:
      "I ran this Next.js 16 site on Cloudflare Workers with OpenNext and with vinext: build times, bundle sizes, what broke, and which one I would use.",
    date: "2026-11-20",
    tags: ["Next.js", "Cloudflare Workers", "OpenNext", "vinext", "Vite"],
    readingMinutes: 8,
  },
  {
    slug: "nextjs-to-nuxt-file-by-file",
    title: "From Next.js to Nuxt 4, file by file",
    seoTitle: "Next.js to Nuxt 4: what maps one to one and what does not",
    description:
      "A Next.js developer built a Nuxt 4 lab: routing, data fetching, auth, i18n with RTL, charts, Cloudflare Workers. What maps one to one and what does not.",
    date: "2026-11-20",
    tags: ["Nuxt", "Next.js", "Vue", "i18n", "Cloudflare Workers"],
    readingMinutes: 11,
  },
  {
    slug: "kerala-calendar-for-waybar",
    title: "A Kerala calendar for Waybar, with gazette holidays and Malayalam dates",
    seoTitle: "Kerala holiday calendar for Waybar and Sway on Linux",
    description:
      "A Waybar popup for Sway, X11 and GNOME with Kerala's gazette holidays, 2nd and 4th Saturdays and the Malayalam date for every day, worked out in Python.",
    date: "2026-11-07",
    tags: ["Linux", "Sway", "Waybar", "Python", "GTK", "Malayalam"],
    readingMinutes: 8,
    image: "/appwrite/blog/kerala-calendar-november-2026.webp",
  },
  {
    slug: "tmplayer-music-telegram-audio-player",
    title: "Building TMPlayer Music, a player for the audio in your Telegram chats",
    seoTitle: "TMPlayer Music: play Telegram audio files on Android",
    description:
      "How TMPlayer Music streams the audio files in your own Telegram chats, folds the same track in five files into one row, and stays cheap on a low-end phone.",
    date: "2026-10-30",
    tags: ["Kotlin", "Android", "TDLib", "Media3", "Jetpack Compose"],
    readingMinutes: 8,
    image: "/appwrite/projects/tmplayer-music-site-home.webp",
    project: "tmplayer-music",
  },
  {
    slug: "tmplayer-web-app-in-the-browser",
    title: "TMPlayer in the browser, built for the iPhone first",
    seoTitle: "Play Telegram videos in the browser on iPhone: TMPlayer",
    description:
      "How web.tmplayer.org plays the videos in your Telegram chats in Safari's own player: a Service Worker, MKV repacked in the page, and one layout per device.",
    date: "2026-10-28",
    tags: ["SolidJS", "iOS Safari", "PWA", "Service Worker", "MediaSource", "Telegram"],
    readingMinutes: 7,
    project: "tmplayer",
  },
  {
    slug: "tmplayer-1-28-new-home-test-versions",
    title: "TMPlayer 1.28: a new Home, editable history and test versions first",
    seoTitle: "TMPlayer 1.28: new Home, editable history, test versions",
    description:
      "TMPlayer 1.28 rebuilds Home on every device, lets you edit watch history, and ships each release as a test version first, with version codes that make room.",
    date: "2026-10-28",
    tags: ["Kotlin", "Android TV", "TDLib", "Compose", "Release engineering"],
    readingMinutes: 8,
    image: "/appwrite/projects/tmplayer-128-tv-home.webp",
    project: "tmplayer",
  },
  {
    slug: "tmplayer-1-27-cast-proxies-tv-bar",
    title: "TMPlayer 1.27.0: casting, proxies and a top bar on the TV",
    description:
      "TMPlayer 1.27.0 casts MKV to a Chromecast as HLS cut at its cues, connects through proxies where Telegram is blocked, and moves the TV to a top bar.",
    date: "2026-10-19",
    tags: ["Kotlin", "Android TV", "Chromecast", "TDLib", "HLS"],
    readingMinutes: 13,
    image: "/appwrite/projects/tmplayer-127-tv-home.webp",
    project: "tmplayer",
  },
  {
    slug: "tmplayer-1-26-low-storage-mode",
    title: "TMPlayer 1.26.0: streaming a video bigger than the free space",
    description:
      "TMPlayer 1.26.0 streams a video bigger than the free space through a rolling download window, adds Android TV home rows and posters, and a Mac build from CI.",
    date: "2026-10-15",
    updated: "2026-10-19",
    tags: ["Kotlin", "Android TV", "TDLib", "Compose Desktop", "macOS"],
    readingMinutes: 12,
    image: "/appwrite/projects/tmplayer-tv-home.webp",
    project: "tmplayer",
  },
  {
    slug: "sway-setup-i-work-in",
    title: "The Sway setup I work in every day",
    description:
      "A tiling Wayland desktop without GNOME doing it for you: power without TLP, battery limits at 50 and 80 percent, idle timeouts, clipboard history and recording.",
    date: "2026-10-13",
    tags: ["Linux", "Sway", "Wayland", "Fedora", "Shell"],
    readingMinutes: 7,
    image: "/appwrite/blog/swaydots-desktop.png",
  },
  {
    slug: "nextjs-on-cloudflare-workers-with-opennext",
    title: "Next.js on Cloudflare Workers with OpenNext",
    seoTitle: "Move Next.js from Vercel to Cloudflare Workers (OpenNext)",
    description:
      "Moving a Next.js app from Vercel to Cloudflare Workers with OpenNext: the R2, D1 and Durable Object caches, Wrangler bindings, images and static headers.",
    date: "2026-10-13",
    tags: ["Next.js", "Cloudflare Workers", "OpenNext", "R2", "D1"],
    readingMinutes: 7,
  },
  {
    slug: "translating-game-menus-on-android-without-root",
    title: "Translating game menus on Android without root",
    description:
      "How TapTL draws live English over a Chinese game menu: a brightness diff decides when to read, ML Kit translates on the phone, and every tap passes through.",
    date: "2026-10-13",
    tags: ["Kotlin", "Android", "ML Kit", "MediaProjection", "OCR"],
    readingMinutes: 8,
    image: "/appwrite/projects/taptl-after.webp",
    project: "taptl",
  },
  {
    slug: "tmplayer-on-windows-and-linux",
    title: "Taking a Telegram video player from Android TV to Windows and Linux",
    seoTitle: "TMPlayer on Windows and Linux, from Android TV",
    description:
      "Eleven TMPlayer releases in three weeks: one streaming core for Media3 and libmpv, a Windows file lock, a crash only TVs had, and a download cut in half.",
    date: "2026-10-13",
    updated: "2026-10-19",
    tags: ["Kotlin", "Compose Desktop", "libmpv", "TDLib", "Android TV"],
    readingMinutes: 7,
    image: "/appwrite/projects/tmplayer-desktop.webp",
    project: "tmplayer",
  },
  {
    slug: "telegram-video-before-it-finishes-downloading",
    title: "Play a Telegram video before it finishes downloading",
    description:
      "How TMPlayer plays a Telegram video on Android TV while it downloads: a custom Media3 DataSource over TDLib, partial downloads, and seeking ahead of them.",
    date: "2026-09-18",
    updated: "2026-10-19",
    tags: ["Kotlin", "Android", "Media3", "TDLib", "Jetpack Compose"],
    readingMinutes: 8,
    image: "/appwrite/projects/tmplayer.webp",
    project: "tmplayer",
  },
  {
    slug: "shadcn-registry-image-cropper",
    title: "Publishing a React component through the shadcn registry",
    description:
      "Why an image cropper ships as a shadcn registry entry instead of an npm package, what its three props do, and why the states took longer than the crop.",
    date: "2026-09-18",
    tags: ["React", "shadcn/ui", "Registry", "TypeScript"],
    readingMinutes: 5,
    image: "/appwrite/projects/image-cropper.png",
    project: "image-cropper",
  },
  {
    slug: "pdf-resume-back-into-editable-json",
    title: "Turning a PDF resume back into editable JSON",
    description:
      "A free resume builder that keeps one JSON object as the source of truth, reads an existing PDF back into it, and stores nothing on a server.",
    date: "2026-09-18",
    tags: ["React", "Vite", "PDF", "js.org"],
    readingMinutes: 6,
    image: "/appwrite/projects/resume-builder.png",
    project: "resume-builder",
  },
  {
    slug: "job-outreach-from-your-own-gmail",
    title: "Sending bulk email from your own Gmail, one email at a time",
    seoTitle: "Bulk email from your own Gmail, one email at a time",
    description:
      "Bulk email without a marketing tool: one send per person instead of BCC, a Gmail app password that stays in the browser, and what matters at 200 emails.",
    date: "2026-09-18",
    tags: ["Next.js", "Gmail", "SMTP", "Open Source"],
    readingMinutes: 5,
    image: "/appwrite/projects/email-sender.png",
    project: "email-sender",
  },
  {
    slug: "translation-sync-without-breaking-icu",
    title: "Keeping locale files in step without breaking ICU messages",
    description:
      "LangSync parses ICU messages into a tree before translating, batches fragments to cut API overhead by up to 98 percent, and only translates what changed.",
    date: "2026-09-18",
    tags: ["Python", "i18n", "CLI", "next-intl"],
    readingMinutes: 6,
    /*
     * A CLI has no screen to photograph, so the card is a run of the tool
     * itself, rendered in the site's own colours and mono face. A borrowed
     * screenshot of another product told the reader the post was about
     * something else.
     */
    image: "/appwrite/blog/langsync-run.webp",
    project: "langsync",
  },
];

export const publishedPosts = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const postBySlug = (slug: string) =>
  posts.find((post) => post.slug === slug);

/** The other posts, newest first, for the "more posts" row. */
export const otherPosts = (slug: string) =>
  publishedPosts.filter((post) => post.slug !== slug);
