import { siteImages, teamImages } from "./images";

export const siteUrl = "https://www.liddleadventures.com";

export const brand = {
  name: "Liddle Adventures Learning Academy",
  shortName: "Liddle Adventures",
  phone: "(276) 728-5793",
  phoneHref: "tel:+12767285793",
  email: "liddleadventuresla@gmail.com",
  emailHref: "mailto:liddleadventuresla@gmail.com",
  tourEmailHref:
    "mailto:liddleadventuresla@gmail.com?subject=Tour%20request&body=Child%27s%20age%3A%0APreferred%20days%2Ftimes%3A%0APhone%3A",
  registrationUrl:
    "https://www.myprocare.com/Default/Index?aWtuPTQ4MDM2NzE3MzQmc2NoSWQ9MQ==",
  placesUrl: "https://maps.google.com/?cid=12069737325898087632",
  facebookUrl: "https://www.facebook.com/liddleadventures",
  curriculumLinks: {
    frogStreet: "https://www.frogstreet.com",
    streamin3: "https://streamin3.org",
    vkrp: "https://vkrponline.org",
    pals: "https://literacy.virginia.edu/pals-k-assessment",
  },
  hoursShort: "Mon–Fri 6 AM–6 PM",
  hoursDays: "Monday – Friday",
  hoursTime: "6:00 AM – 6:00 PM",
  areaLabel: "Hillsville, VA",
  address: {
    street: "564 Industrial Park Drive",
    city: "Hillsville",
    region: "VA",
    postalCode: "24343",
    country: "US",
  },
};

export const sisterLocation = {
  name: "Liddle Tykes Child Development Center",
  shortName: "Liddle Tykes",
  url: "https://www.liddletykes.com",
  phone: "(276) 236-3421",
  phoneHref: "tel:+12762363421",
  mapsUrl: "https://maps.google.com/?q=59+Melrose+Ln,+Galax,+VA+24333",
  address: {
    street: "59 Melrose Ln",
    city: "Galax",
    region: "VA",
    postalCode: "24333",
    country: "US",
  },
};

/** Holiday closures (client 2026-12-11: same 10 holidays as Liddle Tykes). */
export const holidayClosures = [
  "New Year’s Day",
  "Good Friday",
  "Memorial Day",
  "Juneteenth",
  "Independence Day",
  "Labor Day",
  "Thanksgiving Day",
  "Black Friday",
  "Christmas Eve",
  "Christmas Day",
];

/** "A, B, and C" for the holiday list in running text. */
export const holidayClosuresText = `${holidayClosures.slice(0, -1).join(", ")}, and ${holidayClosures.at(-1)}`;

/** Enrollment checklist (from the current enroll page; client-approved wording). */
export const enrollmentChecklist = [
  "Birth Certificate Copy",
  "Immunization / Well Child Visit Copy",
  "School Entrance Health Form",
  "Medication Consent Form",
  "Registration Fee",
];

export const weatherClosings = [
  { label: "WDBJ7 Closings & Delays", url: "https://www.wdbj7.com/weather/closings/" },
  { label: "WSLS 10 School Closings", url: "https://www.wsls.com/school-closings/" },
];

export const weatherClosingsLine =
  "For weather closings, check our Facebook page, WDBJ7 or WSLS 10, or call the office.";

/** Public URLs for schema/OG references (optimized assets also live under /_astro). */
export const imageUrls = {
  logo: `${siteUrl}/icon.png`,
  hero: `${siteUrl}/images/og-default.jpg`,
  heroPhoto: `${siteUrl}/images/og-default.jpg`,
};

