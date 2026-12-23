"use client";

import type { Role } from "@/data/portfolio";
import { useReadingMode } from "@/lib/preferences";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
import { Chevron } from "./TradeOffs";

export function Experience() {
  const { data } = usePortfolio();

  return (
    <Section id="experience" title="Experience" isPanel>
      <ol className="grid gap-2">
        {data.roles.map((role) => (
          <li key={role.period} className="grid gap-x-8 gap-y-1 bg-ground p-5 sm:p-7 lg:grid-cols-[13rem_1fr]">
            <p className="text-muted lg:pt-1">{role.period}</p>
            <RoleDetails role={role} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

function RoleDetails({ role }: { role: Role }) {
  const mode = useReadingMode();

  return (
    <div>
      <h3 className="text-2xl">{role.title}</h3>
      <p className="mt-1 text-muted">
        {role.company}
        {/* A school's name already says where it is. */}
        {role.highlights.length > 0 && `, ${role.place}`}
      </p>
      <p className="voice mt-3 max-w-[64ch]">{role.scope}</p>
      {role.highlights.length > 0 && (
        // Deep dive opens every role. The key resets them when the reading mode changes.
        <details key={mode} open={mode === "deep"} className="group mt-4">
          <summary className="inline-flex items-center gap-2 font-semibold">
            What I did <Chevron />
          </summary>
          <ul className="voice mt-3 grid max-w-[72ch] list-disc gap-2 pl-5 marker:text-line">
            {role.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
