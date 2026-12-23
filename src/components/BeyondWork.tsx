"use client";

import { ActivityDrawing, ProjectDrawing } from "./Drawings";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";

export function BeyondWork() {
  const { projects, activities } = usePortfolio().data.beyondWork;

  return (
    <Section id="beyond" title="Beyond work" isPanel>
      <h3 className="text-2xl">Side projects</h3>
      <ul className="mt-5 grid gap-x-6 gap-y-10 md:grid-cols-3">
        {projects.map(({ name, summary, url, drawing }) => (
          <li key={name} className="group relative">
            <div className="rounded-[3px] bg-ground px-5 py-6">
              <ProjectDrawing drawing={drawing} />
            </div>
            <h4 className="mt-4 text-xl font-bold tracking-tight">
              <a href={url} className="underline decoration-line underline-offset-4 group-hover:decoration-current after:absolute after:inset-0">
                {name}
              </a>
            </h4>
            <p className="voice mt-2 text-muted">{summary}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-2xl md:mt-20">Off the clock</h3>
      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {activities.map(({ name, icon }) => (
          <li key={name}>
            <ActivityDrawing icon={icon} />
            <p className="mt-3 text-lg font-semibold">{name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