export const programs = [
  {
    slug: "infant",
    age: "Birth–15 months",
    title: "Infant Care",
    shortTitle: "Infant",
    curriculum: "Frog Street Infant",
    image: siteImages.programInfant,
    href: "/programs/infant-care",
    showOnHome: true,
    tagline: "Infant care from birth in Hillsville",
    summary:
      "Infant daycare with Frog Street Infant, sensory play, tummy time, and routines.",
    description:
      "Our infant daycare program welcomes babies from birth and builds strong, secure relationships while supporting early development through play and care. With Frog Street Infant, teachers guide babies through tummy time, mirror play, and baby sign language, nurturing physical, cognitive, language and social-emotional growth every day.",
  },
  {
    slug: "wobbler",
    age: "16–23 months",
    title: "Wobbler Care",
    shortTitle: "Wobbler",
    curriculum: "Frog Street Toddler (Early Stages)",
    image: siteImages.carousel2, // child on the playground swing
    href: "/programs#wobbler",
    showOnHome: true,
    tagline: "Wobbler care in Hillsville, 16–23 months",
    summary:
      "Frog Street Toddler (Early Stages) for first steps, early words, and classroom routines.",
    description:
      "This stage is all about movement, curiosity, and early communication. With Frog Street Toddler (Early Stages), children explore their world through hands-on activities that build motor skills and expand vocabulary. We gently introduce routines and transitions to help children feel confident in a classroom setting.",
  },
  {
    slug: "toddler",
    age: "2 years",
    title: "Toddler Care",
    shortTitle: "Toddler",
    curriculum: "Frog Street Toddler",
    image: siteImages.programToddler,
    href: "/programs#toddler",
    showOnHome: true,
    tagline: "Daycare for 2-year-olds in Hillsville",
    summary:
      "Frog Street Toddler, Letter People, and Brain Smart Start for two-year-olds.",
    description:
      "Two-year-olds are learning how to connect, communicate, and express themselves. Our program uses Frog Street Toddler and The Letter People to make learning fun and interactive. We also use the Brain Smart Start approach to help children manage big emotions and develop positive social behaviors.",
  },
  {
    slug: "preschool",
    age: "3 years",
    title: "Preschool",
    shortTitle: "Preschool",
    curriculum: "Frog Street Threes",
    image: siteImages.rhythm, // painting class
    href: "/programs/preschool-pre-k",
    showOnHome: true,
    tagline: "Preschool in Hillsville for 3-year-olds",
    summary:
      "Frog Street Threes with early math, science, vocabulary, and playful structure.",
    description:
      "In our private preschool, 3-year-olds begin more structured learning while still exploring through play. Using Frog Street Threes, we introduce early math, science, and vocabulary in group and individual settings, helping children follow directions, stay engaged and build confidence.",
  },
  {
    slug: "prek",
    age: "4–5 years",
    title: "Pre-K",
    shortTitle: "Pre-K",
    curriculum: "Frog Street Pre-K, VKRP",
    image: siteImages.hero,
    href: "/programs/preschool-pre-k",
    showOnHome: true,
    tagline: "Hillsville Pre-K for 4- and 5-year-olds",
    summary:
      "Frog Street Pre-K with literacy, STEAM, and Virginia kindergarten readiness.",
    description:
      "Our Pre-K program helps 4- and 5-year-olds move smoothly into school. With Frog Street Pre-K, we focus on literacy, STEAM, social studies, and social development. Aligned with Virginia’s Early Learning and Development Standards, it includes kindergarten readiness checks such as VKRP and builds phonological awareness for a confident start.",
  },
  {
    slug: "before-after",
    age: "Ages 5–12",
    title: "Before & After School",
    shortTitle: "Before & After",
    curriculum: "Frog Street AIM",
    image: siteImages.programSchoolAge,
    href: "/programs/before-after-school",
    showOnHome: true,
    tagline: "After school program in Hillsville, ages 5–12",
    summary:
      "After-school care with Frog Street AIM, homework help, clubs, and friendships.",
    description:
      "Our before and after school program for ages 5–12 balances homework help, physical activity, and fun group time. Using Frog Street AIM (Activities in Motion), children join clubs like art, STEM, and sports while building friendships and independence.",
  },
  {
    slug: "summer",
    age: "Ages 5–12",
    title: "Summer Camp",
    shortTitle: "Summer Camp",
    curriculum: "Frog Street Summer Excellence",
    image: siteImages.statement, // group field trip
    href: "/programs/summer-camp",
    showOnHome: true,
    tagline: "Summer day camp in Hillsville for ages 5–12",
    summary:
      "Summer daycare with Frog Street Summer Excellence, weekly themes, and field trips.",
    description:
      "Our summer day camp uses the Frog Street Summer Excellence curriculum and weekly themes such as Deep Sea Discovery and Space Explorers. Children ages 5–12 enjoy hands-on activities, group projects, Brain Smart morning meetings, and field trips.",
  },
];

