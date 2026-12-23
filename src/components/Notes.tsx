"use client";

import { useState } from "react";
import type { Note } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
import { Slot } from "./Slot";

export function Notes() {
  const { data } = usePortfolio();
  const [kind, setKind] = useState<Note["kind"]>();
  const kinds = [...new Set(data.notes.map((note) => note.kind))];
  const shown = data.notes.filter((note) => !kind || note.kind === kind);

  return (
    <Section id="recognition" title={kinds.length > 1 ? "Notes and recognition" : "Recognition"}>
      {kinds.length > 1 && (
        <div role="group" aria-label="Type" className="mb-6 flex flex-wrap gap-1.5">
          {kinds.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === kind}
              onClick={() => setKind(option === kind ? undefined : option)}
              className="min-h-10 rounded-[3px] bg-panel px-3 text-[0.9375rem] font-medium hover:bg-panel-strong aria-pressed:bg-ink aria-pressed:text-ground"
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
        {shown.map(({ kind: type, title, where, summary, url }) => (
          <li key={title}>
            <h3 className="text-xl">
              {url ? (
                <a href={url} className="text-link font-bold">
                  {title}
                </a>
              ) : (
                <Slot>{title}</Slot>
              )}
            </h3>
            <p className="mt-1.5 text-muted">
              {type}, <Slot>{where}</Slot>
            </p>
            <p className="voice mt-2">
              <Slot>{summary}</Slot>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
