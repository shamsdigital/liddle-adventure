#!/usr/bin/env node
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dist = join(new URL("..", import.meta.url).pathname, "dist");
const pages = [];

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) pages.push(p);
  }
}
walk(dist);

let fail = false;
const hrefRe = /href="(\/[^"#?]*)"/g;

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) {
    console.error(`${file}: expected 1 h1, found ${h1s}`);
    fail = true;
  }
  for (const m of html.matchAll(hrefRe)) {
    const href = m[1].replace(/\/$/, "") || "/";
    if (
      href.startsWith("/_astro") ||
      href.endsWith(".xml") ||
      href.endsWith(".ico") ||
      href.endsWith(".svg") ||
      href.endsWith(".png") ||
      href.endsWith(".webmanifest") ||
      href.endsWith(".woff2")
    ) {
      continue;
    }
    const target =
      href === "/"
        ? join(dist, "index.html")
        : join(dist, href.slice(1), "index.html");
    try {
      readFileSync(target);
    } catch {
      console.error(`${file}: broken internal link ${href}`);
      fail = true;
    }
  }
}

if (fail) process.exit(1);
console.log(`Crawl OK: ${pages.length} HTML files, internal links verified.`);
