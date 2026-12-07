#!/usr/bin/env node
/**
 * Content-level SEO checks against a running server. These are the things a
 * build cannot catch: a page that renders but forgot the WhatsApp link, two
 * location pages that ended up with the same opening paragraph, a crawl file
 * that lost the phone number.
 *
 * Usage: node scripts/check-seo.mjs [baseUrl]
 */
const BASE = process.argv[2] ?? "http://localhost:3111";

const fails = [];
const notes = [];
const fail = (msg) => fails.push(msg);

const get = async (path) => {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  return { status: res.status, headers: res.headers, body: await res.text() };
};

const sitemap = await get("/sitemap.xml");
const paths = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
notes.push(`sitemap lists ${paths.length} URLs`);

// Every indexable page must offer the primary action.
const pages = new Map();
for (const path of paths) {
  const page = await get(path);
  pages.set(path, page);
  if (page.status !== 200) fail(`${path}: HTTP ${page.status}`);
  if (!page.body.includes("wa.me/919207932070"))
    fail(`${path}: no WhatsApp link`);
  if (!/<link rel="canonical"/.test(page.body))
    fail(`${path}: no canonical link`);
  if (!/property="og:image"/.test(page.body)) fail(`${path}: no og:image`);
  const h1 = [...page.body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  if (h1.length !== 1) fail(`${path}: ${h1.length} h1 elements, expected 1`);
  // Where Google cuts a result off. Kept in step with TITLE_MAX and
  // DESCRIPTION_MAX in app/lib/seo.ts. A post title longer than 60 on its own
  // is allowed up to 70, since the suffix already came off.
  const title = page.body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const description =
    page.body.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const plain = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'");
  if (plain(title).length > 70)
    fail(`${path}: title is ${plain(title).length} characters`);
  if (plain(description).length > 160)
    fail(`${path}: description is ${plain(description).length} characters`);
}

// Sitemap hygiene.
const lastmods = [...sitemap.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(
  (m) => m[1],
);
if (lastmods.length !== paths.length)
  fail(`sitemap: ${lastmods.length} lastmod for ${paths.length} URLs`);
const images = [...sitemap.body.matchAll(/<image:loc>/g)].length;
// A floor, not a target: it catches the image entries vanishing altogether.
// It was 20 until the company projects came off and the real count went to 19.
if (images < 15) fail(`sitemap: only ${images} image entries`);
notes.push(`sitemap has ${images} image entries`);
const priorities = new Set(
  [...sitemap.body.matchAll(/<priority>([^<]+)<\/priority>/g)].map((m) => m[1]),
);
if (priorities.size < 4)
  fail(`sitemap: priorities are not differentiated (${[...priorities]})`);
notes.push(`sitemap priorities: ${[...priorities].sort().join(", ")}`);

// The location pages must not read as one page with the name swapped.
const locationPaths = paths.filter(
  (p) => p.startsWith("/hire/") && p !== "/hire",
);
notes.push(`${locationPaths.length} location pages`);
const firstParagraphs = new Map();
for (const path of locationPaths) {
  const body = pages.get(path).body;
  // The blockquote-style unique paragraph carries the border-l-2 class.
  const match = body.match(/border-l-2[^>]*>([\s\S]*?)<\/p>/);
  const text = (match?.[1] ?? "").replace(/<[^>]+>/g, "").trim();
  if (!text) {
    fail(`${path}: no unique location paragraph`);
    continue;
  }
  if (firstParagraphs.has(text))
    fail(`${path}: same paragraph as ${firstParagraphs.get(text)}`);
  firstParagraphs.set(text, path);
  if (!/lang="ml"/.test(body)) fail(`${path}: no Malayalam subline`);
}
notes.push(`${firstParagraphs.size} distinct location paragraphs`);

// Malayalam on the pages that promised it.
for (const path of ["/", "/hire"]) {
  if (!/lang="ml"/.test(pages.get(path).body))
    fail(`${path}: no lang="ml" element`);
}

// Crawl files.
const robots = await get("/robots.txt");
for (const agent of [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
]) {
  if (!robots.body.includes(agent)) fail(`robots.txt: ${agent} not named`);
}
if (!robots.body.includes("Bytespider")) fail("robots.txt: Bytespider not blocked");
if (!robots.body.includes("Sitemap:")) fail("robots.txt: no Sitemap line");

const llms = await get("/llms.txt");
for (const needle of [
  "+91 92079 32070",
  "wa.me/919207932070",
  "nevilkrishna@gmail.com",
  "nevil-krishna-k.jpg",
  "Poonkunnam",
  "Kasaragod",
  "TMPlayer",
  "Malayalam",
]) {
  if (!llms.body.includes(needle)) fail(`llms.txt: missing "${needle}"`);
}
const llmsFull = await get("/llms-full.txt");
if (llmsFull.body.length < llms.body.length)
  fail("llms-full.txt is shorter than llms.txt");
notes.push(
  `llms.txt ${llms.body.length} bytes, llms-full.txt ${llmsFull.body.length} bytes`,
);

// A registry entry without its MDX folder ships a 404 into the sitemap, the
// feed and llms.txt; a folder without an entry renders a post with no header.
{
  const { readFileSync, readdirSync, existsSync } = await import("node:fs");
  const registry = readFileSync(new URL("../app/data/posts.ts", import.meta.url), "utf8");
  const slugs = [...registry.matchAll(/^\s+slug: "([^"]+)"/gm)].map((m) => m[1]);
  const postsDir = new URL("../app/blog/(posts)/", import.meta.url);
  const folders = readdirSync(postsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  for (const slug of slugs) {
    if (!existsSync(new URL(`${slug}/page.mdx`, postsDir)))
      fail(`posts.ts: "${slug}" has no app/blog/(posts)/${slug}/page.mdx`);
    if (!existsSync(new URL(`${slug}/opengraph-image.tsx`, postsDir)))
      fail(`posts.ts: "${slug}" has no opengraph-image.tsx`);
  }
  for (const folder of folders)
    if (!slugs.includes(folder)) fail(`app/blog/(posts)/${folder}: not in posts.ts`);
  notes.push(`${slugs.length} posts, each with its folder`);
}

const feed = await get("/feed.xml");
if (!feed.body.startsWith("<?xml")) fail("feed.xml: not XML");
const items = [...feed.body.matchAll(/<item>/g)].length;
if (items < 2) fail(`feed.xml: ${items} items`);
notes.push(`feed.xml has ${items} items`);

// Short links must be permanent and point somewhere sane.
const shortLinks = {
  "/whatsapp": "https://wa.me/919207932070",
  "/resume": "/appwrite/resume/Nevil-Krishna-Full-Stack-Developer-3-Years-Resume.pdf",
  "/hire-me": "/hire",
  "/x": "https://x.com/nevilkrishnak",
  "/rss": "/feed.xml",
  "/reviews": "https://www.google.com/maps?cid=14537750488451498062",
};
for (const [path, target] of Object.entries(shortLinks)) {
  const res = await get(path);
  if (res.status !== 308) fail(`${path}: status ${res.status}, expected 308`);
  const location = res.headers.get("location");
  if (location !== target) fail(`${path}: goes to ${location}, expected ${target}`);
  if (location && /[ "<>]/.test(location))
    fail(`${path}: Location header has an unescaped character`);
}

// The swaydots README tells people to pipe this into bash. swaydots dropped
// tlp because it fights auto-cpufreq over the governor, and the served copy
// once kept installing it for months after the repo moved on.
const sway = await get("/sway.sh");
if (sway.status !== 200) fail(`/sway.sh: HTTP ${sway.status}`);
const tlpLines = sway.body
  .split("\n")
  .filter((l) => !l.trim().startsWith("#") && /\btlp\b/.test(l) && !/mask tlp/.test(l));
if (tlpLines.length) fail(`/sway.sh still installs tlp: ${tlpLines[0].trim()}`);

// The 404 must be a real 404 and must not be indexable.
const missing = await get("/this-page-does-not-exist");
if (missing.status !== 404) fail(`404 page returns ${missing.status}`);
if (!/noindex/.test(missing.body)) fail("404 page is not noindex");

console.log(notes.map((n) => "  " + n).join("\n"));
if (fails.length) {
  console.error(`\n${fails.length} problem(s):\n`);
  fails.forEach((f) => console.error("  " + f));
  process.exit(1);
}
console.log("\nAll content checks pass.");
