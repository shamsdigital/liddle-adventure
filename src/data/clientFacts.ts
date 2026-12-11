/** Client-pending facts. Never render TODO strings in public output — use isTodo() and omit/hide. */

export const TODO_PREFIX = "TODO_CLIENT_";

export function isTodo(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(TODO_PREFIX);
}

export const clientFacts = {
  licenseNumber: "TODO_CLIENT_LICENSE_NUMBER",
  foundingYear: "TODO_CLIENT_FOUNDING_YEAR",
  officialHoursConfirmed: true as const, // client confirmed 2026-10-14
  hoursNote: "Mon–Fri 06:00–18:00 (confirmed by client 2026-10-14)",
  summerCampHours: "TODO_CLIENT_SUMMER_HOURS",
  partTimeOrDropIn: "TODO_CLIENT_PART_TIME",
  weatherClosingsUrl: "https://www.wdbj7.com/weather/closings/", // also in site.ts weatherClosings (with WSLS 10)
  schoolCalendarUrl: "TODO_CLIENT_SCHOOL_CALENDAR_URL",
  primaryContactAction: "tour" as const, // client: parents should book a tour first
  tourRequestEmail: "liddleadventuresla@gmail.com",
  teacherChildRatios: "TODO_CLIENT_RATIOS",
  classSizes: "TODO_CLIENT_CLASS_SIZES",
  tuition: "TODO_CLIENT_TUITION",
  subsidyAccepted: false as const, // client: no (do not mention on site)
  virginiaQuality: false as const, // client: no (do not mention on site)
  mealsDetail: "TODO_CLIENT_MEALS_DETAIL",
  waitlistTourProcess: "TODO_CLIENT_WAITLIST_TOUR",
  serviceArea: "TODO_CLIENT_SERVICE_AREA",
  geoLatitude: "TODO_CLIENT_GEO_LAT",
  geoLongitude: "TODO_CLIENT_GEO_LNG",
  priceRange: "TODO_CLIENT_PRICE_RANGE",
  paymentAccepted: "TODO_CLIENT_PAYMENT_ACCEPTED",
  gbpReviewUrl: "TODO_CLIENT_GBP_REVIEW_URL",
  gbpShareUrl: "https://share.google/y99TKYS9l8ubZqJWf",
  vectorLogoAvailable: "TODO_CLIENT_VECTOR_LOGO",
  aiTrainingPolicy: "TODO_CLIENT_AI_TRAINING_POLICY",
  umamiDecision: "TODO_CLIENT_UMAMI_DECISION",
  socialUrlsBeyondFacebook: [] as string[], // client: Facebook only
  otherListings: [] as string[], // client: none
  publicGa4Id: "TODO_CLIENT_GA4_ID",
  publicGscVerification: "TODO_CLIENT_GSC_VERIFICATION",
  publicBingVerification: "TODO_CLIENT_BING_VERIFICATION",
  reviewQuotesAllowed: true as const, // client: yes, approved quotes only
  testimonials: "TODO_CLIENT_TESTIMONIALS", // pick approved Google/Facebook reviews
  staffCredentialsDetail: "TODO_CLIENT_STAFF_CREDENTIALS",
  teamPhotoConsent: true as const, // client: leadership team only, current bios approved
} as const;

export type ClientFacts = typeof clientFacts;
