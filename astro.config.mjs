import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { pageLastModified } from "./src/data/pageMeta.ts";

export default defineConfig({
  site: "https://www.liddleadventures.com",
  output: "static",
  trailingSlash: "never",
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    sitemap({
      filter: page => !page.includes("/404"),
      serialize(item) {
        const normalized =
          item.url === "https://www.liddleadventures.com"
            ? "https://www.liddleadventures.com/"
            : item.url.replace(/\/$/, "");
        const lastmod =
          pageLastModified[normalized] ??
          pageLastModified[item.url] ??
          pageLastModified[`${item.url}/`];
        if (lastmod) {
          item.lastmod = new Date(lastmod);
        }
        delete item.changefreq;
        delete item.priority;
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    envPrefix: ["PUBLIC_", "VITE_"],
  },
  server: {
    port: 3000,
    host: true,
  },
});
