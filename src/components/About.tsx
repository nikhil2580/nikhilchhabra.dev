"use client";

import { Journey } from "./Journey";
import { usePortfolio } from "./PortfolioProvider";

export function About() {
  const { portrait, summary } = usePortfolio().data.about;

  return (
    <>
      <section id="about" aria-labelledby="about-title">
        <div className="wrap grid items-center gap-x-10 gap-y-8 py-12 md:py-20 md:has-[img]:grid-cols-[minmax(0,20rem)_1fr] lg:gap-x-16 lg:py-24 lg:has-[img]:grid-cols-[minmax(0,26rem)_1fr]">
          {portrait && (
            <img
              src={portrait.image.src}
              width={portrait.image.width}
              height={portrait.image.height}
              alt={portrait.alt}
              loading="lazy"
              className="mx-auto w-full max-w-104"
            />
          )}
          <div>
            <h2 id="about-title" className="text-3xl md:text-[2.75rem]">
              About me
            </h2>
            <div className="mt-5 grid max-w-[56ch] gap-4 text-lg md:mt-7 md:text-xl">
              {summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Journey />
    </>
  );
}
