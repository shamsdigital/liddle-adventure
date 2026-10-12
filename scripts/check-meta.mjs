#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join } from "node:path";

const sitePath = join(new URL("..", import.meta.url).pathname, "src/data/site.ts");
const source = readFileSync(sitePath, "utf8");
const pagesBlock = source.match(/export const pages = \{[\s\S]*?\} as const;/);
if (!pagesBlock) {
  console.error("Could not find pages metadata block");
  process.exit(1);
}

const block = pagesBlock[0];
const titleRe = /title:\s*"([^"]+)"/g;
const descRe = /description:\s*\n?\s*"([^"]+)"/g;

let fail = false;
for (const match of block.matchAll(titleRe)) {
  const t = match[1];
  if (t.length > 60) {
    console.error(`Title too long (${t.length}): ${t}`);
    fail = true;
  }
}
for (const match of block.matchAll(descRe)) {
  const d = match[1];
  if (d.length > 155) {
    console.error(`Description too long (${d.length}): ${d}`);
    fail = true;
  }
}

if (fail) process.exit(1);
console.log("Page meta title/description length checks passed.");
