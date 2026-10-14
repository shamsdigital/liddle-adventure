#!/usr/bin/env node
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const logo = join(root, "src/assets/images/logo.jpg");
const hero = join(root, "src/assets/images/hero.jpg");
const publicDir = join(root, "public");
const imagesDir = join(publicDir, "images");

await mkdir(imagesDir, { recursive: true });

await sharp(logo)
  .resize(32, 32, { fit: "cover" })
  .png()
  .toFile(join(publicDir, "favicon.ico"));

await sharp(logo)
  .resize(180, 180, { fit: "cover" })
  .png()
  .toFile(join(publicDir, "apple-touch-icon.png"));

await sharp(logo)
  .resize(512, 512, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .png({ compressionLevel: 9, palette: true, quality: 26, effort: 10 })
  .toFile(join(publicDir, "icon.png"));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><text y="24" x="4" font-size="24">LA</text></svg>`;
await writeFile(join(publicDir, "icon.svg"), svg);

await sharp(hero)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(imagesDir, "og-default.jpg"));

await writeFile(
  join(publicDir, "site.webmanifest"),
  JSON.stringify(
    {
      name: "Liddle Adventures Learning Academy",
      short_name: "Liddle Adventures",
      icons: [
        { src: "/icon.png", sizes: "512x512", type: "image/png" },
        { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      theme_color: "#112b3c",
      background_color: "#f1f5ef",
      display: "standalone",
    },
    null,
    2,
  ),
);

console.log("Generated favicons, OG image, and site.webmanifest");
