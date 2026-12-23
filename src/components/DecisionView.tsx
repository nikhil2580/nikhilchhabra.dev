"use client";

import { useState } from "react";
import type { Decision, Option } from "@/data/portfolio";
import { Slot } from "./Slot";

/** Options side by side. Flipping one shows the condition under which it would have won. */
export function DecisionView({ decision }: { decision: Decision }) {
  const [flippedTo, setFlippedTo] = useState<number>();
  const { chosen, alternatives, because } = decision;
  const winner = flippedTo === undefined ? undefined : alternatives[flippedTo];

  return (
    <>
      <div className="grid gap-2 md:auto-cols-fr md:grid-flow-col">
        <OptionCard option={chosen} status={winner ? "Loses in this case" : "Chosen"} isWinner={!winner} />
        {alternatives.map((option, index) => {
          const isWinner = option === winner;
          return (
            <OptionCard key={option.name} option={option} status={isWinner ? "Wins in this case" : "Turned down"} isWinner={isWinner}>
              <p className="mt-5 text-sm opacity-80">I'd pick this if</p>
              <p className="voice mt-0.5">
                <Slot>{option.wouldWinIf}</Slot>
              </p>
              <button
                type="button"
                aria-pressed={isWinner}
                onClick={() => setFlippedTo(isWinner ? undefined : index)}
                className="mt-4 text-sm font-semibold underline underline-offset-4"
              >
                {isWinner ? "Flip it back" : "Flip the decision"}
              </button>
            </OptionCard>
          );
        })}
      </div>
      <p aria-live="polite" className="voice mt-4 max-w-[64ch]">
        {winner ? `Then I'd go with "${winner.name}" instead.` : <Slot>{because}</Slot>}
      </p>
    </>
  );
}

interface OptionCardProps {
  option: Option;
  status: string;
  isWinner: boolean;
  children?: React.ReactNode;
}

function OptionCard({ option, status, isWinner, children }: OptionCardProps) {
  return (
    <div className={`p-5 transition-colors ${isWinner ? "bg-ink text-ground" : "bg-panel"}`}>
      <p className="text-sm opacity-80">{status}</p>
      <h4 className="mt-0.5 text-lg leading-snug font-bold tracking-tight">
        <Slot>{option.name}</Slot>
      </h4>
      <dl className="voice mt-4 grid gap-3 [&_dt]:font-sans [&_dt]:text-sm [&_dt]:opacity-80">
        <div>
          <dt>Gives</dt>
          <dd>
            <Slot>{option.gives}</Slot>
          </dd>
        </div>
        <div>
          <dt>Costs</dt>
          <dd>
            <Slot>{option.costs}</Slot>
          </dd>
        </div>
      </dl>
      {children}
    </div>
  );
}
