import type { APIRoute } from "astro";
import { programPages } from "../data/programPages";
import {
  brand,
  holidayClosuresText,
  participatingPrograms,
  programs,
  sisterLocation,
  siteUrl,
  team,
  volunteerProgram,
  weatherClosings,
} from "../data/site";

export const GET: APIRoute = () => {
  const programLines = programs
    .map(p => `- **${p.title}** (${p.age}): ${p.summary}`)
    .join("\n");
  const mealLines = participatingPrograms
    .map(p => `- **${p.title}**: ${p.description}`)
    .join("\n");
  const leadershipLines = team.map(m => `- ${m.name}: ${m.role}`).join("\n");

  const body = `# ${brand.name}

> Licensed child day center (daycare, preschool, Pre-K, before and after school care, summer camp) in Hillsville, Carroll County, Virginia, for children from birth through 12 years. Open Monday–Friday, 6 AM–6 PM, at 564 Industrial Park Drive.

## Summary
${brand.name} provides early learning and childcare for children from birth through 12 years at ${brand.address.street}, ${brand.address.city}, ${brand.address.region} ${brand.address.postalCode}. Phone: ${brand.phone}. Email: ${brand.email}.

## Area served
Hillsville and Carroll County, Virginia.

## Hours
Monday–Friday, 6:00 AM – 6:00 PM.

## Closures
Closed on 10 holidays: ${holidayClosuresText}. Weather closings: the center's Facebook page, WDBJ7 (${weatherClosings[0].url}) or WSLS 10 (${weatherClosings[1].url}), or call the office at ${brand.phone}.

## Programs
${programLines}

## Teen Volunteers (${volunteerProgram.age})
${volunteerProgram.description}

## Meals and nutrition
${mealLines}

## How to enroll
1. Book a tour: call ${brand.phone} or email ${brand.email}. Details: ${siteUrl}/enroll#tour
2. Register online through Procare: ${brand.registrationUrl}
3. Prepare: birth certificate copy, immunization / well-child visit copy, school entrance health form, medication consent form, registration fee.

## Leadership
${leadershipLines}

## Key URLs
- Home: ${siteUrl}/
- Programs: ${siteUrl}/programs
${programPages.map(p => `- ${p.breadcrumbName}: ${siteUrl}${p.path}`).join("\n")}
- Curriculum: ${siteUrl}/curriculum
- Enroll and tours: ${siteUrl}/enroll
- Team: ${siteUrl}/our-team

## Contact
- Phone: ${brand.phone}
- Email: ${brand.email}
- Google Maps: ${brand.placesUrl}
- Facebook: ${brand.facebookUrl}

## Sister center (separate business)
${sisterLocation.name}, ${sisterLocation.address.street}, ${sisterLocation.address.city}, ${sisterLocation.address.region} ${sisterLocation.address.postalCode}. ${sisterLocation.url}
`;

  return new Response(body.trim() + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
