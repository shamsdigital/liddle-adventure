#!/usr/bin/env node
/**
 * HTTP checks against wrangler dev (static assets + _redirects + _headers).
 * Usage: node scripts/check-wrangler-routes.mjs [baseUrl]
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const base = (process.argv[2] || "http://127.0.0.1:8787").replace(/\/$/, "");
const root = new URL("..", import.meta.url).pathname;
const results = [];
let fail = false;

function record(name, ok, detail) {
  results.push({ check: name, ok, detail });
  if (!ok) fail = true;
  const mark = ok ? "PASS" : "FAIL";
  console.log(`${mark}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function fetchStatus(path, opts = {}) {
  const res = await fetch(`${base}${path}`, { redirect: "manual", ...opts });
  return res;
}

async function main() {
  const ok200 = [
    "/",
    "/programs",
    "/programs/infant-care",
    "/programs/preschool-pre-k",
    "/programs/before-after-school",
    "/programs/summer-camp",
    "/curriculum",
    "/enroll",
    "/our-team",
    "/contact",
    "/robots.txt",
    "/llms.txt",
    "/sitemap-index.xml",
  ];
  for (const path of ok200) {
    const res = await fetchStatus(path);
    record(`${path} → 200`, res.status === 200, `status ${res.status}`);
  }

  const moved301 = {
    "/sitemap.xml": "/sitemap-index.xml",
    "/book-online": "/enroll",
    "/student-registration": "/enroll",
    "/general-6": "/programs",
    "/services-1": "/curriculum",
  };
  for (const [from, to] of Object.entries(moved301)) {
    const res = await fetchStatus(from);
    const dest = res.headers.get("location") || "";
    const normalizedDest = dest.startsWith("http") ? new URL(dest).pathname : dest;
    record(
      `${from} → 301 → ${to}`,
      res.status === 301 && normalizedDest === to,
      `status ${res.status} location ${dest || "(none)"}`,
    );
  }

  const slash301 = [
    "/our-team/",
    "/programs/",
    "/curriculum/",
    "/enroll/",
    "/contact/",
    "/programs/infant-care/",
    "/programs/preschool-pre-k/",
    "/programs/before-after-school/",
    "/programs/summer-camp/",
  ];
  for (const path of slash301) {
    const res = await fetchStatus(path);
    const dest = res.headers.get("location") || "";
    const normalizedDest = dest.startsWith("http")
      ? new URL(dest).pathname.replace(/\/$/, "") || "/"
      : dest.replace(/\/$/, "") || "/";
    const want = path.replace(/\/$/, "") || "/";
    const ok = res.status === 301 && res.status !== 307 && normalizedDest === want;
    record(`${path} → 301 (not 307)`, ok, `status ${res.status} location ${dest || "(none)"}`);
  }

  for (const path of ["/nope"]) {
    const res = await fetchStatus(path);
    const body = await res.text();
    const custom =
      body.includes("Let’s find our way back") || body.includes("Page not found");
    record(`${path} → 404 custom page`, res.status === 404 && custom, `status ${res.status}`);
  }

  for (const path of ["/_headers", "/.assetsignore"]) {
    const res = await fetchStatus(path);
    record(`${path} → 404`, res.status === 404, `status ${res.status}`);
  }

  const home = await fetchStatus("/");
  const hsts = home.headers.get("strict-transport-security") || "";
  const xfo = home.headers.get("x-frame-options") || "";
  const xcto = home.headers.get("x-content-type-options") || "";
  record(
    "Security headers on /",
    hsts.includes("max-age") && xfo.length > 0 && xcto.toLowerCase() === "nosniff",
    `HSTS=${hsts ? "yes" : "no"} XFO=${xfo || "no"} XCTO=${xcto || "no"}`,
  );

  const html = await home.text();
  const astroMatch = html.match(/\/_astro\/[^"'\s]+\.(css|js)/);
  if (astroMatch) {
    const assetPath = astroMatch[0];
    const asset = await fetchStatus(assetPath);
    const cc = asset.headers.get("cache-control") || "";
    record(
      "/_astro/* immutable",
      cc.includes("immutable"),
      `${assetPath} cache-control=${cc || "(none)"}`,
    );
  } else {
    record("/_astro/* immutable", false, "no /_astro asset found in HTML");
  }

  const outDir = join(root, "docs/lighthouse");
  mkdirSync(outDir, { recursive: true });
  const report = {
    base,
    at: new Date().toISOString(),
    pass: !fail,
    results,
  };
  writeFileSync(join(outDir, "route-checks.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(`\nWrote docs/lighthouse/route-checks.json (${fail ? "FAILED" : "OK"})`);
  if (fail) process.exit(1);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