export const volunteerProgram = {
  slug: "volunteers",
  age: "Ages 13–15",
  title: "Teen Volunteers",
  shortTitle: "Volunteers",
  href: "/programs#volunteers",
  tagline: "A great way for teens to learn, lead, and give back",
  summary:
    "Supervised volunteer hours helping teachers, reading with children, and modeling teamwork.",
  description:
    "Our volunteer program allows teens to gain hands-on experience working with children in a safe and supervised environment. Volunteers may help with activities and setup, organizing classrooms, reading with children, or leading small-group play. All volunteers stay within sight and sound of staff, do not count toward required ratios, complete orientation, follow a consistent schedule, and need parent or guardian approval.",
  helps: [
    "Assisting teachers with activities and setup",
    "Organizing classrooms and materials",
    "Reading with children or leading small-group play",
    "Modeling positive behavior and teamwork",
  ],
};

export const homePrograms = programs.filter(program => program.showOnHome);

export const curriculums = [
  {
    title: "Frog Street",
    eyebrow: "Playful, research-based learning",
    href: brand.curriculumLinks.frogStreet,
    description:
      "Frog Street is the research-based curriculum behind every age group at our center, from Frog Street Infant to Frog Street Pre-K. Its interactive, engaging activities cover all the essential early learning domains, from math and science to literacy and arts, sparking curiosity and those 'aha!' moments.",
  },
  {
    title: "STREAMin3",
    eyebrow: "Explore, ask, discover",
    href: brand.curriculumLinks.streamin3,
    description:
      "STREAMin3 brings science, technology, reading, engineering, arts, and math into everyday play at our child care center. Hands-on activities build early reading and math skills while nurturing each child's social and emotional growth through play.",
  },
  {
    title: "VKRP",
    eyebrow: "Virginia Kindergarten Readiness Program",
    href: brand.curriculumLinks.vkrp,
    description:
      "VKRP helps our Pre-K learners get ready for kindergarten. Teachers look at language, literacy, math, social skills, and self-regulation through fun, engaging activities, so each child starts school with confidence.",
  },
  {
    title: "PALS-K",
    eyebrow: "Literacy foundations",
    href: brand.curriculumLinks.pals,
    description:
      "PALS-K, the Phonological Awareness Literacy Screening, gives our kindergartners a literacy head start. It measures important fundamentals such as name writing, letter recognition, and beginning sounds so teaching can be tailored to each child's needs.",
  },
];

export const participatingPrograms = [
  {
    title: "Rev Your Bev",
    eyebrow: "Healthy hydration",
    href: "https://www.revyourbev.com",
    description:
      "A day dedicated to rethinking our beverages and encouraging kids to get excited about staying hydrated with water. Fruit-infused water activities make healthy habits feel fun.",
  },
  {
    title: "CACFP / USDA",
    eyebrow: "Well-balanced meals",
    href: "https://www.fns.usda.gov/cacfp",
    description:
      "As a CACFP/USDA participant, we serve nutritious meals and snacks that support the health and well-being of every child in our care, from infants to school-age children.",
  },
  {
    title: "Farm To Table",
    eyebrow: "Fresh, locally sourced food",
    href: "https://www.virginia.org/blog/post/farm-to-table-restaurants-2/",
    description:
      "Connecting children with the source of their food brings fresh, locally sourced produce to the table while teaching valuable lessons about sustainability and community.",
  },
];

