import type { ImageMetadata } from "astro";
import carousel2 from "../assets/images/carousel-2.jpg";
import carousel3 from "../assets/images/carousel-3.jpg";
import carousel4 from "../assets/images/carousel-4.jpg";
import hero from "../assets/images/hero.jpg";
import logo from "../assets/images/logo.jpg";
import playroom from "../assets/images/playroom.jpg";
import programInfant from "../assets/images/program-infant.jpg";
import programSchoolAge from "../assets/images/program-school-age.jpg";
import programToddler from "../assets/images/program-toddler.jpg";
import rhythm from "../assets/images/rhythm.jpg";
import statement from "../assets/images/statement.jpg";
import brookeTipton from "../assets/images/team/brooke-tipton.jpg";
import candiceNewman from "../assets/images/team/candice-newman.jpg";
import christianQuintero from "../assets/images/team/christian-quintero.jpg";
import hopeQuintero from "../assets/images/team/hope-quintero.jpg";
import tammyUtt from "../assets/images/team/tammy-utt.jpg";

export const siteImages = {
  logo,
  hero,
  playroom,
  carousel2,
  carousel3,
  carousel4,
  statement,
  rhythm,
  programInfant,
  programSchoolAge,
  programToddler,
} as const satisfies Record<string, ImageMetadata>;

export const teamImages: Record<string, ImageMetadata> = {
  "tammy-utt.jpg": tammyUtt,
  "brooke-tipton.jpg": brookeTipton,
  "candice-newman.jpg": candiceNewman,
  "christian-quintero.jpg": christianQuintero,
  "hope-quintero.jpg": hopeQuintero,
};

/** Home hero slides: slide 0 is the LCP image (index.astro preloads the same widths/format). */
export const heroSlideImages: ImageMetadata[] = [
  siteImages.hero,
  siteImages.carousel2,
  siteImages.carousel3,
  siteImages.carousel4,
];
export const heroSlideWidths = [640, 960, 1280, 1920];
