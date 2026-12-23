"use client";

import { useReadingMode } from "@/lib/preferences";
import { DecisionView } from "./DecisionView";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
import { Slot } from "./Slot";

export function TradeOffs() {
  const { data, openCase } = usePortfolio();
  const mode = useReadingMode();
  const decisions = data.caseStudies.flatMap((caseStudy) => caseStudy.decisions.map((decision) => ({ caseStudy, decision })));

  return (
    <Section
      id="decisions"
      title="How I decide"
      intro="Every option gives something and costs something. Open one and flip it to see what would have changed my mind."
      isPanel
    >
      <ul className="grid gap-2">
        {decisions.map(({ caseStudy, decision }, index) => (
          <li key={`${caseStudy.id}-${index}`}>
            {/* The key resets which ones are open when the reading mode changes. */}
            <details key={mode} open={mode === "deep" && index === 0} className="group bg-ground">
              <summary className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 p-5 sm:px-7">
                <h3 className="text-lg leading-snug sm:text-xl">
                  <Slot>{decision.question}</Slot>
                </h3>
                <span className="row-span-2">
                  <Chevron />
                </span>
                <span className="text-muted">
                  <Slot>{decision.chosen.name}</Slot>
                </span>
              </summary>
              <div className="px-5 pb-6 sm:px-7">
                <DecisionView decision={decision} />
                <button type="button" onClick={() => openCase(caseStudy.id)} className="text-link mt-4">
                  Read the case study: {caseStudy.title}
                </button>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Chevron() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 5.5l5 5 5-5" />
    </svg>
  );
}
