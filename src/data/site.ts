export const siteUrl = "https://www.liddleadventures.com";

export const brand = {
  name: "Liddle Adventures Learning Academy",
  shortName: "Liddle Adventures",
  phone: "(276) 728-5793",
  phoneHref: "tel:+12767285793",
  email: "liddleadventures@gmail.com",
  emailHref: "mailto:liddleadventures@gmail.com",
  registrationUrl:
    "https://www.myprocare.com/Default/Index?aWtuPTQ4MDM2NzE3MzQmc2NoSWQ9MQ==",
  placesUrl: "https://maps.google.com/?cid=12069737325898087632",
  facebookUrl: "http://www.facebook.com/liddleadventures",
  curriculumLinks: {
    frogStreet: "https://www.frogstreet.com",
    streamin3: "https://streamin3.org",
    vkrp: "https://vkrponline.org",
    pals: "https://literacy.virginia.edu/pals-k-assessment",
  },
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

export const imageUrls = {
  logo: "/images/logo.jpg",
  hero: "/images/hero.jpg",
  playroom: "/images/playroom.jpg",
  indoorPlay: "/images/indoor-play.jpg",
  sleepingBaby: "/images/sleeping-baby.jpg",
  carousel1: "/images/carousel-1.jpg",
  carousel2: "/images/carousel-2.jpg",
  carousel3: "/images/carousel-3.jpg",
  carousel4: "/images/carousel-4.jpg",
  statement: "/images/statement.jpg",
  rhythm: "/images/rhythm.jpg",
  programPreK: "/images/program-pre-k.jpg",
  programSchoolAge: "/images/program-school-age.jpg",
  programToddler: "/images/program-toddler.jpg",
  programInfant: "/images/program-infant.jpg",
};

export const programs = [
  {
    slug: "infant",
    age: "Birth–15 months",
    title: "Infant Care",
    shortTitle: "Infant",
    curriculum: "Frog Street Infant",
    image: imageUrls.programInfant,
    href: "/general-6#infant",
    showOnHome: true,
    tagline: "A gentle, joyful start for your baby",
    summary:
      "Frog Street Infant with sensory play, tummy time, and loving daily routines.",
    description:
      "Our infant program focuses on building strong, secure relationships while supporting early development through play and care. Using the Frog Street Infant curriculum, teachers guide babies through sensory-rich experiences like tummy time, mirror play, and baby sign language. We nurture growth across physical, cognitive, language, and social-emotional development.",
  },
  {
    slug: "wobbler",
    age: "16–23 months",
    title: "Wobbler Care",
    shortTitle: "Wobbler",
    curriculum: "Frog Street Toddler (Early Stages)",
    image: imageUrls.indoorPlay,
    href: "/general-6#wobbler",
    showOnHome: true,
    tagline: "Encouraging independence and discovery",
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
    image: imageUrls.programToddler,
    href: "/general-6#toddler",
    showOnHome: true,
    tagline: "Building confidence and social skills",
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
    image: imageUrls.playroom,
    href: "/general-6#preschool",
    showOnHome: true,
    tagline: "Growing curiosity and a love of learning",
    summary:
      "Frog Street Threes with early math, science, vocabulary, and playful structure.",
    description:
      "At this stage, children begin more structured learning while still exploring through play. Using Frog Street Threes, we introduce early math, science, and vocabulary in both group and individual settings. Our goal is to help children follow directions, stay engaged, and build confidence as learners.",
  },
  {
    slug: "prek",
    age: "4–5 years",
    title: "Pre-K",
    shortTitle: "Pre-K",
    curriculum: "Frog Street Pre-K, VKRP",
    image: imageUrls.programPreK,
    href: "/general-6#prek",
    showOnHome: true,
    tagline: "Preparing for kindergarten and beyond",
    summary:
      "Frog Street Pre-K with literacy, STEAM, and Virginia kindergarten readiness.",
    description:
      "Our Pre-K program helps children transition smoothly into school. With Frog Street Pre-K, we focus on literacy, STEAM, social studies, and social development. Aligned with Virginia’s Early Learning and Development Standards, this program includes readiness assessments such as VKRP and emphasizes phonological awareness so children feel ready for kindergarten.",
  },
  {
    slug: "before-after",
    age: "Ages 5–12",
    title: "Before & After School",
    shortTitle: "Before & After",
    curriculum: "Frog Street AIM",
    image: imageUrls.programSchoolAge,
    href: "/general-6#before-after",
    showOnHome: true,
    tagline: "A safe, supportive space before and after school",
    summary:
      "Frog Street AIM with homework help, clubs, and after-school friendships.",
    description:
      "Our school-age program balances homework help, physical activity, and fun group experiences. Using Frog Street AIM (Activities in Motion) and school-age learning modules, children can join clubs like art, STEM, and sports while building friendships and independence.",
  },
  {
    slug: "summer",
    age: "Ages 5–12",
    title: "Summer Camp",
    shortTitle: "Summer Camp",
    curriculum: "Frog Street Summer Excellence",
    image: imageUrls.rhythm,
    href: "/general-6#summer",
    showOnHome: true,
    tagline: "Adventure, exploration, and fun all summer long",
    summary:
      "Frog Street Summer Excellence with weekly themes, projects, and field trips.",
    description:
      "Our summer program uses the Frog Street Summer Excellence curriculum and weekly themes such as Deep Sea Discovery and Space Explorers. Children enjoy hands-on activities, group projects, Brain Smart morning meetings, and field trips that bring learning to life.",
  },
];

export const volunteerProgram = {
  slug: "volunteers",
  age: "Ages 13–15",
  title: "Teen Volunteers",
  shortTitle: "Volunteers",
  href: "/general-6#volunteers",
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
      "Our Frog Street curriculum is all about diving into a world of fun and learning! It's especially designed for little explorers, with interactive and engaging activities that cover all the essential early learning domains. From math and science to literacy and arts, Frog Street sparks curiosity and encourages those 'aha!' moments.",
  },
  {
    title: "STREAMin3",
    eyebrow: "Explore, ask, discover",
    href: brand.curriculumLinks.streamin3,
    description:
      "The STREAMin3 curriculum is a game-changer for our childcare center. It engages children with reading and math as well as science, technology, reading, engineering, arts, and math skills, while nurturing social and emotional growth through hands-on activities.",
  },
  {
    title: "VKRP",
    eyebrow: "Virginia Kindergarten Readiness Program",
    href: brand.curriculumLinks.vkrp,
    description:
      "VKRP sets our little learners up for success as they transition into kindergarten. It focuses on language, literacy, math, social skills, and self-regulation through fun and engaging activities that help children thrive.",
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
      "Participating in the CACFP and USDA programs supports our commitment to nutritious meals and snacks that contribute to the health and well-being of children in our care.",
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
    image: "/images/team/tammy-utt.jpg",
    bio: "Tammy owns and operates licensed early childhood centers and a licensed non-profit before, after, and summer camp program. As a mother of four daughters and a therapeutic foster parent, she is passionate about teaching, guiding, and working with children.",
  },
  {
    name: "Brooke Tipton",
    role: "Director",
    image: "/images/team/brooke-tipton.jpg",
    bio: "Brooke brings a fresh perspective, boundless energy, and a genuine passion for early childhood education, with a vision for transparent communication and creative learning.",
  },
  {
    name: "Candice Newman",
    role: "Program Director",
    image: "/images/team/candice-newman.jpg",
    bio: "With over a decade of experience in early childhood education, Candice is dedicated to nurturing young minds and fostering an environment where children can flourish. Her expertise in curriculum development keeps every program educational, engaging, and fun.",
  },
  {
    name: "Christian Quintero",
    role: "School Age Lead / Bilingual Teacher / Assistant Director",
    image: "/images/team/christian-quintero.jpg",
    bio: "Christian blends administrative oversight with hands-on teaching, helping create enriching learning environments where children can thrive with structure and support.",
  },
  {
    name: "Hope Quintero",
    role: "Assistant Director / Executive Chef",
    image: "/images/team/hope-quintero.jpg",
    bio: "Hope supports operations and brings certifications in CPR, MAT, and Serve Safe to her role, along with a dedication to continuous learning and professional development.",
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Our team", href: "/our-team" },
  { label: "Curriculums", href: "/services-1" },
  { label: "Programs", href: "/general-6" },
  { label: "Registration", href: "/student-registration" },
];

export const pages = {
  home: {
    path: "/",
    title: "Liddle Adventures Learning Academy | Unlocking Curiosity",
    description:
      "Liddle Adventures Learning Academy in Hillsville, VA provides caring early learning and childcare programs for children from birth to 12 years.",
  },
  team: {
    path: "/our-team",
    title: "Meet Our Team | Liddle Adventures Learning Academy",
    description:
      "Meet the leadership team at Liddle Adventures Learning Academy in Hillsville, VA, a licensed childcare center serving children from birth to 12 years.",
  },
  curriculums: {
    path: "/services-1",
    title: "Curriculums | Liddle Adventures Learning Academy",
    description:
      "Explore Frog Street, STREAMin3, VKRP, and PALS-K curriculums at Liddle Adventures Learning Academy in Hillsville, Virginia.",
  },
  programs: {
    path: "/general-6",
    title: "Programs | Liddle Adventures Learning Academy",
    description:
      "Explore infant through school-age programs, teen volunteers, and nutrition offerings at Liddle Adventures Learning Academy in Hillsville, VA.",
  },
  registration: {
    path: "/student-registration",
    title: "Student Registration | Liddle Adventures Learning Academy",
    description:
      "Register a child for Liddle Adventures Learning Academy in Hillsville, VA. Licensed childcare for ages birth to 12 years. Call (276) 728-5793.",
  },
  notFound: {
    path: "/404",
    title: "Page not found | Liddle Adventures Learning Academy",
    description:
      "This page doesn’t appear to be part of the academy’s current site structure.",
  },
} as const;

export function canonicalUrl(path: string) {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

export function assetUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ChildCare", "LocalBusiness", "EducationalOrganization"],
    "@id": `${siteUrl}/#business`,
    name: brand.name,
    image: [assetUrl(imageUrls.logo), assetUrl(imageUrls.hero)],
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
      { "@type": "City", name: "Galax" },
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
