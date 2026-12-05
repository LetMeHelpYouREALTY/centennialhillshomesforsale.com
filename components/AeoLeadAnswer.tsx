import Link from "next/link";
import { cn } from "@/lib/utils";

type AeoLeadAnswerProps = {
  question: string;
  answer: string;
  reviewedOn?: string;
  nextStepHref?: string;
  nextStepLabel?: string;
  className?: string;
};

/**
 * Answer-first block for AEO / GEO extraction.
 * Lead with a direct 40–80 word answer, then optional next step.
 */
export default function AeoLeadAnswer({
  question,
  answer,
  reviewedOn = "2026-12-05",
  nextStepHref,
  nextStepLabel,
  className,
}: AeoLeadAnswerProps) {
  return (
    <article
      className={cn(
        "rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-6",
        className,
      )}
    >
      <h3 className="mb-3 text-lg font-bold text-slate-900 md:text-xl">
        {question}
      </h3>
      <p
        data-aeo-answer
        className="text-base leading-relaxed text-slate-800 md:text-lg"
      >
        {answer}
      </p>
      <p className="mt-3 text-sm text-slate-600">
        Reviewed {reviewedOn}. Confirm volatile fees, HOA rules, and live MLS
        comps before you rely on them.
      </p>
      {nextStepHref && nextStepLabel ? (
        <Link
          href={nextStepHref}
          className="mt-3 inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-2"
        >
          {nextStepLabel}
        </Link>
      ) : null}
    </article>
  );
}
