#!/usr/bin/env node
/** Start wrangler dev for Lighthouse CI; run route checks once ready; keep server alive. */
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { waitForUrl } from "./wait-for-url.mjs";

const port = process.env.WRANGLER_PORT || "8787";
const base = `http://127.0.0.1:${port}`;
const root = new URL("..", import.meta.url).pathname;

const wrangler = spawn("npx", ["wrangler", "dev", "--port", port], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

wrangler.on("exit", code => process.exit(code ?? 1));

try {
  await waitForUrl(base);
  const checks = spawn(
    process.execPath,
    [fileURLToPath(new URL("./check-wrangler-routes.mjs", import.meta.url)), base],
    { cwd: root, stdio: "inherit" },
  );
  await new Promise((resolve, reject) => {
    checks.on("exit", c => (c === 0 ? resolve() : reject(new Error("route checks failed"))));
  });
  console.log("LHCI_SERVER_READY");
} catch (err) {
  console.error(err.message || err);
  wrangler.kill("SIGTERM");
  process.exit(1);
}

// Keep wrangler running for Lighthouse CI collection.
await new Promise(() => {});
