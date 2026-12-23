import type { Activity, SideProject } from "@/data/portfolio";

/** Line drawings on a 48 by 48 grid. Each starts at the left edge and stands on y = 40. */
const ACTIVITIES: Record<Activity["icon"], string> = {
  shuttlecock:
    "M10.6 7.3Q17.9 5.3 17.7 12.8Q25 10.9 24.8 18.4Q32.1 16.4 31.9 23.9L12.7 35.5 4 28.7zM17.7 12.8L6.9 31M24.8 18.4L9.8 33.2M7.5 17.5L22.8 29.4M4 28.7L2.2 31.1A5.5 5.5 0 0 0 10.8 37.9L12.7 35.5",
  dumbbell: "M10.5 20h6v20h-6zM28.5 20h6v20h-6zM4.5 25h6v10h-6zM34.5 25h6v10h-6zM16.5 30h12M1 30h3.5M40.5 30H44",
  pot:
    "M6 21h30v13a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6zM6 27H1M36 27h5M14 15c-3-3 3-5 0-8M21 15c-3-3 3-5 0-8M28 15c-3-3 3-5 0-8",
  bicycle:
    "M1 31.5a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0M26 31.5a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0M9.5 31.5 16 17.5h13.5L21 31.5zM14.3 13 21 31.5M11 13h7M34.5 31.5 28 12h5",
  mountain: "M1 40 17 13l16 27zM26.5 29 31 22l12 18H33M17 13V4l7 3-7 3M11.2 22.8l3.6 3 2.6-2.8 2.8 2.8 2.8-2.7",
  suitcase:
    "M4 15h28a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3zM11 15v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M9 15v25M27 15v25",
};

export function ActivityDrawing({ icon }: Pick<Activity, "icon">) {
  return (
    <svg viewBox="0 0 48 48" className="size-16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ACTIVITIES[icon]} />
    </svg>
  );
}

const PROJECTS = { btree: BTree, uml: Strategy, wheel: Wheel } satisfies Record<SideProject["drawing"], unknown>;

export function ProjectDrawing({ drawing }: Pick<SideProject, "drawing">) {
  const Drawing = PROJECTS[drawing];
  return (
    <svg viewBox="0 0 320 180" className="w-full" aria-hidden>
      <Drawing />
    </svg>
  );
}

/** Looking up 84: right at the root, left at the next node, then the leaf that holds it. */
function BTree() {
  const branches = [
    { x: 56, keys: [12, 27], onPath: false },
    { x: 160, keys: [55, 70], onPath: false },
    { x: 264, keys: [88, 95], onPath: true },
  ];
  const leaves = branches.flatMap(({ x, onPath }) => [-1, 0, 1].map((side) => ({ x: x + side * 34, from: x + side * 30, onPath: onPath && side === -1 })));
  const lineClass = (onPath: boolean) => (onPath ? "stroke-ink stroke-3" : "stroke-line stroke-[1.5]");

  return (
    <>
      {branches.map(({ x, onPath }, index) => (
        <path key={x} d={`M${130 + index * 30} 34L${x} 78`} className={lineClass(onPath)} />
      ))}
      {leaves.map(({ x, from, onPath }) => (
        <path key={x} d={`M${from} 104L${x} 144`} className={lineClass(onPath)} />
      ))}
      <TreeNode x={160} y={8} keys={[40, 80]} onPath />
      {branches.map(({ x, keys, onPath }) => (
        <TreeNode key={x} x={x} y={78} keys={keys} onPath={onPath} />
      ))}
      {leaves.map(({ x, onPath }) => (
        <g key={x} className="stroke-line stroke-[1.5]">
          <rect x={x - 14} y={144} width={14} height={26} className={onPath ? "fill-ink stroke-ink" : "fill-panel"} />
          <rect x={x} y={144} width={14} height={26} className="fill-panel" />
        </g>
      ))}
    </>
  );
}

function TreeNode({ x, y, keys, onPath }: { x: number; y: number; keys: number[]; onPath: boolean }) {
  return keys.map((key, index) => (
    <g key={key}>
      <rect x={x - 30 + index * 30} y={y} width={30} height={26} className={onPath ? "fill-ink stroke-ground stroke-[1.5]" : "fill-panel stroke-line stroke-[1.5]"} />
      <text x={x - 15 + index * 30} y={y + 17.5} textAnchor="middle" className={`text-[13px] font-semibold ${onPath ? "fill-ground" : "fill-muted"}`}>
        {key}
      </text>
    </g>
  ));
}

/** Class diagram of the strategy pattern. */
function Strategy() {
  return (
    <g className="fill-none stroke-ink stroke-[1.5]">
      <path d="M98 47h70M160 42.5l8 4.5-8 4.5" />
      <path d="M98 47l9-5 9 5-9 5z" className="fill-ink" />
      <path d="M181 130v-22h94v22M228 108V90" strokeDasharray="5 4" />
      <path d="M228 76l-9 14h18z" className="fill-ground" />
      <ClassBox x={8} y={16} width={90} name="Context" member="run()" />
      <ClassBox x={168} y={16} width={120} name="Strategy" member="apply()" isInterface />
      <ClassBox x={142} y={130} width={78} name="ByPrice" />
      <ClassBox x={236} y={130} width={78} name="ByTime" />
    </g>
  );
}

function ClassBox({ x, y, width, name, member, isInterface }: { x: number; y: number; width: number; name: string; member?: string; isInterface?: boolean }) {
  const middle = x + width / 2;
  return (
    <>
      <rect x={x} y={y} width={width} height={member ? 60 : 34} className="fill-panel" />
      {member && <path d={`M${x} ${y + 36}h${width}`} />}
      <g textAnchor="middle" className="fill-ink stroke-none">
        {isInterface && (
          <text x={middle} y={y + 13} className="fill-muted text-[10px]">
            «interface»
          </text>
        )}
        <text x={middle} y={y + (isInterface ? 28 : 22.5)} className="text-[13px] font-semibold">
          {name}
        </text>
        {member && (
          <text x={middle} y={y + 52} className="fill-muted text-[12px]">
            {member}
          </text>
        )}
      </g>
    </>
  );
}

const RINGS = 6;
const DAYS = 31;
const DAYS_SO_FAR = 23;

/** One cell for each habit and day. Rounding gives the server and every browser the same text. */
function wheelCell(ring: number, day: number) {
  const start = 5 + (day * 350) / DAYS;
  const inner = 26 + ring * 10;
  const at = (radius: number, degrees: number) => {
    const angle = ((degrees - 90) * Math.PI) / 180;
    return `${(160 + radius * Math.cos(angle)).toFixed(1)} ${(90 + radius * Math.sin(angle)).toFixed(1)}`;
  };
  const end = start + 350 / DAYS - 1.6;
  const outer = inner + 8.6;
  return `M${at(inner, start)}L${at(outer, start)}A${outer} ${outer} 0 0 1 ${at(outer, end)}L${at(inner, end)}A${inner} ${inner} 0 0 0 ${at(inner, start)}z`;
}

function Wheel() {
  const cells = { "fill-ink": "", "fill-line": "", "fill-panel": "" };
  for (let ring = 0; ring < RINGS; ring++) {
    for (let day = 0; day < DAYS; day++) {
      const isMissed = (day * 5 + ring * 4) % 13 < 3;
      cells[day >= DAYS_SO_FAR ? "fill-panel" : isMissed ? "fill-line" : "fill-ink"] += wheelCell(ring, day);
    }
  }
  return Object.entries(cells).map(([className, d]) => <path key={className} d={d} className={className} />);
}
