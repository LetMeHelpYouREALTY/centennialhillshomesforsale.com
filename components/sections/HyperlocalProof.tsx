import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { CTA_PHONE, CTA_TEL, TEXT_LINK_CLASS } from "@/lib/contact";

/**
 * Domain-native proofs that should not appear on other Duffy sites.
 */
export default function HyperlocalProofSection() {
  const { hyperlocal } = siteConfig;

  return (
    <section
      className="bg-slate-50 py-12 md:py-16"
      id="hyperlocal-proof"
      aria-labelledby="hyperlocal-proof-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-700">
            Why this site exists
          </p>
          <h2
            id="hyperlocal-proof-heading"
            className="mb-3 text-2xl font-bold text-slate-900 md:text-3xl"
          >
            {hyperlocal.primaryEntity} only—ZIP {hyperlocal.primaryZip} GBP
          </h2>
          <p data-aeo-answer className="leading-relaxed text-slate-700">
            {hyperlocal.domainPurpose} Dr. Jan Duffy focuses here on{" "}
            {hyperlocal.niche}. Call{" "}
            <a href={CTA_TEL} className={TEXT_LINK_CLASS}>
              {CTA_PHONE}
            </a>{" "}
            for live MLS matches near Center Crossing Rd and the Centennial
            Hills corridor.
          </p>
        </div>

        <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {hyperlocal.uniqueProofs.map((proof) => (
            <li
              key={proof.label}
              className="border border-slate-200 bg-white p-5 md:p-6"
            >
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                {proof.label}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 md:text-base">
                {proof.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/neighborhoods/centennial-hills"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-blue-600 px-6 py-3 font-semibold text-white no-underline hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Centennial Hills neighborhood guide
          </Link>
          <Link
            href="/listings"
            className="inline-flex min-h-11 items-center justify-center rounded-md border-2 border-slate-900 px-6 py-3 font-semibold text-slate-900 no-underline hover:bg-slate-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Browse live listings
          </Link>
        </div>
      </div>
    </section>
  );
}
