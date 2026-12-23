"use client";

import { Journey } from "./Journey";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";

export function About() {
  const { data } = usePortfolio();

  return (
    <>
      <Section id="about" title="About me" isSplit>
        <div className="voice grid max-w-[60ch] gap-4 text-lg md:text-xl">
          {data.about.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Journey />
    </>
  );
}
