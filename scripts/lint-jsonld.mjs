#!/usr/bin/env node
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = join(new URL("..", import.meta.url).pathname, "dist");

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(p, out);
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}

let fail = false;

for (const file of walkHtml(dist)) {
  const ids = new Set();
  const html = readFileSync(file, "utf8");
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, jsonText] of scripts) {
    if (jsonText.includes("TODO_CLIENT_")) {
      console.error(`TODO in JSON-LD: ${file}`);
      fail = true;
    }
    let data;
    try {
      data = JSON.parse(jsonText);
    } catch {
      console.error(`Invalid JSON-LD in ${file}`);
      fail = true;
      continue;
    }
    const graph = data["@graph"] || [data];
    for (const node of graph) {
      if (node["@id"]) {
        if (ids.has(node["@id"])) {
          console.error(`Duplicate @id ${node["@id"]} in ${file}`);
          fail = true;
        }
        ids.add(node["@id"]);
      }
    }
    const hasBusiness = graph.some(n => n["@id"]?.includes("#business"));
    const hasWebSite = graph.some(n => n["@type"] === "WebSite");
    if (!hasBusiness || !hasWebSite) {
      console.error(`Missing WebSite or ChildCare business node in ${file}`);
      fail = true;
    }
  }
}

if (fail) process.exit(1);
console.log("JSON-LD lint passed.");
