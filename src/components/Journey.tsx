"use client";

import { useTabs } from "@/lib/tabs";
import { usePortfolio } from "./PortfolioProvider";

/** Percentages of the picture, so one drawing fits a phone and a wide screen. */
type Point = [x: number, y: number];

const FAR: Point[] = [[0, 56], [6, 49], [12, 54], [20, 40], [27, 49], [33, 43], [41, 54], [49, 39], [56, 48], [63, 34], [71, 46], [79, 29], [87, 41], [94, 27], [100, 33]];
const MIDDLE: Point[] = [[0, 71], [8, 62], [15, 69], [24, 55], [31, 65], [38, 58], [46, 69], [55, 51], [62, 61], [70, 47], [78, 59], [86, 43], [93, 54], [100, 45]];

/** Stops climb in even steps from the lower left to the upper right. */
const peakOf = (index: number, count: number): Point => {
  const along = count > 1 ? index / (count - 1) : 1;
  return [12 + 76 * along, 70 - 30 * along];
};

/** The near ridge has a peak under every stop, and keeps rising past the last one. */
function ridgeThrough(peaks: Point[]): Point[] {
  const [firstX, firstY] = peaks[0] ?? [0, 0];
  const points: Point[] = [[0, firstY + 15], [firstX * 0.45, firstY + 9], [firstX * 0.62, firstY + 10]];

  peaks.forEach(([x, y], index) => {
    points.push([x, y]);
    const next = peaks[index + 1];
    if (!next) return;
    const width = next[0] - x;
    const valley = y + 15;
    points.push([x + width * 0.2, y + 8], [x + width * 0.28, y + 6.5], [x + width * 0.5, valley], [x + width * 0.72, next[1] + 9], [x + width * 0.8, next[1] + 10]);
  });

  const [lastX, lastY] = peaks.at(-1) ?? [100, 0];
  return [...points, [lastX + (100 - lastX) * 0.4, lastY + 9], [100, lastY - 6]];
}

const toPoints = (points: Point[]) => points.map((point) => point.join(",")).join(" ");
const toHill = (points: Point[]) => toPoints([...points, [100, 101], [0, 101]]);

export function Journey() {
  const { data, openCase } = usePortfolio();
  const { journey } = data.about;
  const tabs = useTabs(journey.length, journey.length - 1);

  const peaks = journey.map((_, index) => peakOf(index, journey.length));
  const ridge = ridgeThrough(peaks);
  const trail = toPoints(ridge.map(([x, y]) => [x, y + 5]));
  const [reached] = peaks[tabs.selected] ?? [100];
  const stop = journey[tabs.selected];

  return (
    <section id="journey" aria-labelledby="journey-title">
      <div className="relative h-96 overflow-clip bg-panel md:h-[30rem]">
        {/* The sun, or the moon in dark mode. */}
        <div aria-hidden className="absolute top-4 left-[79%] size-14 rounded-full bg-[light-dark(var(--ground),var(--muted))] lg:top-[13%] lg:left-[46%] lg:size-24" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <polygon points={toHill(FAR)} className="fill-panel-strong" />
          <polygon points={toHill(MIDDLE)} className="fill-line" />
          <polygon points={toHill(ridge)} className="fill-band" />
          <polyline points={trail} className="fill-none stroke-on-band-muted" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* The walked part of the trail. It grows as you scroll here, and stops at the chosen stop. */}
        <div className="walk absolute inset-0">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="size-full transition-[clip-path] duration-500"
            style={{ clipPath: `inset(0 ${100 - reached}% 0 0)` }}
            aria-hidden
          >
            <polyline points={trail} className="fill-none stroke-on-band" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className="wrap relative pt-8 md:pt-12">
          <h2 id="journey-title" className="text-3xl md:text-[2.75rem]">
            My journey
          </h2>
          <p className="mt-2 text-muted md:mt-3 md:text-lg">
            From campus to production. <span className="max-lg:block">Pick a stop.</span>
          </p>
        </div>

        <div {...tabs.list} aria-label="Stops on my journey">
          {journey.map(({ year, name }, index) => {
            const [x, y] = peaks[index] ?? [0, 0];
            return (
              <button
                key={year}
                {...tabs.tab(index)}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="group absolute flex -translate-x-1/2 -translate-y-full flex-col items-center"
              >
                <span className="text-sm">{year}</span>
                <span className="mt-0.5 rounded-[3px] px-2 py-1 text-sm font-bold whitespace-nowrap group-hover:underline group-aria-selected:bg-ink group-aria-selected:text-ground md:px-3 md:text-lg">
                  {name}
                </span>
                <span className="h-7 w-0.5 bg-ink md:h-9" />
              </button>
            );
          })}
        </div>
      </div>

      {stop && (
        <div {...tabs.panel} className="relative -mt-px bg-band text-on-band -outline-offset-4">
          <div className="wrap grid content-start gap-x-14 gap-y-9 pt-4 pb-14 md:pb-20 lg:min-h-[23rem] lg:grid-cols-2">
            <div>
              <p className="text-on-band-muted">
                {stop.period}, {stop.place}
              </p>
              <h3 className="mt-2 text-3xl md:text-4xl">{stop.title}</h3>
              <p className="voice mt-4 max-w-[54ch] text-lg">{stop.story}</p>
            </div>
            <div className="grid content-start gap-8">
              <ul className="flex flex-wrap gap-x-10 gap-y-5">
                {stop.numbers.map(({ value, label }) => (
                  <li key={label}>
                    <p className="text-3xl font-bold tracking-tight">{value}</p>
                    <p className="mt-0.5 text-[0.9375rem] text-on-band-muted">{label}</p>
                  </li>
                ))}
              </ul>
              {stop.cases.length > 0 && (
                <div>
                  <h4 className="text-[0.9375rem] text-on-band-muted">What I built there</h4>
                  <ul className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {data.caseStudies
                      .filter(({ id }) => stop.cases.includes(id))
                      .map(({ id, title }) => (
                        <li key={id}>
                          <button
                            type="button"
                            onClick={() => openCase(id)}
                            className="py-0.5 text-left font-semibold underline decoration-on-band-muted underline-offset-4 hover:decoration-on-band"
                          >
                            {title}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
