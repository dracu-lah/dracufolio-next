#!/usr/bin/env node
/**
 * Pulls TMPlayer's public numbers from the same two places tmplayer.org reads
 * them (the download mirror's /total and the GitHub repo) and writes them into
 * the files that print them: app/data/experience.ts (the one copy the site
 * reads), app/data/about.json and scripts/resume.html.
 *
 * It writes nothing when the printed numbers are the same as the ones on disk,
 * so a weekly run does not make a commit just because the date moved. When it
 * does write, it also bumps the dates of the pages that show the numbers.
 *
 * Exit codes: 0 done or unchanged, 1 a source failed or looks wrong. A counter
 * that went down is treated as wrong (a reset KV key, a deleted release) and
 * needs `--force` after a person has looked at it.
 *
 * In CI it writes `changed` and `resume` to $GITHUB_OUTPUT. `resume` is true
 * only when scripts/resume.html changed, because the PDF is rebuilt for that
 * alone: the site numbers move often, the resume floors ("31k+") rarely.
 */
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const TOTAL_URL = "https://tmplayer-download-mirror.dracu.workers.dev/total";
const REPO_URL = "https://api.github.com/repos/dracu-lah/TMPlayer";
const FORCE = process.argv.includes("--force");

const baseHeaders = { "user-agent": "dracufolio-sync" };
// An anonymous GitHub API call is limited to 60 an hour per IP, which a shared
// CI runner can use up, so the workflow's token is sent to GitHub. It goes to
// api.github.com only, never to the mirror, which is a different host.
const githubHeaders = process.env.GITHUB_TOKEN
  ? { ...baseHeaders, authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : baseHeaders;

const getJson = async (url, headers = baseHeaders) => {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.json();
};

const read = (file) => readFileSync(resolve(file), "utf8");
const write = (file, text) => writeFileSync(resolve(file), text);

const [{ downloads }, repo] = await Promise.all([
  getJson(TOTAL_URL),
  getJson(REPO_URL, githubHeaders),
]);

const numbers = [downloads, repo.stargazers_count, repo.forks_count];
if (!numbers.every((n) => Number.isInteger(n) && n >= 0)) {
  throw new Error("A counter came back without a whole number, nothing written.");
}
// The real total has been above 20,000 since November. A small number means
// the Worker's key was reset or the response changed shape.
if (downloads < 1000) {
  throw new Error(`Downloads is ${downloads}, which looks like a reset. Nothing written.`);
}

const stars = String(repo.stargazers_count);
const forks = String(repo.forks_count);
// "31.4K" on the site, "31k+" and "270+" on the one page resume, where a floor
// reads honest and stays put until the next round number.
const downloadsShort = `${(Math.floor(downloads / 100) / 10).toFixed(1)}K`;
const downloadsFloor = `${Math.floor(downloads / 1000)}k+`;
const starsFloor = `${Math.floor(repo.stargazers_count / 10) * 10}+`;
const today = new Date().toISOString().slice(0, 10);

const experience = read("app/data/experience.ts");
const current = {
  stars: experience.match(/stars: "(\d+)"/)?.[1],
  downloads: experience.match(/downloads: "([\d.]+K)"/)?.[1],
  forks: experience.match(/forks: "(\d+)"/)?.[1],
};
if (!current.stars || !current.downloads || !current.forks) {
  throw new Error("experience.ts: tmplayerProof fields not found.");
}

const toNumber = (short) => Number(short.slice(0, -1)) * 1000;
if (toNumber(downloadsShort) < toNumber(current.downloads) && !FORCE) {
  throw new Error(
    `Downloads went down (${current.downloads} to ${downloadsShort}). Check the mirror, then rerun with --force.`,
  );
}

const same =
  current.stars === stars &&
  current.downloads === downloadsShort &&
  current.forks === forks;

const setOutput = (name, value) => {
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`);
  }
};

if (same) {
  console.log(`TMPlayer: unchanged (${downloadsShort}, ${stars} stars, ${forks} forks).`);
  setOutput("changed", "false");
  setOutput("resume", "false");
  process.exit(0);
}

/** Rewrites one file. Throws if a pattern is gone, so no file is left half edited. */
const swap = (file, edits) => {
  let text = read(file);
  const before = text;
  for (const [pattern, replacement] of edits) {
    if (!pattern.test(text)) throw new Error(`${file}: no match for ${pattern}`);
    text = text.replace(pattern, replacement);
  }
  return { file, text, changed: text !== before };
};

const formatDay = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
  return `${d} ${month} ${y}`;
};

// Build every edit first and write after, so a missing pattern in the last
// file does not leave the first two already changed.
const edits = [
  swap("app/data/experience.ts", [
    [/(stars: )"\d+"/, `$1"${stars}"`],
    [/(downloads: )"[\d.]+K"/, `$1"${downloadsShort}"`],
    [/(forks: )"\d+"/, `$1"${forks}"`],
    [/(checked: )"[\d-]+"/, `$1"${today}"`],
    [/(public numbers, as of )\d{1,2} \w{3} \d{4}/, `$1${formatDay(today)}`],
  ]),
  swap("app/data/about.json", [
    [
      /\d+ GitHub stars and [\d.]+K downloads/,
      `${stars} GitHub stars and ${downloadsShort} downloads`,
    ],
  ]),
  swap("scripts/resume.html", [
    [
      /<b>\d+\+ GitHub stars<\/b> and <b>\d+k\+ downloads<\/b>/,
      `<b>${starsFloor} GitHub stars</b> and <b>${downloadsFloor} downloads</b>`,
    ],
    [
      /<b>\d+\+ stars, \d+k\+ downloads<\/b>/,
      `<b>${starsFloor} stars, ${downloadsFloor} downloads</b>`,
    ],
  ]),
  // The pages that print the numbers get an honest lastModified.
  swap("app/data/updated.ts", [
    [/(  home: )"[\d-]+"/, `$1"${today}"`],
    [/(  hire: )"[\d-]+"/, `$1"${today}"`],
    [/(  about: )"[\d-]+"/, `$1"${today}"`],
  ]),
];

for (const { file, text } of edits) write(file, text);

const resumeChanged = edits.find((e) => e.file === "scripts/resume.html").changed;
setOutput("changed", "true");
setOutput("resume", String(resumeChanged));

console.log(
  `TMPlayer: ${downloads} downloads (${downloadsShort}), ${stars} stars, ${forks} forks, checked ${today}. Resume ${resumeChanged ? "changed, rebuild the PDF" : "unchanged"}.`,
);
