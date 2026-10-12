#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const sitePath = join(root, "src/data/site.ts");
const source = readFileSync(sitePath, "utf8");

const titleRe = /title:\s*"([^"]+)"/g;
const descRe = /description:\s*\n?\s*"([^"]+)"/g;

let fail = false;
for (const match of source.matchAll(titleRe)) {
  const t = match[1];
  if (t.length > 60) {
    console.error(`Title too long (${t.length}): ${t}`);
    fail = true;
  }
}
for (const match of source.matchAll(descRe)) {
  const d = match[1];
  if (d.length > 155) {
    console.error(`Description too long (${d.length}): ${d}`);
    fail = true;
  }
}

if (fail) process.exit(1);
console.log("Meta title/description length checks passed.");
