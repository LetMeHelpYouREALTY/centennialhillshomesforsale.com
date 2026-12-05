// Site Configuration — Centennial Hills Real Estate | Homes by Dr. Jan Duffy
// GBP NAP must match: 1490 Center Crossing Rd, Las Vegas, NV 89144

import {
  formatUsd,
  LISTING_MEDIANS_USD,
  MARKET_SNAPSHOT_AS_OF,
} from "./market-snapshots";
import { CTA_PHONE, AGENT_EMAIL } from "./contact";

type HyperlocalProof = { label: string; detail: string };

type HyperlocalConfig = {
  primaryEntity: string;
  primaryZip: string;
  niche: string;
  domainPurpose: string;
  uniqueProofs: HyperlocalProof[];
};

const defaultHyperlocal: HyperlocalConfig = {
  primaryEntity: "Centennial Hills",
  primaryZip: "89144",
  niche: "Northwest Las Vegas Centennial Hills real estate",
  domainPurpose:
    "Buyer and seller representation for Centennial Hills Real Estate | Homes by Dr. Jan Duffy—GBP at 1490 Center Crossing Rd, Las Vegas, NV 89144—not a Sun City Summerlin or generic valley clone.",
  uniqueProofs: [
    {
      label: "Verified GBP on Center Crossing Rd",
      detail:
        "Google Business Profile name Centennial Hills Real Estate | Homes by Dr. Jan Duffy is Verified at 1490 Center Crossing Rd, Las Vegas, NV 89144 (business.google.com n/6083910225692755965).",
    },
    {
      label: "Center Crossing retail loop—not a Del Webb campus",
      detail:
        "Everyday trips from this pin lean on Downtown Summerlin and Boca Park pads near Center Crossing Rd. That is open retail, not Sun City Summerlin golf or rec campuses.",
    },
    {
      label: "Northwest listing ZIPs vs 89144 GBP pin",
      detail:
        "Centennial Hills inventory commonly lists in 89149, 89131, and 89143. This practice’s Google pin sits in ZIP 89144 on Center Crossing Rd—confirm the street ZIP on every MLS sheet.",
    },
    {
      label: "Centennial Town Center + Centennial Hills Park",
      detail:
        "Northwest buyers name Centennial Town Center (Target, Costco, Home Depot pads) and Centennial Hills Park for daily use—public park and retail access, not a private golf-membership pitch.",
    },
    {
      label: "Dr. Jan Duffy on this domain",
      detail: `Homes by Dr. Jan Duffy on centennialhillshomesforsale.com—call ${CTA_PHONE} or email ${AGENT_EMAIL}. Brokerage name and license appear in the footer only.`,
    },
  ],
};

function parseHyperlocalEnvJson(
  raw: string | undefined,
): Partial<HyperlocalConfig> | null {
  if (!raw?.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<HyperlocalConfig>;
    if (parsed.uniqueProofs && !Array.isArray(parsed.uniqueProofs)) {
      return { ...parsed, uniqueProofs: undefined };
    }
    return parsed;
  } catch {
    return null;
  }
}

function resolveHyperlocalConfig(): HyperlocalConfig {
  const fromJson = parseHyperlocalEnvJson(
    process.env.NEXT_PUBLIC_HYPERLOCAL_CONFIG,
  );
  return {
    primaryEntity:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY?.trim() ||
      fromJson?.primaryEntity ||
      defaultHyperlocal.primaryEntity,
    primaryZip:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ZIP?.trim() ||
      fromJson?.primaryZip ||
      defaultHyperlocal.primaryZip,
    niche:
      process.env.NEXT_PUBLIC_HYPERLOCAL_NICHE?.trim() ||
      fromJson?.niche ||
      defaultHyperlocal.niche,
    domainPurpose: fromJson?.domainPurpose || defaultHyperlocal.domainPurpose,
    uniqueProofs: fromJson?.uniqueProofs?.length
      ? fromJson.uniqueProofs
      : defaultHyperlocal.uniqueProofs,
  };
}

