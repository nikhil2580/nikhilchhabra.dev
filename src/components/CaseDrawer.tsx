"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { CaseStudy } from "@/data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { DecisionView } from "./DecisionView";
import { CloseButton, Drawer } from "./Drawer";
import { usePortfolio } from "./PortfolioProvider";
import { useSkillNames } from "./Skills";
import { Slot } from "./Slot";

export function CaseDrawer() {
  const { drawer, caseStudy, closeDrawer } = usePortfolio();

  return (
    <Drawer open={drawer === "case"} onClose={closeDrawer} label={caseStudy?.title ?? "Case study"} width="58rem">
      {caseStudy && <CaseStudyView key={caseStudy.id} caseStudy={caseStudy} onClose={closeDrawer} />}
    </Drawer>
  );
}

interface Tab {
  label: string;
  /** Rest of the label, dropped on narrow screens. */
  more: string;
  panel: ReactNode;
}

function CaseStudyView({ caseStudy, onClose }: { caseStudy: CaseStudy; onClose: () => void }) {
  const { title, company, domain, diagram, decisions, failures } = caseStudy;

  const tabs: Tab[] = [{ label: "Problem", more: " & constraints", panel: <Problem caseStudy={caseStudy} /> }];
  if (diagram) tabs.push({ label: "Architecture", more: " diagram", panel: <ArchitectureDiagram diagram={diagram} /> });
  if (decisions.length > 0) {
    tabs.push({
      label: "Trade-offs",
      more: " considered",
      panel: decisions.map((decision, index) => (
        <section key={decision.question} className={index > 0 ? "mt-12" : undefined}>
          <h3 className="mb-4 text-xl">
            <Slot>{decision.question}</Slot>
          </h3>
          <DecisionView decision={decision} />
        </section>
      )),
    });
  }
  if (failures.length > 0) tabs.push({ label: "Failures", more: " & mitigations", panel: <Failures caseStudy={caseStudy} /> });

  return (
    <>
      <div className="flex items-start justify-between gap-6 px-5 pt-5 sm:px-8 sm:pt-7">
        <div>
          <p className="text-muted">
            {company}, {domain}
          </p>
          <h2 className="mt-1 text-3xl">{title}</h2>
        </div>
        <CloseButton onClick={onClose} />
      </div>
      <Tabs tabs={tabs} />
    </>
  );
}

const STEP: Partial<Record<string, number>> = { ArrowRight: 1, ArrowLeft: -1 };

function Tabs({ tabs }: { tabs: Tab[] }) {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const select = (index: number) => {
    setSelected(index);
    buttons.current[index]?.focus();
    buttons.current[index]?.closest("dialog")?.scrollTo({ top: 0 });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (step) select((selected + step + tabs.length) % tabs.length);
    else if (event.key === "Home") select(0);
    else if (event.key === "End") select(tabs.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <>
      <div role="tablist" aria-label="Case study" onKeyDown={onKeyDown} className="sticky top-0 z-1 mt-4 flex gap-x-4 bg-ground px-5 sm:gap-x-7 sm:px-8">
        {tabs.map(({ label, more }, index) => (
          <button
            key={label}
            ref={(button) => {
              buttons.current[index] = button;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => select(index)}
            className="border-b-3 border-transparent py-3 text-[0.9375rem] font-semibold whitespace-nowrap text-muted -outline-offset-2 hover:text-ink aria-selected:border-ink aria-selected:text-ink"
          >
            {label}
            <span className="max-sm:sr-only">{more}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" tabIndex={0} id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} className="px-5 pt-7 pb-14 -outline-offset-2 sm:px-8">
        {tabs[selected]?.panel}
      </div>
    </>
  );
}

function Problem({ caseStudy }: { caseStudy: CaseStudy }) {
  const skillNames = useSkillNames();
  const { problem, constraints, results, skills } = caseStudy;

  return (
    <div className="grid gap-10">
      <p className="voice max-w-[60ch] text-xl leading-normal">{problem}</p>
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        <section>
          <h3 className="text-xl">What it had to respect</h3>
          <ul className="voice mt-3 grid list-disc gap-2 pl-5 marker:text-line">
            {constraints.map((constraint) => (
              <li key={constraint}>
                <Slot>{constraint}</Slot>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="text-xl">What changed</h3>
          <ul className="voice mt-3 grid list-disc gap-2 pl-5 marker:text-line">
            {results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>
      </div>
      <section>
        <h3 className="text-xl">Built with</h3>
        <dl className="mt-3 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {skills.map(({ id, use }) => (
            <div key={id}>
              <dt className="font-semibold">{skillNames.get(id)}</dt>
              {use && <dd className="voice text-muted">{use}</dd>}
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function Failures({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <dl className="grid gap-2">
      {caseStudy.failures.map(({ when, then }) => (
        <div key={when} className="grid md:grid-cols-2">
          <dt className="bg-fail-soft p-5 font-semibold">
            <span className="block text-sm text-fail">When</span>
            <Slot>{when}</Slot>
          </dt>
          <dd className="voice bg-panel p-5">
            <span className="block font-sans text-sm text-muted">Then</span>
            <Slot>{then}</Slot>
          </dd>
        </div>
      ))}
    </dl>
  );
}
