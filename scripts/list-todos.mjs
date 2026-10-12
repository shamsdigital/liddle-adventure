#!/usr/bin/env node
import { execSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const skip = new Set(["node_modules", "dist", ".git", ".astro"]);

function grepTodos() {
  try {
    const out = execSync(
      `rg -n "TODO_CLIENT_[A-Z0-9_]+" --glob '!node_modules/**' --glob '!dist/**' --glob '!.git/**' -o .`,
      { cwd: root, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 },
    );
    return out.trim().split("\n").filter(Boolean);
  } catch (e) {
    if (e.status === 1) return [];
    throw e;
  }
}

const lines = grepTodos();
const byToken = new Map();

for (const line of lines) {
  const m = line.match(/^(.*?):(\d+):?(.*)$/);
  if (!m) continue;
  const file = m[1].replace(/^\.\//, "");
  if ([...skip].some(s => file.includes(s))) continue;
  const tokens = line.match(/TODO_CLIENT_[A-Z0-9_]+/g) || [];
  for (const token of tokens) {
    if (!byToken.has(token)) byToken.set(token, []);
    byToken.get(token).push(`${file}:${m[2]}`);
  }
}

console.log("| Placeholder | Occurrences | Locations |");
console.log("|-------------|-------------|-----------|");
for (const [token, locs] of [...byToken.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const unique = [...new Set(locs)];
  console.log(`| ${token} | ${unique.length} | ${unique.slice(0, 5).join(", ")}${unique.length > 5 ? "…" : ""} |`);
}

const distPath = join(root, "dist");
if (existsSync(distPath)) {
  try {
    const leak = execSync(`rg -l "TODO_CLIENT_" dist || true`, {
      cwd: root,
      encoding: "utf8",
    }).trim();
    if (leak) {
      console.error("\nERROR: TODO_CLIENT_ found in dist/:\n" + leak);
      process.exit(1);
    }
  } catch {
    /* no dist */
  }
}

console.log(`\nTotal unique placeholders in source: ${byToken.size}`);
