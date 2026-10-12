import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.liddleadventures.com",
  output: "static",
  trailingSlash: "never",
  integrations: [
    sitemap({
      changefreq: "weekly",
      lastmod: new Date(),
      serialize(item) {
        if (item.url === "https://www.liddleadventures.com/") {
          item.priority = 1.0;
        } else {
          item.priority = 0.8;
        }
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
