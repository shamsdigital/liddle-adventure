import { brand } from "./site";

export type FaqItem = { id: string; question: string; answer: string };

/** FAQs backed by known site facts only. */
export const homeFaqs: FaqItem[] = [
  {
    id: "ages",
    question: "What ages does Liddle Adventures accept?",
    answer:
      "Liddle Adventures Learning Academy serves children from birth through age 12, including infant, wobbler, toddler, preschool, Pre-K, before and after school, and summer programs in Hillsville, Virginia.",
  },
  {
    id: "location",
    question: "Where is Liddle Adventures located?",
    answer: `${brand.name} is at ${brand.address.street}, ${brand.address.city}, ${brand.address.region} ${brand.address.postalCode}. Call ${brand.phone} for directions.`,
  },
  {
    id: "hours",
    question: "What are your hours?",
    answer:
      "The center currently lists Monday through Friday, 6:00 AM to 6:00 PM. Please call to confirm holiday schedules and any updates.",
  },
  {
    id: "curriculum",
    question: "What curriculum do you use?",
    answer:
      "Programs use Frog Street curricula by age, along with STREAMin3, Virginia Kindergarten Readiness Program (VKRP), and PALS-K literacy screening where applicable.",
  },
];

export const enrollFaqs: FaqItem[] = [
  {
    id: "enroll-how",
    question: "How do I enroll my child?",
    answer: `Start online through the secure Procare registration link on this page, or call ${brand.phone} to speak with the team.`,
  },
  {
    id: "enroll-ages",
    question: "What ages can I register?",
    answer:
      "Registration is open for programs from birth through age 12, depending on current classroom availability.",
  },
];
