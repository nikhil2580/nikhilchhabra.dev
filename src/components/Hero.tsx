"use client";

import { resumeUrl } from "@/lib/resume";
import { FailoverFigure } from "./FailoverFigure";
import { ModeToggle } from "./ModeToggle";
import { usePortfolio } from "./PortfolioProvider";

/** Keeps words like "high-availability" on one line. U+2060 is an invisible character that forbids a break. */
const withoutHyphenBreaks = (text: string) => text.replaceAll("-", "-\u2060");

export function Hero() {
  const { data, openCase, openContact } = usePortfolio();
  const { profile, metrics } = data;

  return (
    <>
      <section id="top" aria-label="Introduction" className="wrap grid items-start gap-x-14 gap-y-12 pt-8 pb-14 lg:grid-cols-[1.08fr_1fr] lg:pt-12 lg:pb-20">
        <div>
          <h1 className="text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">{withoutHyphenBreaks(profile.headline)}</h1>
          <p className="voice mt-6 max-w-[58ch] text-lg text-muted">{profile.positioning}</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href="#work" className="btn">
              Case studies
            </a>
            <a href={resumeUrl(profile)} download className="btn btn-quiet">
              Download résumé
            </a>
            <button type="button" onClick={openContact} className="btn btn-quiet">
              Contact
            </button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="max-w-[24ch] text-muted">Who's reading? The whole page adjusts to suit.</p>
            <ModeToggle large />
          </div>
        </div>
        <FailoverFigure />
      </section>

      <section aria-label="Impact" className="bg-band text-on-band">
        <ul className="wrap grid grid-cols-2 gap-x-6 py-3 max-sm:deep:grid-cols-1 lg:grid-cols-4 lg:gap-x-8 lg:py-5">
          {metrics.map(({ value, label, how, caseId }) => (
            <li key={value + label} className="py-4 lg:py-5">
              <p className="text-[1.625rem] font-bold tracking-tight sm:text-4xl lg:text-[2.625rem]">{value}</p>
              <p className="mt-1 text-[0.9375rem] text-on-band-muted sm:text-base">{label}</p>
              <p className="voice mt-3 hidden deep:block">{how}</p>
              <button
                type="button"
                onClick={() => openCase(caseId)}
                aria-label={`See how: ${value} ${label}`}
                className="mt-3 text-sm font-semibold underline decoration-on-band-muted underline-offset-4 hover:decoration-on-band"
              >
                See how
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
