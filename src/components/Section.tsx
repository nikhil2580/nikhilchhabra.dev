import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  isPanel?: boolean;
  /** Puts the title beside the content on wide screens. */
  isSplit?: boolean;
  children: ReactNode;
}

export function Section({ id, title, intro, isPanel, isSplit, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={isPanel ? "bg-panel" : undefined}>
      <div className={`wrap py-16 md:py-24 ${isSplit ? "md:grid md:grid-cols-2" : ""}`}>
        <h2 id={`${id}-title`} className="text-3xl md:text-[2.75rem]">
          {title}
        </h2>
        {intro && <p className="voice mt-3 max-w-[60ch] text-lg text-muted">{intro}</p>}
        <div className={isSplit ? "mt-6 md:mt-0" : "mt-8 md:mt-10"}>{children}</div>
      </div>
    </section>
  );
}
