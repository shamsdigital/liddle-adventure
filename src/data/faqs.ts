import { brand } from "./site";

export type FaqItem = { id: string; question: string; answer: string };

/** FAQs backed by known site facts only. */
export const homeFaqs: FaqItem[] = [
  {
    id: "ages",
    question: "What ages does Liddle Adventures accept?",
    answer:
      "Liddle Adventures Learning Academy cares for children from 6 weeks through 12 years in Hillsville, Virginia, with infant, wobbler, toddler, preschool, Pre-K, before and after school, and summer camp programs.",
  },
  {
    id: "location",
    question: "Where is Liddle Adventures located?",
    answer: `${brand.name} is a day care center at ${brand.address.street}, ${brand.address.city}, ${brand.address.region} ${brand.address.postalCode}. We serve families in Hillsville and across Carroll County, Virginia. Call ${brand.phone} for directions.`,
  },
  {
    id: "hours",
    question: "When are you open?",
    answer: "Open 6 AM to 6 PM, Monday–Friday.",
  },
  {
    id: "tours",
    question: "Can we tour Liddle Adventures before enrolling?",
    answer: `Yes, and we recommend it as your first step. Call ${brand.phone} or email ${brand.email} to book a visit.`,
  },
  {
    id: "closures",
    question: "When is the center closed?",
    answer:
      "Holiday and weather closures generally follow local school vacation days. For weather updates, check WDBJ7 Closings & Delays or call the center.",
  },
  {
    id: "curriculum",
    question: "What curriculum do you use?",
    answer:
      "Each age group follows a Frog Street curriculum, along with STREAMin3, the Virginia Kindergarten Readiness Program (VKRP), and PALS-K literacy screening.",
  },
];

export const enrollFaqs: FaqItem[] = [
  {
    id: "enroll-how",
    question: "How do I enroll my child?",
    answer: `Book a tour first: call ${brand.phone} or email ${brand.email}. When you're ready, register through the secure Procare link on this page.`,
  },
  {
    id: "enroll-ages",
    question: "What ages can I register?",
    answer:
      "Registration is open for programs from 6 weeks through age 12, depending on current classroom availability.",
  },
];