export const siteConfig = {
  name: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
  fullName: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
  tagline: "Centennial Hills homes with Dr. Jan Duffy",
  /** Full brand line for titles and OG — matches verified GBP name */
  brandLine: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
  brandName: "Centennial Hills Real Estate",
  shortName: "Centennial Hills Real Estate",
  gbpShortName: "Centennial Hills Real Estate",
  domain:
    process.env.NEXT_PUBLIC_SITE_DOMAIN?.trim() ||
    "centennialhillshomesforsale.com",
  url: "https://www.centennialhillshomesforsale.com",
  description: `Centennial Hills Real Estate | Homes by Dr. Jan Duffy — northwest Las Vegas homes near Center Crossing Rd (ZIP 89144 GBP) and Centennial Hills listing ZIPs. Call ${CTA_PHONE} or email ${AGENT_EMAIL}.`,
  /** Verified GBP street — brokerage disclosure stays footer-only */
  gbpAddress: {
    street: "1490 Center Crossing Rd",
    city: "Las Vegas",
    state: "NV",
    zip: "89144",
    full: "1490 Center Crossing Rd, Las Vegas, NV 89144",
  },
  gbpGeo: {
    latitude: 36.1618,
    longitude: -115.2875,
  },
  gbpCid: "6083910225692755965",
  gbpFid: "50453172501295519",
  /**
   * Domain-native identity for hyperlocal uniqueness.
   * Override via Vercel env: NEXT_PUBLIC_HYPERLOCAL_* / NEXT_PUBLIC_HYPERLOCAL_CONFIG.
   * Proofs must be WRONG on other Duffy domains—do not copy wholesale.
   */
  hyperlocal: resolveHyperlocalConfig(),
};

export type { HyperlocalConfig, HyperlocalProof };

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  phone: "(702) 222-1964",
  phoneFormatted: "(702) 222-1964",
  phoneTel: "tel:+17022221964",
  email: "homes@heyberkshire.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Berkshire Hathaway HomeServices Nevada Properties",
  address: {
    street: "9406 W Lake Mead Blvd, Suite 100",
    city: "Las Vegas",
    state: "NV",
    zip: "89134",
    full: "9406 W Lake Mead Blvd, Suite 100, Las Vegas, NV 89134",
  },
  coordinates: {
    lat: 36.1893,
    lng: -115.2821,
  },
  phone: "(702) 222-1964",
  phoneTel: "tel:+17022221964",
};

// Market Statistics (listing medians, not a CMA)
export const marketStats = {
  lastUpdated: MARKET_SNAPSHOT_AS_OF,
  lasVegas: {
    medianPrice: LISTING_MEDIANS_USD.lasVegas,
    medianPriceFormatted: formatUsd(LISTING_MEDIANS_USD.lasVegas),
    yearOverYearChange: "UNKNOWN — ask for a live pull",
    daysOnMarket: "UNKNOWN — ask for a live pull",
    activeListings: "UNKNOWN — ask for a live pull",
    closedSales: "UNKNOWN — ask for a live pull",
    inventoryMonths: "UNKNOWN — ask for a live pull",
  },
  henderson: {
    medianPrice: LISTING_MEDIANS_USD.hendersonListing,
    medianPriceFormatted: formatUsd(LISTING_MEDIANS_USD.hendersonListing),
    soldMedian: LISTING_MEDIANS_USD.hendersonSold,
    soldMedianFormatted: formatUsd(LISTING_MEDIANS_USD.hendersonSold),
    yearOverYearChange: "UNKNOWN — ask for a live pull",
    daysOnMarket: "UNKNOWN — ask for a live pull",
    activeListings: "UNKNOWN — ask for a live pull",
  },
  summerlin: {
    medianPrice: LISTING_MEDIANS_USD.summerlinNorth,
    medianPriceFormatted: formatUsd(LISTING_MEDIANS_USD.summerlinNorth),
    yearOverYearChange: "UNKNOWN — ask for a live pull",
    daysOnMarket: "UNKNOWN — ask for a live pull",
    luxuryMedian: LISTING_MEDIANS_USD.summerlinWest,
    luxuryMedianFormatted: formatUsd(LISTING_MEDIANS_USD.summerlinWest),
  },
  luxury: {
    medianPrice: LISTING_MEDIANS_USD.southernHighlands,
    medianPriceFormatted: formatUsd(LISTING_MEDIANS_USD.southernHighlands),
    activeListings: "UNKNOWN — ask for a live pull",
    daysOnMarket: "UNKNOWN — ask for a live pull",
    pricePerSqFt: "UNKNOWN — ask for a live pull",
  },
};

// Public years of practice only. Do not publish volume, rating, or review
// counts without a live GBP or brokerage pull.
export const agentStats = {
  servingSince: 2008,
};

