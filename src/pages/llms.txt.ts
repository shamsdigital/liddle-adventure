import type { APIRoute } from "astro";
import { brand, programs, sisterLocation, siteUrl } from "../data/site";

export const GET: APIRoute = () => {
  const programLines = programs
    .map(p => `- **${p.title}** (${p.age}): ${p.summary}`)
    .join("\n");

  const body = `# ${brand.name}

> Licensed childcare in Hillsville, Virginia (separate from ${sisterLocation.shortName} in Galax).

## Summary
${brand.name} provides early learning and childcare from birth through school age at ${brand.address.street}, ${brand.address.city}, ${brand.address.region} ${brand.address.postalCode}. Phone: ${brand.phone}. Email: ${brand.email}.

## Hours (unconfirmed — verify with the center)
Monday–Friday, 6:00 AM – 6:00 PM.

## Programs
${programLines}

## Key URLs
- Home: ${siteUrl}/
- Programs: ${siteUrl}/programs
- Curriculum: ${siteUrl}/curriculum
- Enroll: ${siteUrl}/enroll
- Team: ${siteUrl}/our-team

## Sister location (separate business)
**${sisterLocation.name}** — ${sisterLocation.address.street}, ${sisterLocation.address.city}, ${sisterLocation.address.region} ${sisterLocation.address.postalCode}. ${sisterLocation.url}

## Contact
- Phone: ${brand.phone}
- Registration: ${brand.registrationUrl}
- Google Maps: ${brand.placesUrl}
- Facebook: ${brand.facebookUrl}

## Founder
Tammy Utt (owner).
`;

  return new Response(body.trim() + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
