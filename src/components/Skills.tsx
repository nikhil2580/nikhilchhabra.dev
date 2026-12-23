"use client";

import type { ReactNode } from "react";
import type { SkillGroup, SkillId, SkillUse } from "@/data/portfolio";
import { keepInPlace } from "@/lib/preferences";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";

export function useSkillNames() {
  const { data } = usePortfolio();
  return new Map(data.skillGroups.flatMap(({ skills }) => skills.map(({ id, label }) => [id, label] as const)));
}

const useOf = (skills: SkillUse[], skill: SkillId) => skills.find(({ id }) => id === skill);

export function Skills() {
  const { data } = usePortfolio();

  return (
    <Section id="skills" title="Skills" intro="Pick one to see where I used it. The case studies above filter to match.">
      <div className="grid gap-9">
        {data.skillGroups.map((group) => (
          <Group key={group.name} group={group} />
        ))}
      </div>
    </Section>
  );
}

function Group({ group }: { group: SkillGroup }) {
  const { data, filters, setFilters } = usePortfolio();
  const selected = group.skills.find(({ id }) => id === filters.skill);
  const isProven = (skill: SkillId) => [...data.caseStudies, ...data.roles].some(({ skills }) => useOf(skills, skill));

  return (
    <section aria-label={group.name} className="grid gap-x-8 gap-y-3 lg:grid-cols-[15rem_1fr]">
      <h3 className="text-xl lg:pt-2">{group.name}</h3>
      <div>
        <ul className="flex flex-wrap gap-1.5">
          {group.skills.map(({ id, label }) => (
            <li key={id}>
              {isProven(id) ? (
                <button
                  type="button"
                  aria-pressed={id === filters.skill}
                  onClick={({ currentTarget }) =>
                    // The grid above this section changes height, so hold the page still under the pointer.
                    keepInPlace(() => setFilters(id === filters.skill ? {} : { skill: id }), currentTarget)
                  }
                  className="min-h-10 rounded-[3px] bg-panel px-3.5 font-medium hover:bg-panel-strong aria-pressed:bg-ink aria-pressed:text-ground"
                >
                  {label}
                </button>
              ) : (
                <span className="flex min-h-10 items-center px-3.5 text-muted">{label}</span>
              )}
            </li>
          ))}
        </ul>
        {selected && <Evidence skill={selected.id} label={selected.label} />}
      </div>
    </section>
  );
}

function Evidence({ skill, label }: { skill: SkillId; label: string }) {
  const { data, openCase } = usePortfolio();
  const cases = data.caseStudies.filter(({ skills }) => useOf(skills, skill));
  const roles = data.roles.filter(({ skills }) => useOf(skills, skill));

  return (
    <div aria-live="polite" className="mt-3 bg-panel p-5 sm:p-6">
      <p className="font-semibold">{label}, in practice</p>
      <ul className="mt-4 grid gap-x-10 gap-y-4 md:grid-cols-2">
        {cases.map((caseStudy) => (
          <Proof key={caseStudy.id} use={useOf(caseStudy.skills, skill)?.use}>
            <button type="button" onClick={() => openCase(caseStudy.id)} className="text-link">
              {caseStudy.title}
            </button>
          </Proof>
        ))}
        {roles.map((role) => (
          <Proof key={role.period} use={useOf(role.skills, skill)?.use}>
            <a href="#experience" className="text-link">
              {role.title}, {role.company}
            </a>
          </Proof>
        ))}
      </ul>
      {cases.length > 0 && (
        <a href="#work" className="text-link mt-5 inline-block text-[0.9375rem]">
          See {cases.length === 1 ? "it" : `all ${cases.length}`} in Case studies
        </a>
      )}
    </div>
  );
}

function Proof({ use, children }: { use: string | undefined; children: ReactNode }) {
  return (
    <li>
      {children}
      {use && <p className="voice mt-0.5 text-muted">{use}</p>}
    </li>
  );
}
