import { getImage } from "astro:assets";
import { clientFacts, isTodo } from "../data/clientFacts";
import { lastModifiedForPath } from "../data/pageMeta";
import {
  brand,
  ogImageUrl,
  pages,
  programs,
  sisterLocation,
  siteUrl,
  team,
  type Program,
} from "../data/site";
import { programAgeYears } from "./programAges";

const businessId = `${siteUrl}/#business`;
const orgId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const sisterId = `${sisterLocation.url}/#business`;

function omitTodo<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (isTodo(value)) continue;
    if (value === undefined || value === null) continue;
    out[key] = value;
  }
  return out as T;
}

function programService(program: Program) {
  const ages = programAgeYears(program);
  const audience: Record<string, unknown> = {
    "@type": "PeopleAudience",
    name: program.age,
  };
  if (ages.min !== undefined) audience.suggestedMinAge = ages.min;
  if (ages.max !== undefined) audience.suggestedMaxAge = ages.max;

  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: program.title,
      description: program.description,
      audience,
    },
  };
}

function childCareEntity(
  id: string,
  entity: typeof brand | typeof sisterLocation,
  isPrimary: boolean,
) {
  const base: Record<string, unknown> = {
    "@type": ["ChildCare", "LocalBusiness"],
    "@id": id,
    name: "name" in entity ? entity.name : brand.name,
    url: "url" in entity ? entity.url : siteUrl,
    telephone: entity.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: entity.address.street,
      addressLocality: entity.address.city,
      addressRegion: entity.address.region,
      postalCode: entity.address.postalCode,
      addressCountry: entity.address.country,
    },
    parentOrganization: { "@id": orgId },
  };

  if (isPrimary) {
    base.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "06:00",
      closes: "18:00",
    };
    base.email = brand.email;
    base.image = ogImageUrl;
    base.logo = `${siteUrl}/icon.png`;
    base.hasMap = brand.placesUrl;
    base.founder = { "@type": "Person", name: "Tammy Utt" };
    base.sameAs = [brand.facebookUrl, brand.placesUrl];
    base.description =
      "Licensed child day center in Hillsville, Carroll County, Virginia: daycare, preschool, Pre-K, before and after school care and summer camp for children from birth through 12 years, open Monday–Friday 6 AM–6 PM.";
    base.areaServed = [
      { "@type": "City", name: "Hillsville", containedInPlace: { "@type": "State", name: "Virginia" } },
      { "@type": "AdministrativeArea", name: "Carroll County, Virginia" },
      { "@type": "State", name: "Virginia" },
    ];
    if (!isTodo(clientFacts.geoLatitude) && !isTodo(clientFacts.geoLongitude)) {
      base.geo = {
        "@type": "GeoCoordinates",
        latitude: clientFacts.geoLatitude,
        longitude: clientFacts.geoLongitude,
      };
    }
    if (!isTodo(clientFacts.licenseNumber)) {
      base.identifier = clientFacts.licenseNumber;
      base.hasCredential = {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Virginia child care license",
        identifier: clientFacts.licenseNumber,
      };
    }
    if (!isTodo(clientFacts.priceRange)) base.priceRange = clientFacts.priceRange;
    if (!isTodo(clientFacts.paymentAccepted))
      base.paymentAccepted = clientFacts.paymentAccepted;
    base.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Child care programs in Hillsville, Virginia",
      itemListElement: programs.map(programService),
    };
  }

  return omitTodo(base);
}

export async function buildPageGraph(options: {
  path: string;
  title: string;
  description: string;
  breadcrumbName?: string;
  breadcrumbParent?: { name: string; path: string };
  pageType?: "WebPage" | "ContactPage" | "AboutPage";
  faq?: { question: string; answer: string }[];
}) {
  const { path, title, description, breadcrumbName, breadcrumbParent, faq, pageType = "WebPage" } = options;
  const pageUrl = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  const pageId = `${pageUrl}#webpage`;
  const modified = lastModifiedForPath(path);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: brand.name,
      publisher: { "@id": orgId },
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: brand.name,
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      sameAs: [brand.facebookUrl, brand.placesUrl],
    },
    childCareEntity(businessId, brand, true),
    childCareEntity(sisterId, sisterLocation, false),
    omitTodo({
      "@type": pageType,
      "@id": pageId,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
      dateModified: modified,
      inLanguage: "en-US",
    }),
  ];

  if (breadcrumbName) {
    const crumbs: Record<string, unknown>[] = [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    ];
    if (breadcrumbParent) {
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: breadcrumbParent.name,
        item: `${siteUrl}${breadcrumbParent.path}`,
      });
      crumbs.push({
        "@type": "ListItem",
        position: 3,
        name: breadcrumbName,
        item: pageUrl,
      });
    } else {
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: breadcrumbName,
        item: pageUrl,
      });
    }
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: crumbs,
    });
  }

  if (path === pages.team.path) {
    for (const member of team) {
      const photo = await getImage({
        src: member.image,
        width: 360,
        height: 360,
        format: "webp",
      });
      graph.push({
        "@type": "Person",
        "@id": `${pageUrl}#person-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name: member.name,
        jobTitle: member.role,
        image: new URL(photo.src, siteUrl).href,
        worksFor: { "@id": businessId },
      });
    }
  }

  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faq.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