export const team = [
  {
    name: "Tammy Utt",
    role: "Owner",
    image: teamImages["tammy-utt.jpg"],
    bio: "Tammy owns and operates licensed early childhood centers and a licensed non-profit before, after, and summer camp program. As a mother of four daughters and a therapeutic foster parent, she is passionate about teaching, guiding, and working with children.",
  },
  {
    name: "Brooke Tipton",
    role: "Director",
    image: teamImages["brooke-tipton.jpg"],
    bio: "Brooke brings a fresh perspective, boundless energy, and a genuine passion for early childhood education, with a vision for transparent communication and creative learning.",
  },
  {
    name: "Candice Newman",
    role: "Program Director",
    image: teamImages["candice-newman.jpg"],
    bio: "With over a decade of experience in early childhood education, Candice is dedicated to nurturing young minds and fostering an environment where children can flourish. Her expertise in curriculum development keeps every program educational, engaging, and fun.",
  },
  {
    name: "Christian Quintero",
    role: "Assistant Director / Bilingual Lead Teacher",
    image: teamImages["christian-quintero.jpg"],
    bio: "Christian blends administrative oversight with hands-on teaching, helping create enriching learning environments where children can thrive with structure and support.",
  },
  {
    name: "Hope Quintero",
    role: "Assistant Director / Executive Chef",
    image: teamImages["hope-quintero.jpg"],
    bio: "Hope supports operations and brings certifications in CPR, MAT, and Serve Safe to her role, along with a dedication to continuous learning and professional development.",
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/our-team" },
  { label: "Programs", href: "/programs" },
  { label: "Curriculums", href: "/curriculum" },
  { label: "Enrollment", href: "/enroll" },
  { label: "Contact", href: "/contact" },
];

export const pages = {
  home: {
    path: "/",
    title: "Daycare & Preschool in Hillsville, VA | Liddle Adventures",
    description:
      "Licensed daycare and preschool in Hillsville, Carroll County, Virginia. Ages birth–12 years, open Mon–Fri 6 AM–6 PM. Book a tour: (276) 728-5793.",
  },
  team: {
    path: "/our-team",
    title: "Childcare Staff Hillsville VA | Liddle Adventures",
    description:
      "Meet the leadership team of Liddle Adventures Learning Academy, a licensed child day center in Hillsville, Carroll County, Virginia.",
  },
  curriculums: {
    path: "/curriculum",
    title: "Frog Street & VKRP Curriculum | Hillsville VA",
    description:
      "Frog Street, STREAMin3, VKRP, and PALS-K at Liddle Adventures Learning Academy, a licensed child day center in Hillsville, Carroll County, Virginia.",
  },
  programs: {
    path: "/programs",
    title: "Infant Care, Preschool & Pre-K in Hillsville, VA",
    description:
      "Infant care from birth, toddler, preschool, and Pre-K, plus before and after school and summer camp for ages 5–12 in Hillsville, Carroll County, Virginia.",
  },
  registration: {
    path: "/enroll",
    title: "Book a Daycare Tour & Enroll | Hillsville, VA",
    description:
      "Book a tour of Liddle Adventures Learning Academy in Hillsville, VA, then register online. Ages birth–12 years. See what to prepare before you enroll.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us | Daycare in Hillsville, VA | Liddle Adventures",
    description:
      "Call (276) 728-5793 or email Liddle Adventures Learning Academy, 564 Industrial Park Drive, Hillsville, VA. Open Mon–Fri 6 AM–6 PM. Book a tour.",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy | Liddle Adventures Learning Academy",
    description:
      "How the Liddle Adventures Learning Academy website handles visitor information, analytics, and links to Procare and Facebook.",
  },
  notFound: {
    path: "/404",
    title: "Page not found | Liddle Adventures Learning Academy",
    description:
      "This page doesn’t appear to be part of the academy’s current site structure.",
  },
} as const;

export function canonicalUrl(path: string) {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
}

export const ogImageUrl = `${siteUrl}/images/og-default.jpg`;

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ChildCare", "LocalBusiness", "EducationalOrganization"],
    "@id": `${siteUrl}/#business`,
    name: brand.name,
    image: [imageUrls.logo, imageUrls.heroPhoto],
    telephone: brand.phone,
    email: brand.email,
    url: siteUrl,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: brand.phone,
      email: brand.email,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "English",
    },
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      addressLocality: brand.address.city,
      addressRegion: brand.address.region,
      postalCode: brand.address.postalCode,
      addressCountry: brand.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "06:00",
      closes: "18:00",
    },
    areaServed: [
      { "@type": "City", name: "Hillsville" },
      { "@type": "AdministrativeArea", name: "Carroll County" },
      { "@type": "State", name: "Virginia" },
    ],
    sameAs: [brand.facebookUrl, brand.placesUrl],
    founder: {
      "@type": "Person",
      name: "Tammy Utt",
    },
    subOrganization: {
      "@type": ["ChildCare", "LocalBusiness"],
      name: sisterLocation.name,
      url: sisterLocation.url,
      telephone: sisterLocation.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: sisterLocation.address.street,
        addressLocality: sisterLocation.address.city,
        addressRegion: sisterLocation.address.region,
        postalCode: sisterLocation.address.postalCode,
        addressCountry: sisterLocation.address.country,
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Childcare programs",
      itemListElement: programs.map(program => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: program.title,
          description: program.description,
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: program.slug === "infant" ? "0" : undefined,
            name: program.age,
          },
        },
      })),
    },
  };
}

export function breadcrumbJsonLd(current: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: current,
        item: canonicalUrl(path),
      },
    ],
  };
}

export type Program = (typeof programs)[number];
export type TeamMember = (typeof team)[number];
