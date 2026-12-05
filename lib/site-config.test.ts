import { describe, expect, it } from "vitest";
import {
  commonFAQs,
  expertQuotes,
  neighborhoods,
  services,
  siteConfig,
  valuePropositions,
} from "./site-config";
import { defaultFaqs } from "./default-faqs";

describe("site copy does not sell ranking slogans", () => {
  const blob = JSON.stringify({
    services,
    commonFAQs,
    expertQuotes,
    defaultFaqs,
    valuePropositions,
  });

  it("does not advertise free buyer representation or expert ranking", () => {
    expect(blob).not.toMatch(/Free buyer representation/i);
    expect(blob).not.toMatch(/Expert guidance/i);
    expect(blob).not.toMatch(/trusted local lenders/i);
    expect(blob).not.toMatch(/We specialize/i);
    expect(blob).not.toMatch(/flawless execution/i);
    expect(blob).not.toMatch(/deep local market knowledge/i);
    expect(blob).not.toMatch(/resources of a global brand/i);
    expect(blob).not.toMatch(/no-obligation/i);
    expect(blob).not.toMatch(/highest-ROI/i);
    expect(JSON.stringify(neighborhoods)).not.toMatch(/150\+ parks/i);
    expect(JSON.stringify(neighborhoods)).not.toMatch(/Established Henderson/i);
    expect(JSON.stringify(defaultFaqs)).toContain("89138");
    expect(JSON.stringify(defaultFaqs)).toContain("Siena");
    expect(JSON.stringify(defaultFaqs)).toContain("homes@heyberkshire.com");
    expect(JSON.stringify(commonFAQs)).toContain("89138");
    expect(JSON.stringify(commonFAQs)).toContain("Siena");
    expect(JSON.stringify(commonFAQs)).toContain("how I am paid");
    expect(JSON.stringify(commonFAQs)).not.toMatch(/how she is paid/);
    expect(JSON.stringify(commonFAQs)).toContain(
      "I can introduce Clark County lenders",
    );
    expect(JSON.stringify(commonFAQs)).toContain("My practice spans");
    expect(JSON.stringify(commonFAQs)).not.toMatch(/Her practice spans/);
  });
});

describe("hyperlocal uniqueness for Centennial Hills", () => {
  it("ships ≥5 Centennial Hills / 89144 proofs (not Sun City golf copy)", () => {
    expect(siteConfig.hyperlocal.primaryEntity).toBe("Centennial Hills");
    expect(siteConfig.hyperlocal.primaryZip).toBe("89144");
    expect(siteConfig.hyperlocal.uniqueProofs.length).toBeGreaterThanOrEqual(5);
    expect(siteConfig.gbpAddress.full).toContain("1490 Center Crossing Rd");
    expect(siteConfig.name).toContain("Centennial Hills Real Estate");
    const proofs = JSON.stringify(siteConfig.hyperlocal.uniqueProofs);
    expect(proofs).toMatch(/Center Crossing/i);
    expect(proofs).toMatch(/Centennial Town Center|Centennial Hills Park/i);
    expect(proofs).not.toMatch(/Mountain Shadows|Highland Falls|Eagle Crest/i);
    expect(proofs).not.toMatch(/702-500-1942|7025001942/);
  });
});
