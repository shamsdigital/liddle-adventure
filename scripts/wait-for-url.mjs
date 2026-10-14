#!/usr/bin/env node
/** Wait until url responds with any HTTP status (server is up). */
export async function waitForUrl(url, { timeoutMs = 60_000, intervalMs = 250 } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { redirect: "manual" });
      if (res.status > 0) return;
    } catch {
      /* retry */
    }
    await new Promise(r => setTimeout(r, intervalMs));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

if (process.argv[1]?.endsWith("wait-for-url.mjs")) {
  const url = process.argv[2];
  if (!url) {
    console.error("Usage: node scripts/wait-for-url.mjs <url>");
    process.exit(1);
  }
  waitForUrl(url).then(
    () => process.exit(0),
    err => {
      console.error(err.message);
      process.exit(1);
    },
  );
}
