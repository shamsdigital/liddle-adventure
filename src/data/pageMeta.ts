import { siteUrl } from "./site";

/** ISO date (YYYY-MM-DD) per canonical URL; shared by sitemap, schema dateModified, and “Last updated” UI. */
export const pageLastModified: Record<string, string> = {
  [`${siteUrl}/`]: "2026-10-09",
  [`${siteUrl}/our-team`]: "2026-10-09",
  [`${siteUrl}/curriculum`]: "2026-10-09",
  [`${siteUrl}/programs`]: "2026-10-09",
  [`${siteUrl}/enroll`]: "2026-10-09",
};

export function lastModifiedForPath(path: string): string {
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  return pageLastModified[url] ?? "2026-10-09";
}
