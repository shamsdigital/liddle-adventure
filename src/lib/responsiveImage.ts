import type { ImageMetadata } from "astro";

/** Shared with OptimizedImage / hero LCP so preload URLs match the rendered picture. */
export const heroCarouselImage = {
  width: 560,
  height: 560,
  widths: [400, 560, 800, 1200] as const,
  sizes: "(max-width: 720px) 92vw, 560px",
};

export type HeroCarouselImageOptions = typeof heroCarouselImage & {
  src: ImageMetadata;
};

export function heroCarouselGetImageOptions(src: ImageMetadata) {
  return {
    src,
    width: heroCarouselImage.width,
    height: heroCarouselImage.height,
    widths: [...heroCarouselImage.widths],
  };
}
