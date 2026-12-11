import type { Program } from "../data/site";

/** Schema.org `suggestedMinAge` / `suggestedMaxAge` in years (not months). */
export function programAgeYears(program: Program): {
  min?: number;
  max?: number;
} {
  switch (program.slug) {
    case "infant":
      return { min: 0, max: 1.25 }; // from birth (client 2026-12-11)
    case "wobbler":
      return { min: 1.33, max: 1.92 };
    case "toddler":
      return { min: 2, max: 2.99 };
    case "preschool":
      return { min: 3, max: 3.99 };
    case "prek":
      return { min: 4, max: 5 };
    case "before-after":
    case "summer":
      return { min: 5, max: 12 };
    default:
      return {};
  }
}
