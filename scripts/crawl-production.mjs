#!/usr/bin/env node
/**
 * Crawl a live site: internal links, H1 count, canonical vs final URL after redirects.
 * Usage: node scripts/crawl-production.mjs [baseUrl]
 */
const base = (process.argv[2] || "https://www.liddleadventures.com").replace(/\/$/, "");
const origin = new URL(base).origin;

const seedPaths = [
  "/",
  "/programs",
  "/curriculum",
  "/enroll",
  "/our-team",
  "/privacy",
];

const issues = {
  brokenLinks: [],
  h1: [],
  canonical: [],
  fetchErrors: [],
};

const visited = new Set();

function normalizePath(path) {
  if (!path || path === "") return "/";
  const p = path.replace(/\/$/, "") || "/";
  return p;
}

function isInternal(href) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:"))
    return false;
  if (href.startsWith("/")) return true;
  try {
    const u = new URL(href);
    return u.origin === origin;
  } catch {
    return false;
  }
}

function toPath(href) {
  if (href.startsWith("/")) return normalizePath(href.split("#")[0].split("?")[0]);
  const u = new URL(href);
  if (u.origin !== origin) return null;
  return normalizePath(u.pathname);
}

async function fetchFinal(url, redirect = "follow") {
  const res = await fetch(url, { redirect, headers: { "User-Agent": "liddle-crawl-production/1.0" } });
  const finalUrl = res.url;
  const text = res.headers.get("content-type")?.includes("text/html")
    ? await res.text()
    : "";
  return { res, finalUrl, text };
}

async function discoverFromSitemap() {
  const paths = new Set(seedPaths);
  try {
    const { res, text } = await fetchFinal(`${base}/sitemap-index.xml`, "manual");
    if (res.status !== 200) return paths;
    const locs = [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    for (const loc of locs) {
      try {
        const u = new URL(loc);
        if (u.origin === origin) paths.add(normalizePath(u.pathname));
      } catch {
        /* ignore */
      }
    }
  } catch (e) {
    issues.fetchErrors.push(`sitemap-index.xml: ${e.message}`);
  }
  return paths;
}

async function resolveInternal(path) {
  const url = path === "/" ? `${base}/` : `${base}${path}`;
  try {
    const { res } = await fetchFinal(url);
    return { ok: res.status >= 200 && res.status < 400, status: res.status, finalUrl: res.url };
  } catch (e) {
    return { ok: false, status: 0, error: e.message };
  }
}

async function crawlPage(path) {
  const key = normalizePath(path);
  if (visited.has(key)) return;
  visited.add(key);

  const requestUrl = key === "/" ? `${base}/` : `${base}${key}`;
  let result;
  try {
    result = await fetchFinal(requestUrl);
  } catch (e) {
    issues.fetchErrors.push(`${key}: ${e.message}`);
    return;
  }

  const { res, finalUrl, text } = result;
  if (res.status !== 200 || !text) {
    issues.fetchErrors.push(`${key}: HTTP ${res.status} (final ${finalUrl})`);
    return;
  }

  const h1s = text.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) {
    issues.h1.push({ path: key, finalUrl, count: h1s.length });
  }

  const canonMatch = text.match(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
  ) || text.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  if (canonMatch) {
    const canonical = canonMatch[1].trim();
    const finalNorm = finalUrl.replace(/\/$/, "") || finalUrl;
    const canonNorm = canonical.replace(/\/$/, "") || canonical;
    if (canonNorm !== finalNorm) {
      issues.canonical.push({ path: key, finalUrl, canonical });
    }
  } else {
    issues.canonical.push({ path: key, finalUrl, canonical: "(missing)" });
  }

  const hrefRe = /href=["']([^"'#]+)(?:#[^"']*)?["']/gi;
  for (const m of text.matchAll(hrefRe)) {
    const href = m[1].trim();
    if (!isInternal(href)) continue;
    const p = toPath(href.startsWith("/") ? href : href);
    if (!p) continue;
    if (
      p.startsWith("/_astro") ||
      /\.(xml|ico|svg|png|webmanifest|woff2|jpg|jpeg|webp|avif|pdf)$/i.test(p)
    ) {
      continue;
    }
    const check = await resolveInternal(p);
    if (!check.ok) {
      issues.brokenLinks.push({
        from: key,
        href: p,
        status: check.status,
        detail: check.error || check.finalUrl,
      });
    }
  }
}

async function main() {
  const paths = await discoverFromSitemap();
  for (const p of paths) {
    await crawlPage(p);
  }

  const summary = {
    base,
    at: new Date().toISOString(),
    pagesVisited: visited.size,
    brokenLinks: issues.brokenLinks.length,
    h1Issues: issues.h1.length,
    canonicalIssues: issues.canonical.length,
    fetchErrors: issues.fetchErrors.length,
    issues,
  };

  console.log(JSON.stringify(summary, null, 2));
  const fail =
    issues.brokenLinks.length > 0 ||
    issues.h1.length > 0 ||
    issues.canonical.length > 0 ||
    issues.fetchErrors.length > 0;
  process.exit(fail ? 1 : 0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
