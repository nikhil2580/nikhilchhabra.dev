"use client";

import type { CaseStudy } from "@/data/portfolio";
import { usePortfolio, type Filters } from "./PortfolioProvider";
import { Section } from "./Section";
import { Slot } from "./Slot";
import { useSkillNames } from "./Skills";

const matches = (caseStudy: CaseStudy, { domain, layer, skill }: Filters) =>
  (!domain || caseStudy.domain === domain) &&
  (!layer || caseStudy.layers.includes(layer)) &&
  (!skill || caseStudy.skills.some(({ id }) => id === skill));

export function CaseStudies() {
  const { data, filters: chosen, setFilters } = usePortfolio();
  const skillNames = useSkillNames();
  const { caseStudies } = data;

  // A skill backed only by a role would empty the grid, so it doesn't filter it.
  const isInACase = caseStudies.some((caseStudy) => matches(caseStudy, { skill: chosen.skill }));
  const filters: Filters = { ...chosen, skill: isInACase ? chosen.skill : undefined };

  const shown = caseStudies.filter((caseStudy) => matches(caseStudy, filters));
  const count = (change: Filters) => caseStudies.filter((caseStudy) => matches(caseStudy, { ...filters, ...change })).length;
  const active = [filters.domain, filters.layer, filters.skill && skillNames.get(filters.skill)].filter(Boolean);

  return (
    <Section id="work" title="Case studies" intro="What I built, what it changed, and what happens when something breaks.">
      <div className="grid gap-3">
        <FilterGroup
          label="Domain"
          options={[...new Set(caseStudies.map(({ domain }) => domain))]}
          value={filters.domain}
          count={(domain) => count({ domain })}
          onChange={(domain) => setFilters({ ...filters, domain })}
        />
        <FilterGroup
          label="Layer"
          options={[...new Set(caseStudies.flatMap(({ layers }) => layers))]}
          value={filters.layer}
          count={(layer) => count({ layer })}
          onChange={(layer) => setFilters({ ...filters, layer })}
        />
      </div>

      <div className="mt-5 flex min-h-7 flex-wrap items-baseline gap-x-4 text-muted">
        <p aria-live="polite">
          {active.length > 0 ? `${shown.length} of ${caseStudies.length}: ${active.join(", ")}` : `All ${caseStudies.length}`}
        </p>
        {active.length > 0 && (
          <button type="button" onClick={() => setFilters({})} className="text-link text-ink">
            Clear filters
          </button>
        )}
      </div>

      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {shown.map((caseStudy) => (
          <li key={caseStudy.id} className="flex">
            <CaseCard caseStudy={caseStudy} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

interface FilterGroupProps<T extends string> {
  label: string;
  options: T[];
  value: T | undefined;
  count: (option: T) => number;
  onChange: (option: T | undefined) => void;
}

function FilterGroup<T extends string>({ label, options, value, count, onChange }: FilterGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1.5">
      <span className="w-full text-muted sm:w-20">{label}</span>
      {options.map((option) => {
        const isActive = option === value;
        const matching = count(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            disabled={matching === 0 && !isActive}
            onClick={() => onChange(isActive ? undefined : option)}
            className="min-h-10 rounded-[3px] bg-panel px-3 text-[0.9375rem] font-medium enabled:hover:bg-panel-strong disabled:bg-transparent disabled:text-muted disabled:line-through aria-pressed:bg-ink aria-pressed:text-ground aria-pressed:hover:bg-ink"
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function CaseCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const { openCase } = usePortfolio();
  const skillNames = useSkillNames();
  const { id, title, company, domain, outcome, metric, skills, constraints, decisions, failures } = caseStudy;
  const [decision] = decisions;
  const [failure] = failures;

  return (
    <article className="group relative flex w-full flex-col bg-panel p-5 transition-colors hover:bg-panel-strong sm:p-7">
      <p className="text-[0.9375rem] text-muted">
        {company}, {domain}
      </p>
      <h3 className="mt-1.5 text-2xl">
        {/* The button's hit area covers the whole card. */}
        <button
          type="button"
          onClick={() => openCase(id)}
          className="text-left font-bold underline-offset-4 group-hover:underline after:absolute after:inset-0"
        >
          {title}
        </button>
      </h3>
      <p className="voice mt-3 max-w-[56ch]">{outcome}</p>

      <dl className="voice mt-5 hidden gap-3 deep:grid [&_dt]:font-sans [&_dt]:text-sm [&_dt]:text-muted">
        {constraints[0] && (
          <div>
            <dt>Hard limit</dt>
            <dd>
              <Slot>{constraints[0]}</Slot>
            </dd>
          </div>
        )}
        {decision && (
          <div>
            <dt>Decision</dt>
            <dd>
              <Slot>{decision.question}</Slot>
            </dd>
          </div>
        )}
        {failure && (
          <div>
            <dt className="!text-fail">When it breaks</dt>
            <dd>
              <Slot>{failure.when}</Slot>
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-auto pt-6">
        {metric && (
          <p className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-2xl font-bold tracking-tight">{metric.value}</span>
            <span className="text-muted">{metric.label}</span>
          </p>
        )}
        <p className="mt-1.5 text-[0.9375rem] text-muted">
          {skills
            .slice(0, 5)
            .map((skill) => skillNames.get(skill.id))
            .join(", ")}
        </p>
      </div>
    </article>
  );
}
