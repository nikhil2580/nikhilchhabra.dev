import type { Diagram, DiagramEdge, DiagramNode } from "@/data/portfolio";

/** "row" reads left to right on wide screens, "column" top to bottom on phones. */
export type Direction = "row" | "column";

export interface Box {
  node: DiagramNode;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Line {
  edge: DiagramEdge;
  path: string;
  arrows: string[];
  label: { x: number; anchor: "start" | "middle" | "end"; lines: { text: string; y: number }[] };
}

export interface Layout {
  width: number;
  height: number;
  boxes: Box[];
  lines: Line[];
}

type Point = readonly [number, number];

// "Along" follows the flow and "across" is the other way, so one set of rules serves both directions.
const SIZES = {
  row: { along: 140, across: 64, gapAlong: 98, gapAcross: 60 },
  column: { along: 64, across: 130, gapAlong: 60, gapAcross: 78 },
};
const PAD = 2;
const RAIL = 38; // space for a line that runs around the outside

export function layOut({ nodes, edges }: Diagram, direction: Direction): Layout {
  const size = SIZES[direction];
  const railBefore = edges.some((edge) => edge.route === "over") ? RAIL : 0;
  const railAfter = edges.some((edge) => edge.route === "under") ? RAIL : 0;

  const placed = new Map(
    nodes.map((node) => {
      const [step, lane] = node.at;
      const start = PAD + step * (size.along + size.gapAlong);
      const top = PAD + railBefore + lane * (size.across + size.gapAcross);
      return [node.id, { node, start, end: start + size.along, top, bottom: top + size.across }];
    }),
  );
  const all = [...placed.values()];
  const length = Math.max(...all.map((box) => box.end)) + PAD;
  const breadth = Math.max(...all.map((box) => box.bottom)) + PAD + railAfter;

  const toScreen = ([along, across]: Point): Point => (direction === "row" ? [along, across] : [across, along]);
  const [width, height] = toScreen([length, breadth]);

  const boxes = all.map(({ node, start, end, top, bottom }) => {
    const [x, y] = toScreen([start, top]);
    const [right, base] = toScreen([end, bottom]);
    return { node, x, y, width: right - x, height: base - y };
  });

  const lines = edges.map((edge): Line => {
    const from = placed.get(edge.from);
    const to = placed.get(edge.to);
    if (!from || !to) throw new Error(`Diagram edge ${edge.from} → ${edge.to} points at a node that doesn't exist.`);

    const middle = (box: typeof from) => (box.start + box.end) / 2;
    const centre = (box: typeof from) => (box.top + box.bottom) / 2;
    const forward = to.start > from.start;

    let points: Point[];
    let labelled = 0; // which segment carries the label
    if (edge.route === "over" || edge.route === "under") {
      const side = edge.route === "over" ? "top" : "bottom";
      const rail = edge.route === "over" ? PAD + 18 : breadth - PAD - 18;
      points = [[middle(from), from[side]], [middle(from), rail], [middle(to), rail], [middle(to), to[side]]];
      labelled = 1;
    } else if (from.start === to.start) {
      const down = to.top > from.top;
      points = [[middle(from), down ? from.bottom : from.top], [middle(to), down ? to.top : to.bottom]];
    } else if (edge.route === "corner") {
      const below = centre(to) > centre(from);
      points = [
        [forward ? from.end : from.start, centre(from)],
        [middle(to), centre(from)],
        [middle(to), below ? to.top : to.bottom],
      ];
    } else {
      const leave: Point = [forward ? from.end : from.start, centre(from)];
      const arrive: Point = [forward ? to.start : to.end, centre(to)];
      const turn = (leave[0] + arrive[0]) / 2;
      const straight = leave[1] === arrive[1];
      points = straight ? [leave, arrive] : [leave, [turn, leave[1]], [turn, arrive[1]], arrive];
      labelled = straight ? 0 : 1;
    }

    const screen = points.map(toScreen);
    const first = screen[0]!;
    const last = screen.at(-1)!;
    const arrows = [arrowhead(last, screen.at(-2)!)];
    if (edge.both) arrows.push(arrowhead(first, screen[1]!));

    // Stop the line just short of each arrow tip so it doesn't poke through.
    const drawn = [...screen];
    drawn[drawn.length - 1] = towards(last, screen.at(-2)!, 6);
    if (edge.both) drawn[0] = towards(first, screen[1]!, 6);

    return {
      edge,
      path: roundedPath(drawn),
      arrows,
      label: placeLabel(edge, screen[labelled]!, screen[labelled + 1]!),
    };
  });

  return { width, height, boxes, lines };
}

function placeLabel(edge: DiagramEdge, a: Point, b: Point): Line["label"] {
  const x = (a[0] + b[0]) / 2;
  const y = (a[1] + b[1]) / 2;
  const isHorizontal = a[1] === b[1];
  const isRail = edge.route === "over" || edge.route === "under";

  // Beside a line that runs around the outside, on the side facing the diagram or its edge.
  if (isRail && isHorizontal) {
    return { x, anchor: "middle", lines: [{ text: edge.label, y: edge.route === "over" ? y - 7 : y + 16 }] };
  }
  if (isRail) {
    const isOver = edge.route === "over";
    return { x: isOver ? x + 8 : x - 8, anchor: isOver ? "start" : "end", lines: stacked(edge.label, 12, y) };
  }

  // Above a horizontal arrow, with a second line below it when the gap is short.
  if (isHorizontal) {
    const isLong = Math.abs(b[0] - a[0]) > 150;
    const texts = isLong ? [edge.label] : wrap(edge.label, 12);
    return { x, anchor: "middle", lines: texts.map((text, index) => ({ text, y: y - 7 + index * 23 })) };
  }

  // Over the middle of a vertical arrow. The text has an outline that hides the line behind it.
  return { x, anchor: "middle", lines: stacked(edge.label, 14, y) };
}

/** Lines of text centred on y. */
const stacked = (text: string, limit: number, y: number) =>
  wrap(text, limit).map((line, index, all) => ({ text: line, y: y + 4 + (index - (all.length - 1) / 2) * 15 }));

/** Breaks text at spaces into lines of about `limit` characters. */
export function wrap(text: string, limit: number): string[] {
  return text.split(" ").reduce<string[]>((lines, word) => {
    const current = lines.at(-1);
    if (current !== undefined && `${current} ${word}`.length <= limit) lines[lines.length - 1] = `${current} ${word}`;
    else lines.push(word);
    return lines;
  }, []);
}

function towards([x, y]: Point, [targetX, targetY]: Point, distance: number): Point {
  const length = Math.hypot(targetX - x, targetY - y) || 1;
  const ratio = Math.min(distance, length / 2) / length;
  return [x + (targetX - x) * ratio, y + (targetY - y) * ratio];
}

function arrowhead(tip: Point, from: Point): string {
  const [baseX, baseY] = towards(tip, from, 9);
  const [sideX, sideY] = [(tip[1] - baseY) / 2, (baseX - tip[0]) / 2];
  return `M${tip}L${baseX + sideX},${baseY + sideY}L${baseX - sideX},${baseY - sideY}Z`;
}

function roundedPath(points: Point[]): string {
  return points
    .map((point, index) => {
      const previous = points[index - 1];
      const next = points[index + 1];
      if (!previous) return `M${point}`;
      if (!next) return `L${point}`;
      return `L${towards(point, previous, 8)}Q${point} ${towards(point, next, 8)}`;
    })
    .join("");
}
