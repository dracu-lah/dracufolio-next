/**
 * Real last-modified dates, edited by hand when a page's content changes.
 * The sitemap used to stamp every URL with the build time, which told crawlers
 * that all 70 pages changed on every deploy and taught them to ignore the
 * field. One honest date per page is worth more than seventy fresh ones.
 */

export const CONTENT_DATES = {
  home: "2026-12-07",
  hire: "2026-12-07",
  locations: "2026-11-20",
  projects: "2026-12-16",
  about: "2026-12-07",
  openSource: "2026-12-16",
  blog: "2026-12-16",
  services: "2026-12-19",
} as const;

export const asDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
