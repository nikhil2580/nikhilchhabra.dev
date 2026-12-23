"use client";

import { toggleTheme } from "@/lib/preferences";
import { ModeToggle } from "./ModeToggle";
import { usePortfolio } from "./PortfolioProvider";

const SECTIONS = [
  ["#about", "About"],
  ["#work", "Case studies"],
  ["#decisions", "How I decide"],
  ["#skills", "Skills"],
  ["#experience", "Experience"],
  ["#recognition", "Recognition"],
  ["#beyond", "Beyond work"],
] as const;

const links = SECTIONS.map(([href, label]) => (
  <a key={href} href={href} className="whitespace-nowrap text-muted underline-offset-4 hover:text-ink hover:underline">
    {label}
  </a>
));

export function Header() {
  const { data, openContact } = usePortfolio();

  return (
    <>
      <header className="sticky top-0 z-10 bg-ground">
        <div className="wrap flex h-16 items-center gap-2 sm:gap-3">
          <a href="#top" className="mr-auto text-lg leading-tight font-bold tracking-tight sm:whitespace-nowrap">
            {data.profile.name}
          </a>
          <nav aria-label="Sections" className="mr-3 hidden gap-4.5 text-[0.9375rem] xl:flex">
            {links}
          </nav>
          <ModeToggle />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch between light and dark"
            className="grid size-10 shrink-0 place-items-center rounded-[3px] bg-panel hover:bg-panel-strong"
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
            </svg>
          </button>
          <button type="button" onClick={openContact} className="btn min-h-10 max-sm:hidden">
            Contact
          </button>
        </div>
      </header>
      <nav aria-label="Sections" className="flex gap-5 overflow-x-auto px-4 pt-1 pb-3 text-[0.9375rem] xl:hidden">
        {links}
      </nav>
    </>
  );
}
