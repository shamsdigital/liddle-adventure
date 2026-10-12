/** Client-pending facts. Never render TODO strings in public output — use isTodo() and omit/hide. */

export const TODO_PREFIX = "TODO_CLIENT_";

export function isTodo(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(TODO_PREFIX);
}

export const clientFacts = {
  licenseNumber: "TODO_CLIENT_LICENSE_NUMBER",
  foundingYear: "TODO_CLIENT_FOUNDING_YEAR",
  officialHoursConfirmed: false as const,
  hoursNote: "Mon–Fri 06:00–18:00 (unconfirmed — see OPEN_QUESTIONS C4)",
  teacherChildRatios: "TODO_CLIENT_RATIOS",
  classSizes: "TODO_CLIENT_CLASS_SIZES",
  tuition: "TODO_CLIENT_TUITION",
  subsidyAccepted: "TODO_CLIENT_SUBSIDY",
  mealsDetail: "TODO_CLIENT_MEALS_DETAIL",
  waitlistTourProcess: "TODO_CLIENT_WAITLIST_TOUR",
  serviceArea: "TODO_CLIENT_SERVICE_AREA",
  geoLatitude: "TODO_CLIENT_GEO_LAT",
  geoLongitude: "TODO_CLIENT_GEO_LNG",
  priceRange: "TODO_CLIENT_PRICE_RANGE",
  paymentAccepted: "TODO_CLIENT_PAYMENT_ACCEPTED",
  gbpReviewUrl: "TODO_CLIENT_GBP_REVIEW_URL",
  gbpShareUrl: "https://share.google/y99TKYS9l8ubZqJWf7",
  vectorLogoAvailable: "TODO_CLIENT_VECTOR_LOGO",
  aiTrainingPolicy: "TODO_CLIENT_AI_TRAINING_POLICY",
  umamiDecision: "TODO_CLIENT_UMAMI_DECISION",
  socialUrlsBeyondFacebook: "TODO_CLIENT_SOCIAL_URLS",
  publicGa4Id: "TODO_CLIENT_GA4_ID",
  publicGscVerification: "TODO_CLIENT_GSC_VERIFICATION",
  publicBingVerification: "TODO_CLIENT_BING_VERIFICATION",
  testimonials: "TODO_CLIENT_TESTIMONIALS",
  staffCredentialsDetail: "TODO_CLIENT_STAFF_CREDENTIALS",
} as const;

export type ClientFacts = typeof clientFacts;
