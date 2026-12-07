#!/usr/bin/env node
/**
 * Pulls TMPlayer's public numbers from the same two places tmplayer.org reads
 * them (the download mirror's /total and the GitHub repo) and writes them into
 * the three files that print them: app/data/experience.ts (the one copy the
 * site reads), app/data/about.json and scripts/resume.html.
 *
 * Run it, then `pnpm resume` if the numbers moved. It rewrites text in place and
 * stops with an error if a pattern is missing, so a reworded sentence never
 * ends up half updated.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const TOTAL_URL = "https://tmplayer-download-mirror.dracu.workers.dev/total";
const REPO_URL = "https://api.github.com/repos/dracu-lah/TMPlayer";

const getJson = async (url) => {
  const res = await fetch(url, { headers: { "user-agent": "dracufolio-sync" } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.json();
};

const [{ downloads }, repo] = await Promise.all([
  getJson(TOTAL_URL),
  getJson(REPO_URL),
]);

if (![downloads, repo.stargazers_count, repo.forks_count].every(Number.isFinite)) {
  throw new Error("A counter came back without a number, nothing was written.");
}

const stars = String(repo.stargazers_count);
const forks = String(repo.forks_count);
// "31.4K" on the site, "31k+" on the one page resume where a floor reads honest.
const downloadsShort = `${(Math.floor(downloads / 100) / 10).toFixed(1)}K`;
const downloadsFloor = `${Math.floor(downloads / 1000)}k+`;
const starsFloor = `${Math.floor(repo.stargazers_count / 10) * 10}+`;
const today = new Date().toISOString().slice(0, 10);

const swap = (file, edits) => {
  const path = resolve(file);
  let text = readFileSync(path, "utf8");
  for (const [pattern, replacement] of edits) {
    if (!pattern.test(text)) throw new Error(`${file}: no match for ${pattern}`);
    text = text.replace(pattern, replacement);
  }
  writeFileSync(path, text);
};

swap("app/data/experience.ts", [
  [/(stars: )"\d+"/, `$1"${stars}"`],
  [/(downloads: )"[\d.]+K"/, `$1"${downloadsShort}"`],
  [/(forks: )"\d+"/, `$1"${forks}"`],
  [/(checked: )"[\d-]+"/, `$1"${today}"`],
  [/(public numbers, as of )[\w ]+(\. Stars)/, `$1${formatDay(today)}$2`],
]);

swap("app/data/about.json", [
  [
    /\d+ GitHub stars and [\d.]+K downloads/,
    `${stars} GitHub stars and ${downloadsShort} downloads`,
  ],
]);

swap("scripts/resume.html", [
  [/<b>\d+\+ GitHub stars<\/b> and <b>\d+k\+ downloads<\/b>/, `<b>${starsFloor} GitHub stars</b> and <b>${downloadsFloor} downloads</b>`],
  [/<b>\d+\+ stars, \d+k\+ downloads<\/b>/, `<b>${starsFloor} stars, ${downloadsFloor} downloads</b>`],
]);

console.log(
  `TMPlayer: ${downloads} downloads (${downloadsShort}), ${stars} stars, ${forks} forks, checked ${today}`,
);

function formatDay(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
  return `${d} ${month} ${y}`;
}
