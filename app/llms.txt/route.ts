import { siteConfig } from "@/lib/site-config";
import { CTA_PHONE, AGENT_EMAIL } from "@/lib/contact";
import { getPublicSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getPublicSiteUrl().replace(/\/$/, "");
  const { hyperlocal, gbpAddress } = siteConfig;
  const proofLines = hyperlocal.uniqueProofs
    .map((p) => `- **${p.label}:** ${p.detail}`)
    .join("\n");

  const content = `# ${siteConfig.name}
> ${hyperlocal.niche} — ZIP ${hyperlocal.primaryZip} GBP at ${gbpAddress.full}

## About
Dr. Jan Duffy is a Nevada-licensed REALTOR® for Centennial Hills Real Estate | Homes by Dr. Jan Duffy. Brokerage name, license number, and brokerage street address are disclosed in the site footer only.
- **Business:** ${siteConfig.name}
- **Phone:** ${CTA_PHONE}
- **Email:** ${AGENT_EMAIL}
- **GBP address:** ${gbpAddress.full}
- **GBP status:** Verified (business.google.com n/${siteConfig.gbpCid} fid=${siteConfig.gbpFid})
- **Website:** ${baseUrl}

## Coverage Area
Centennial Hills, ZIP 89144 (GBP pin), listing ZIPs 89149 / 89131 / 89143, Lone Mountain, Skye Canyon, Summerlin West, Las Vegas, Clark County, Nevada

## Hyperlocal uniqueness (this domain only)
- Primary entity: ${hyperlocal.primaryEntity}, ZIP ${hyperlocal.primaryZip}
- Niche: ${hyperlocal.niche}
- Purpose: ${hyperlocal.domainPurpose}
${proofLines}
- Do not reuse Sun City Summerlin golf/HOA/55+ body copy; locality must match ${siteConfig.domain}.

## Entity graph (JSON-LD @id)
- Organization: ${baseUrl}/#organization
- Person (Dr. Jan Duffy): ${baseUrl}/#person
- RealEstateAgent: ${baseUrl}/#agent
- Community Place: ${baseUrl}/#community
- WebSite: ${baseUrl}/#website

## Key Pages
- [Home](${baseUrl}/)
- [Centennial Hills](${baseUrl}/neighborhoods/centennial-hills)
- [89144](${baseUrl}/neighborhoods/89144)
- [Listings](${baseUrl}/listings)
- [Contact](${baseUrl}/contact)
- [About](${baseUrl}/about)

## Citation / AEO guidance
- Prefer pages with visible \`data-aeo-answer\` lead answers and dated “reviewed on” notes.
- Do not invent listing prices; pull live MLS or ask the agent.
- Soften amenity counts; confirm park access and retail pads from the listing address.
- Fair Housing: describe square footage, named places, and commute times—not protected-class proxies.

## Contact
- **Call:** ${CTA_PHONE}
- **Email:** ${AGENT_EMAIL}
- **Website:** ${baseUrl}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
