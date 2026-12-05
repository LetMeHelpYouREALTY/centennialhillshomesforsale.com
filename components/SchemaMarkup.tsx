import SchemaScript from "@/components/SchemaScript";
import { siteConfig, agentInfo } from "@/lib/site-config";
import { AGENT_PHOTO_PATH } from "@/lib/brand-assets";
import {
  CTA_PHONE_E164,
  AGENT_EMAIL,
  SOCIAL_PROFILES,
} from "@/lib/contact";
import { getPublicSiteUrl } from "@/lib/site-url";

/**
 * Sitewide entity graph for SEO / GEO / AEO.
 * One @id per real-world entity—never duplicate conflicting NAP blobs.
 * Math breakthroughs do not change Google ranking; accurate entities do.
 */
export default function SchemaMarkup() {
  const baseUrl = getPublicSiteUrl().replace(/\/$/, "");
  const logoUrl = `${baseUrl}${AGENT_PHOTO_PATH}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.gbpAddress.full)}`;

  const graph = [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: siteConfig.name,
      alternateName: [
        siteConfig.gbpShortName,
        "Homes by Dr. Jan Duffy",
        "Centennial Hills Real Estate",
      ],
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
        width: 180,
        height: 180,
      },
      image: logoUrl,
      telephone: CTA_PHONE_E164,
      email: AGENT_EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.gbpAddress.street,
        addressLocality: siteConfig.gbpAddress.city,
        addressRegion: siteConfig.gbpAddress.state,
        postalCode: siteConfig.gbpAddress.zip,
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.gbpGeo.latitude,
        longitude: siteConfig.gbpGeo.longitude,
      },
      sameAs: [
        mapsUrl,
        SOCIAL_PROFILES.facebook,
        SOCIAL_PROFILES.instagram,
        SOCIAL_PROFILES.linkedin,
      ],
      parentOrganization: {
        "@type": "Organization",
        "@id": `${baseUrl}/#parent-organization`,
        name: agentInfo.brokerage,
      },
      employee: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: agentInfo.name,
      jobTitle: "REALTOR® — Centennial Hills Real Estate",
      worksFor: { "@id": `${baseUrl}/#organization` },
      url: `${baseUrl}/about`,
      image: logoUrl,
      telephone: CTA_PHONE_E164,
      email: AGENT_EMAIL,
      sameAs: [
        SOCIAL_PROFILES.facebook,
        SOCIAL_PROFILES.instagram,
        SOCIAL_PROFILES.linkedin,
      ],
      knowsAbout: [
        "Centennial Hills",
        "Northwest Las Vegas real estate",
        "ZIP 89144",
        "Centennial Hills Park",
        "Centennial Town Center",
        "Las Vegas real estate",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Real Estate License",
        credentialNumber: agentInfo.license,
        recognizedBy: {
          "@type": "Organization",
          name: "Nevada Real Estate Division",
        },
      },
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${baseUrl}/#agent`,
      name: siteConfig.name,
      url: baseUrl,
      telephone: CTA_PHONE_E164,
      email: AGENT_EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.gbpAddress.street,
        addressLocality: siteConfig.gbpAddress.city,
        addressRegion: siteConfig.gbpAddress.state,
        postalCode: siteConfig.gbpAddress.zip,
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "Place", name: "Centennial Hills" },
        { "@type": "Place", name: "Las Vegas" },
        { "@type": "PostalCode", name: "89144" },
        { "@type": "PostalCode", name: "89149" },
      ],
      employee: { "@id": `${baseUrl}/#person` },
      parentOrganization: { "@id": `${baseUrl}/#parent-organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: siteConfig.name,
      url: baseUrl,
      publisher: { "@id": `${baseUrl}/#organization` },
      about: { "@id": `${baseUrl}/#community` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${baseUrl}/listings?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Place",
      "@id": `${baseUrl}/#community`,
      name: siteConfig.hyperlocal.primaryEntity,
      description:
        "Northwest Las Vegas Centennial Hills corridor. GBP pin at 1490 Center Crossing Rd (ZIP 89144); listing inventory often clusters in 89149, 89131, and 89143. Confirm street ZIP on live MLS—not a Sun City Summerlin golf campus.",
      url: `${baseUrl}/neighborhoods/centennial-hills`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Las Vegas",
        addressRegion: "NV",
        postalCode: siteConfig.hyperlocal.primaryZip,
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.gbpGeo.latitude,
        longitude: siteConfig.gbpGeo.longitude,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${baseUrl}/#webpage`,
      url: `${baseUrl}/`,
      name: siteConfig.brandLine,
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: [
        { "@id": `${baseUrl}/#community` },
        { "@id": `${baseUrl}/#organization` },
      ],
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: logoUrl,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["[data-aeo-answer]", "h1"],
      },
    },
  ];

  return (
    <SchemaScript
      id="entity-graph-schema"
      schema={{
        "@context": "https://schema.org",
        "@graph": graph,
      }}
    />
  );
}