// Value Propositions
export const valuePropositions = {
  main: "Berkshire Hathaway HomeServices Nevada Properties is a franchise brokerage. You get a written plan, a global referral network, and one agent of record — Dr. Jan Duffy — not a Buffett slogan.",
  trust:
    "Berkshire Hathaway HomeServices is backed by Berkshire Hathaway Inc. You get a global referral network, listing marketing in writing, and documented ethics standards.",
  expertise:
    "Serving Las Vegas since 2008. One agent of record, live MLS, and a written plan — not a brand slogan.",
};

// Neighborhoods served
export const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Master-planned community with parks, trails, and Red Rock Canyon access",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.summerlinNorth),
    highlights: [
      "Red Rock views",
      "Trail network",
      "Downtown Summerlin",
      "Village ZIPs",
    ],
  },
  {
    name: "Henderson",
    slug: "henderson",
    description:
      "Nevada's second-largest city with parks, trails, and master-planned villages",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.hendersonListing),
    highlights: [
      "Parks and trails",
      "Lake Las Vegas",
      "Green Valley",
      "Master-planned villages",
    ],
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "1980s–90s Henderson streets with mature landscaping",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.greenValleySouth),
    highlights: ["Golf courses", "Walking trails", "Shopping", "Parks"],
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Guard-gated custom community in Summerlin",
    medianPrice: "Ask CMA",
    highlights: [
      "Custom estates",
      "Architectural controls",
      "View lots",
      "Gated access",
    ],
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned luxury community with golf-course lots",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.southernHighlands),
    highlights: [
      "Golf community",
      "Guard-gated",
      "Mountain views",
      "Luxury amenities",
    ],
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Newer production inventory and employment-center access",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.northLasVegas),
    highlights: [
      "New construction",
      "Production inventory",
      "Employment-center access",
      "Parks and recreation",
    ],
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer master-planned community in northwest Las Vegas",
    medianPrice: "Ask CMA",
    highlights: [
      "New homes",
      "Mountain views",
      "Modern amenities",
      "Skye Center recreation",
    ],
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description: "Northwest Las Vegas community with mountain proximity",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.centennialHills),
    highlights: ["Mountain access", "Parks", "Shopping", "Town Center"],
  },
  {
    name: "89138 Summerlin West",
    slug: "89138",
    description:
      "Summerlin West ZIP — Reverence and later Howard Hughes villages",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.summerlinWest),
    highlights: ["89138", "Reverence", "Newer vintage", "Red Rock access"],
  },
  {
    name: "Siena",
    slug: "siena",
    description:
      "Guard-gated 55+ HOPA campus in Summerlin South. Confirm HOA and occupancy on resale docs",
    medianPrice: "Ask CMA",
    highlights: ["55+ HOPA", "Summerlin South", "Guard-gated", "Live CMA"],
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with resort-style living",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.inspirada),
    highlights: [
      "Resort pools",
      "Walking trails",
      "New construction",
      "Aventura Park",
    ],
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas master-planned community",
    medianPrice: formatUsd(LISTING_MEDIANS_USD.mountainsEdge),
    highlights: ["Mountain views", "Parks", "Growing area", "I-215 access"],
  },
];

