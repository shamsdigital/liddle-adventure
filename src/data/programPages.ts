import type { FaqItem } from "./faqs";
import { brand } from "./site";

export type ProgramPageDef = {
  slug: string;
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  heroEyebrow: string;
  heroTitle: string;
  /** Answer-first intro (visible hero body). */
  heroBody: string;
  /** `programs[]` slugs to render on this page. */
  programSlugs: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
};

export const programPages: ProgramPageDef[] = [
  {
    slug: "infant-care",
    path: "/programs/infant-care",
    title: "Infant Care Hillsville VA | Liddle Adventures",
    description:
      "Infant care from 6 weeks–15 months in Hillsville, VA. Frog Street Infant, sensory play, and secure routines. Call (276) 728-5793.",
    breadcrumbName: "Infant care",
    heroEyebrow: "6 weeks–15 months",
    heroTitle: "Infant care in Hillsville, Virginia",
    heroBody:
      "Liddle Adventures Learning Academy provides licensed infant care for babies from 6 weeks through 15 months at 564 Industrial Park Drive in Hillsville, serving Carroll County families with Frog Street Infant, sensory play, tummy time, and consistent daily routines.",
    programSlugs: ["infant"],
    relatedSlugs: ["preschool-pre-k", "before-after-school", "summer-camp"],
    faqs: [
      {
        id: "infant-ages",
        question: "What ages are in the infant program?",
        answer:
          "Our infant classroom serves children from 6 weeks through 15 months, with care focused on secure relationships, sensory play, and early development.",
      },
      {
        id: "infant-curriculum",
        question: "What curriculum do infants use?",
        answer:
          "Teachers use Frog Street Infant with sensory-rich experiences such as tummy time, mirror play, and baby sign language to support physical, cognitive, language, and social-emotional growth.",
      },
      {
        id: "infant-hours",
        question: "What are your hours for infant care?",
        answer: "Monday–Friday, 6:00 AM – 6:00 PM.",
      },
      {
        id: "infant-enroll",
        question: "How do we enroll in infant care?",
        answer: `We recommend starting with a tour. Call ${brand.phone} or email ${brand.email}, then register through Procare when you are ready. Details are on our enroll page.`,
      },
    ],
  },
  {
    slug: "preschool-pre-k",
    path: "/programs/preschool-pre-k",
    title: "Preschool & Pre-K Hillsville VA | Liddle Adventures",
    description:
      "Preschool (age 3) and Pre-K (4–5) in Hillsville, VA. Frog Street Threes & Pre-K, VKRP readiness. Carroll County child care.",
    breadcrumbName: "Preschool & Pre-K",
    heroEyebrow: "Ages 3 through 5",
    heroTitle: "Preschool and Pre-K in Hillsville",
    heroBody:
      "Three- and four-year-olds build early math, literacy, and social skills through Frog Street Threes and Frog Street Pre-K, aligned with Virginia’s Early Learning and Development Standards and kindergarten readiness supports such as VKRP and phonological awareness.",
    programSlugs: ["preschool", "prek"],
    relatedSlugs: ["infant-care", "before-after-school", "summer-camp"],
    faqs: [
      {
        id: "pre-ages",
        question: "What ages are preschool and Pre-K?",
        answer:
          "Preschool serves children around age 3. Pre-K serves children ages 4–5, preparing them for kindergarten with literacy, STEAM, and social development.",
      },
      {
        id: "pre-curriculum",
        question: "What curriculum do preschool and Pre-K use?",
        answer:
          "Preschool uses Frog Street Threes. Pre-K uses Frog Street Pre-K with Virginia Kindergarten Readiness Program (VKRP) and a focus on phonological awareness.",
      },
      {
        id: "pre-hours",
        question: "What are your hours?",
        answer: "Monday–Friday, 6:00 AM – 6:00 PM.",
      },
      {
        id: "pre-enroll",
        question: "How do we enroll?",
        answer: `Book a tour first by calling ${brand.phone} or emailing ${brand.email}. When you are ready, register through the secure Procare link on our enroll page.`,
      },
    ],
  },
  {
    slug: "before-after-school",
    path: "/programs/before-after-school",
    title: "Before & After School | Hillsville VA",
    description:
      "Before and after school care for ages 5–12 in Hillsville, VA. Homework help, clubs, and Frog Street AIM. Call (276) 728-5793.",
    breadcrumbName: "Before & after school",
    heroEyebrow: "Ages 5–12",
    heroTitle: "Before and after school care in Hillsville",
    heroBody:
      "School-age children find a safe, supportive place before and after the bell with homework help, physical activity, and Frog Street AIM (Activities in Motion), including clubs for art, STEM, and sports at Liddle Adventures in Hillsville, Virginia.",
    programSlugs: ["before-after"],
    relatedSlugs: ["preschool-pre-k", "summer-camp", "infant-care"],
    faqs: [
      {
        id: "ba-ages",
        question: "What ages can attend before and after school care?",
        answer: "The program serves children ages 5 through 12.",
      },
      {
        id: "ba-curriculum",
        question: "What happens during before and after school care?",
        answer:
          "Using Frog Street AIM and school-age learning modules, staff balance homework help with clubs such as art, STEM, and sports so children stay active and connected with friends.",
      },
      {
        id: "ba-hours",
        question: "What are your hours?",
        answer: "Monday–Friday, 6:00 AM – 6:00 PM.",
      },
      {
        id: "ba-enroll",
        question: "How do we enroll?",
        answer: `Start with a tour: ${brand.phone} or ${brand.email}. Register through Procare when you are ready—see our enroll page for the secure link.`,
      },
    ],
  },
  {
    slug: "summer-camp",
    path: "/programs/summer-camp",
    title: "Summer Camp Hillsville VA | Liddle Adventures",
    description:
      "Summer camp for ages 5–12 in Hillsville, VA. Weekly themes, field trips, Frog Street Summer Excellence. Carroll County families.",
    breadcrumbName: "Summer camp",
    heroEyebrow: "Ages 5–12",
    heroTitle: "Summer camp in Hillsville, Virginia",
    heroBody:
      "Summer at Liddle Adventures means weekly themes such as Deep Sea Discovery and Space Explorers, hands-on projects, Brain Smart morning meetings, and field trips through the Frog Street Summer Excellence curriculum for school-age campers in Hillsville and Carroll County.",
    programSlugs: ["summer"],
    relatedSlugs: ["before-after-school", "preschool-pre-k", "infant-care"],
    faqs: [
      {
        id: "summer-ages",
        question: "What ages can attend summer camp?",
        answer: "Summer camp serves children ages 5 through 12.",
      },
      {
        id: "summer-curriculum",
        question: "What is summer camp like?",
        answer:
          "Camp uses Frog Street Summer Excellence with weekly themes such as Deep Sea Discovery and Space Explorers, group projects, Brain Smart morning meetings, and field trips.",
      },
      {
        id: "summer-hours",
        question: "What are summer camp hours?",
        answer:
          "The center is open Monday–Friday, 6:00 AM – 6:00 PM. Contact the center for summer scheduling details.",
      },
      {
        id: "summer-enroll",
        question: "How do we sign up for summer camp?",
        answer: `Call ${brand.phone} or email ${brand.email} to ask about summer enrollment and book a tour. Register through Procare when spaces are available.`,
      },
    ],
  },
];

export const programPageSlugs = programPages.map(p => p.slug);

export function getProgramPage(slug: string): ProgramPageDef | undefined {
  return programPages.find(p => p.slug === slug);
}

export function getProgramPageByPath(path: string): ProgramPageDef | undefined {
  return programPages.find(p => p.path === path);
}
