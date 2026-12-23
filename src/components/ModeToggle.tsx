"use client";

import { useId } from "react";
import { setReadingMode, useReadingMode } from "@/lib/preferences";

// Styled from the attribute on <html> rather than from state, so the saved choice shows before the page hydrates.
const MODES = [
  { mode: "scan", label: "30s scan", reader: "Recruiter", look: "bg-ink text-ground deep:bg-transparent deep:text-muted" },
  { mode: "deep", label: "Deep dive", reader: "Staff reviewer", look: "text-muted deep:bg-ink deep:text-ground" },
] as const;

export function ModeToggle({ large = false }: { large?: boolean }) {
  const current = useReadingMode();
  const name = useId();

  return (
    <fieldset className="flex rounded-[3px] bg-panel p-1">
      <legend className="sr-only">Reading mode</legend>
      {MODES.map(({ mode, label, reader, look }) => (
        <label
          key={mode}
          className={`relative rounded-[2px] whitespace-nowrap has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${look} ${large ? "px-4 py-2.5" : "px-2.5 py-1.5 text-sm"}`}
        >
          <input type="radio" name={name} className="sr-only" checked={current === mode} onChange={() => setReadingMode(mode)} />
          <span className={large ? "block text-sm" : "sr-only"}>{reader}</span> <span className="font-semibold">{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
