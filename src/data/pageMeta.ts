import { siteUrl } from "./site";

/** ISO date (YYYY-MM-DD) per canonical URL; shared by the sitemap lastmod and schema dateModified (no visible stamp since 2026-12-11). */
export const pageLastModified: Record<string, string> = {
  [`${siteUrl}/`]: "2026-10-23",
  [`${siteUrl}/our-team`]: "2026-10-23",
  [`${siteUrl}/curriculum`]: "2026-10-23",
  [`${siteUrl}/programs`]: "2026-10-23",
  [`${siteUrl}/programs/infant-care`]: "2026-10-23",
  [`${siteUrl}/programs/preschool-pre-k`]: "2026-10-23",
  [`${siteUrl}/programs/before-after-school`]: "2026-10-23",
  [`${siteUrl}/programs/summer-camp`]: "2026-10-23",
  [`${siteUrl}/enroll`]: "2026-10-23",
  [`${siteUrl}/contact`]: "2026-12-11",
  [`${siteUrl}/privacy`]: "2026-10-14",
};

export function lastModifiedForPath(path: string): string {
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  return pageLastModified[url] ?? "2026-10-14";
}
