"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { fixedOwners, rebalance, SERVERS } from "@/lib/failover";

// Opens with one server already down, so the point is visible before anyone clicks.
const startingState = [true, true, false, true];

const list = new Intl.ListFormat("en", { type: "conjunction" });

export function FailoverFigure() {
  const [isClustered, setIsClustered] = useState(true);
  const [up, setUp] = useState(startingState);
  const [clusterOwners, setClusterOwners] = useState(() => rebalance(fixedOwners, startingState));
  const owners = isClustered ? clusterOwners : fixedOwners;

  const toggleServer = (server: number) => {
    const next = up.map((isUp, index) => (index === server ? !isUp : isUp));
    setUp(next);
    setClusterOwners(rebalance(clusterOwners, next));
  };

  const board = useRef<HTMLDivElement>(null);
  useSlide(board);

  const waiting = owners.flatMap((owner, partition) => (owner === null ? [partition] : []));

  return (
    <figure className="bg-panel p-4 sm:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <span className="text-xl font-bold tracking-tight">Stop a server</span>
        <span role="group" aria-label="Design" className="flex rounded-[3px] bg-ground p-1 text-sm font-semibold">
          {[false, true].map((clustered) => (
            <button
              key={String(clustered)}
              type="button"
              aria-pressed={isClustered === clustered}
              onClick={() => setIsClustered(clustered)}
              className="rounded-[2px] px-3 py-1.5 text-muted aria-pressed:bg-ink aria-pressed:text-ground"
            >
              {clustered ? "After: cluster" : "Before: fixed"}
            </button>
          ))}
        </span>
      </figcaption>

      <div ref={board} className="relative mt-5 grid gap-1.5">
        {SERVERS.map((name, server) => {
          const isUp = up[server];
          return (
            <div
              key={name}
              className={`grid min-h-19 grid-cols-[4.75rem_1fr_auto] items-center gap-2 px-3 py-2 transition-colors sm:grid-cols-[5.5rem_1fr_auto] sm:px-4 ${isUp ? "bg-ground" : "bg-fail text-ground"}`}
            >
              <span className="leading-tight">
                <span className="block font-semibold">Server {name}</span>
                <span className={`text-sm ${isUp ? "text-muted" : ""}`}>{isUp ? "Running" : "Stopped"}</span>
              </span>
              <Partitions numbers={owners.flatMap((owner, partition) => (owner === server ? [partition] : []))} isStuck={!isUp} />
              <button
                type="button"
                onClick={() => toggleServer(server)}
                aria-label={`${isUp ? "Stop" : "Start"} server ${name}`}
                className={`min-h-10 rounded-[3px] px-3 text-sm font-semibold ${isUp ? "bg-panel text-ink hover:bg-panel-strong" : "bg-ground text-ink hover:underline"}`}
              >
                {isUp ? "Stop" : "Start"}
              </button>
            </div>
          );
        })}
        {waiting.length > 0 && (
          <div className="grid min-h-19 grid-cols-[4.75rem_1fr] items-center gap-2 px-3 py-2 sm:grid-cols-[5.5rem_1fr] sm:px-4">
            <span className="leading-tight font-semibold">Waiting</span>
            <Partitions numbers={waiting} isStuck />
          </div>
        )}
      </div>

      <p aria-live="polite" className="mt-4 min-h-12 font-medium">
        {describe(up, isClustered)}
      </p>
      <p className="mt-1 text-sm text-muted">
        A simplified model of the failover I built. Numbered squares are queue partitions.
      </p>
    </figure>
  );
}

function describe(up: boolean[], isClustered: boolean) {
  const named = (wanted: boolean) => list.format(SERVERS.filter((_, server) => up[server] === wanted));
  const down = up.filter((isUp) => !isUp).length;

  if (down === 0) return "Every server is running and owns an equal share of the partitions.";
  if (!isClustered) {
    const stuck = fixedOwners.flatMap((owner, partition) => (owner !== null && !up[owner] ? [String(partition + 1)] : []));
    return `Partitions ${list.format(stuck)} back up until someone moves them by hand.`;
  }
  if (down === up.length) return "Nobody is reading. Messages wait in their queues until a server is back.";
  return `Server${down > 1 ? "s" : ""} ${named(false)} stopped, so ${named(true)} took over. Nobody edited any configuration.`;
}

function Partitions({ numbers, isStuck }: { numbers: number[]; isStuck: boolean }) {
  return (
    <span className="flex flex-wrap gap-1">
      {numbers.map((partition) => (
        <span
          key={partition}
          data-partition={partition}
          className={`grid size-6.5 place-items-center text-[0.8125rem] font-semibold tabular-nums ${isStuck ? "bg-fail-soft text-fail" : "bg-ink text-ground"}`}
        >
          {partition + 1}
        </span>
      ))}
    </span>
  );
}

/** Slides each partition from where it was to where it is now. */
function useSlide(board: React.RefObject<HTMLElement | null>) {
  const last = useRef(new Map<string, { x: number; y: number }>());

  useLayoutEffect(() => {
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const square of board.current?.querySelectorAll<HTMLElement>("[data-partition]") ?? []) {
      const id = square.dataset.partition ?? "";
      const now = { x: square.offsetLeft, y: square.offsetTop };
      const before = last.current.get(id) ?? now;
      last.current.set(id, now);
      if (isStill || (before.x === now.x && before.y === now.y)) continue;
      square.animate([{ transform: `translate(${before.x - now.x}px, ${before.y - now.y}px)` }, { transform: "none" }], {
        duration: 450,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      });
    }
  });
}
