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

function walkNodes(value, visit) {
  if (value === null || value === undefined) return;
  if (Array.isArray(value)) {
    for (const item of value) walkNodes(item, visit);
    return;
  }
  if (typeof value !== "object") return;
  visit(value);
  for (const nested of Object.values(value)) walkNodes(nested, visit);
}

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

    walkNodes(data, node => {
      if (node.suggestedMaxAge === undefined) return;
      const max = Number(node.suggestedMaxAge);
      if (Number.isFinite(max) && max > 18) {
        console.error(
          `suggestedMaxAge ${node.suggestedMaxAge} > 18 in ${file} (use years, not months)`,
        );
        fail = true;
      }
    });

    const sisterBusiness = graph.find(
      n => n["@id"] === "https://www.liddlettykes.com/#business",
    );
    if (sisterBusiness?.openingHoursSpecification) {
      console.error(`Liddle Tykes must not have openingHoursSpecification in ${file}`);
      fail = true;
    }
  }
}

const primaryBusiness = walkHtml(dist)
  .map(file => {
    const html = readFileSync(file, "utf8");
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!match) return null;
    try {
      const data = JSON.parse(match[1]);
      const graph = data["@graph"] || [data];
      return graph.find(n => n["@id"]?.endsWith("liddleadventures.com/#business"));
    } catch {
      return null;
    }
  })
  .find(Boolean);
if (primaryBusiness?.subOrganization) {
  console.error("Primary ChildCare must not use subOrganization for Liddle Tykes");
  fail = true;
}

if (fail) process.exit(1);
console.log("JSON-LD lint passed.");
