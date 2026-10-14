#!/usr/bin/env node
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const skipDirs = new Set(["node_modules", "dist", ".git", ".astro"]);
const todoRe = /TODO_CLIENT_[A-Z0-9_]+/g;

function walkFiles(dir, out = []) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(name.name)) continue;
    const path = join(dir, name.name);
    if (name.isDirectory()) {
      walkFiles(path, out);
    } else if (name.isFile()) {
      out.push(path);
    }
  }
  return out;
}

function scanFile(filePath) {
  let text;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    return [];
  }
  const rel = relative(root, filePath).replace(/\\/g, "/");
  const hits = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const tokens = line.match(todoRe);
    if (!tokens) continue;
    for (const token of tokens) {
      hits.push({ token, loc: `${rel}:${i + 1}` });
    }
  }
  return hits;
}

const byToken = new Map();
for (const file of walkFiles(root)) {
  if (statSync(file).size > 5 * 1024 * 1024) continue;
  for (const { token, loc } of scanFile(file)) {
    if (!byToken.has(token)) byToken.set(token, []);
    byToken.get(token).push(loc);
  }
}

console.log("| Placeholder | Occurrences | Locations |");
console.log("|-------------|-------------|-----------|");
for (const [token, locs] of [...byToken.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const unique = [...new Set(locs)];
  console.log(
    `| ${token} | ${unique.length} | ${unique.slice(0, 5).join(", ")}${unique.length > 5 ? "…" : ""} |`,
  );
}

const distPath = join(root, "dist");
if (existsSync(distPath)) {
  const leaks = [];
  for (const file of walkFiles(distPath)) {
    try {
      if (readFileSync(file, "utf8").includes("TODO_CLIENT_")) {
        leaks.push(relative(root, file).replace(/\\/g, "/"));
      }
    } catch {
      /* binary */
    }
  }
  if (leaks.length) {
    console.error("\nERROR: TODO_CLIENT_ found in dist/:\n" + leaks.join("\n"));
    process.exit(1);
  }
}

console.log(`\nTotal unique placeholders in source: ${byToken.size}`);