// Services offered
export const services = [
  {
    name: "Home Buying",
    slug: "buyers",
    description:
      "Written buyer-broker agreement, MLS search, and a closing timeline",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description:
      "Comps-based pricing, listing marketing, and a written listing agreement",
    icon: "TrendingUp",
  },
  {
    name: "Luxury Homes",
    slug: "luxury-homes",
    description:
      "Listed homes from $1.5M+ in Summerlin, The Ridges, and MacDonald Highlands",
    icon: "Star",
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description:
      "Buyer-broker agreement for new-home purchases. Builder credits go on the contract",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Strategic consulting for rental and investment opportunities",
    icon: "DollarSign",
  },
  {
    name: "Relocation",
    slug: "relocation",
    description: "Comprehensive relocation assistance for moves to Las Vegas",
    icon: "Truck",
  },
  {
    name: "Home Valuation",
    slug: "home-valuation",
    description: "CMA from recent GLVAR comps. Request one at /home-valuation",
    icon: "Calculator",
  },
  {
    name: "Market Analysis",
    slug: "market-report",
    description: "In-depth Las Vegas real estate market insights",
    icon: "BarChart",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  market: `"The Las Vegas market moves by village and by week. I will not invent a 20-offer headline. Buyers get a live CMA and a written offer plan."`,
  buyers: `"My job isn't just to show you houses—it's to make sure you don't overpay, that you understand what you're buying, and that you're protected through every step of the transaction."`,
  sellers: `"Pricing your home to the comps from day one is the single most important listing decision. Overpriced homes sit, and every extra day on market costs carrying cost and buyer leverage."`,
  luxury: `"Luxury here means listed homes from $1.5M+ in Summerlin, The Ridges, and MacDonald Highlands. I write a buyer-broker or listing agreement and pull recent GLVAR comps. Call (702) 222-1964 or email homes@heyberkshire.com."`,
  investment: `"Cap rate, HOA, and insurance are on the worksheet. I will not rank Las Vegas rental yields against the country from this page."`,
  relocation: `"Moving to a new city is stressful enough. I handle neighborhood tours, commute timing, contractor referrals, and a written buy-sell calendar so you can focus on the move."`,
  newConstruction: `"Builders have sales agents who work for them, not you. Register me before the first model-home visit. Compensation is in the written buyer agreement — it is not 'free' as a slogan."`,
  valueProposition: `"When clients ask why they should choose a Berkshire Hathaway HomeServices agent, I tell them: you're not just getting me—you're getting the BHHS referral network, listing marketing in writing, and a brand with documented ethics standards."`,
};

// Common FAQs
export const commonFAQs = {
  general: [
    {
      question: "Why should I choose a Berkshire Hathaway HomeServices agent?",
      answer:
        "Berkshire Hathaway HomeServices is backed by Berkshire Hathaway Inc. You get a global referral network, listing marketing in writing, and documented ethics standards. Compensation is disclosed before you sign.",
    },
    {
      question:
        "What areas does Berkshire Hathaway HomeServices Nevada Properties cover?",
      answer:
        "BHHS Nevada Properties serves Las Vegas, Henderson, North Las Vegas, and Clark County, including Centennial Hills, Summerlin (89138 and 89144), The Ridges, Skye Canyon, Southern Highlands, Green Valley, and 55+ campuses such as Siena and Trilogy.",
    },
    {
      question: "How do Berkshire Hathaway HomeServices agents get paid?",
      answer:
        "Commission structures are negotiable and written before work starts. After the 2024 NAR practice changes, buyer-broker compensation is no longer an automatic MLS offer. I walk through how I am paid before you sign a buyer agreement.",
    },
    {
      question: "What is Dr. Jan Duffy's experience in Las Vegas real estate?",
      answer:
        "I have served Las Vegas since 2008. My practice spans residential, luxury, investment, and new construction properties throughout Southern Nevada.",
    },
  ],
  buying: [
    {
      question: "How long does the home buying process take in Las Vegas?",
      answer:
        "Escrow length is set in the purchase contract, often 30–45 days for financed purchases. Cash and new construction can close on a different timeline. I put the dates in writing; I do not promise a 7-day close.",
    },
    {
      question: "Do I need a pre-approval before looking at homes?",
      answer:
        "Yes. A pre-approval letter shows sellers a budget range. I can introduce Clark County lenders. Rates and programs are UNKNOWN until the lender quotes them.",
    },
    {
      question: "How much do I need for a down payment?",
      answer:
        "Down payments vary by loan type: FHA 3.5%, conventional typically 3–20%, VA 0% when eligible. Nevada down-payment assistance exists for some first-time buyers. I can introduce Clark County lenders. Rates and USDA eligibility are UNKNOWN until the lender quotes them.",
    },
  ],
  selling: [
    {
      question: "What is my home worth in today's Las Vegas market?",
      answer:
        "Home values depend on location, condition, size, and recent comparable sales. I provide a CMA from current MLS comps. Listing is a separate agreement. Serving Las Vegas since 2008.",
    },
    {
      question: "How long will it take to sell my home?",
      answer:
        "Days on market move weekly by ZIP and price band. I will not quote a valley-wide average as if it were your street. Ask for a live MLS pull before you price or bid.",
    },
    {
      question: "What do I need to do to prepare my home for sale?",
      answer:
        "Dr. Jan walks the house and writes a preparation checklist. Decluttering, minor repairs, fresh paint, and professional photography are the usual first items — not a guaranteed return.",
    },
  ],
};
