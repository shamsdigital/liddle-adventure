import type { Program } from "../data/site";

export function programAgeMonths(program: Program): {
  min?: number;
  max?: number;
} {
  switch (program.slug) {
    case "infant":
      return { min: 0, max: 15 };
    case "wobbler":
      return { min: 16, max: 23 };
    case "toddler":
      return { min: 24, max: 35 };
    case "preschool":
      return { min: 36, max: 47 };
    case "prek":
      return { min: 48, max: 71 };
    case "before-after":
    case "summer":
      return { min: 60, max: 144 };
    default:
      return {};
  }
}
