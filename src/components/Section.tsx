import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  isPanel?: boolean;
  children: ReactNode;
}

export function Section({ id, title, intro, isPanel, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={isPanel ? "bg-panel" : undefined}>
      <div className="wrap py-16 md:py-24">
        <h2 id={`${id}-title`} className="text-3xl md:text-[2.75rem]">
          {title}
        </h2>
        {intro && <p className="voice mt-3 max-w-[60ch] text-lg text-muted">{intro}</p>}
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}
