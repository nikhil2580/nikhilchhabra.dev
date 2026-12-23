"use client";

import { Fragment, useState } from "react";
import type { Diagram, DiagramEdge, DiagramNode } from "@/data/portfolio";
import { layOut, wrap, type Direction } from "@/lib/diagram";

type Selection = { node: DiagramNode } | { edge: DiagramEdge } | null;

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const [selected, setSelected] = useState<Selection>(null);

  return (
    <figure>
      <figcaption className="voice max-w-[60ch] text-lg">{diagram.caption}</figcaption>
      <div className="mt-5 bg-panel p-3 sm:p-6">
        <Drawing diagram={diagram} direction="row" selected={selected} onSelect={setSelected} className="hidden lg:block" />
        <Drawing diagram={diagram} direction="column" selected={selected} onSelect={setSelected} className="mx-auto max-w-sm lg:hidden" />
      </div>
      <Details diagram={diagram} selected={selected} />
    </figure>
  );
}

interface DrawingProps {
  diagram: Diagram;
  direction: Direction;
  selected: Selection;
  onSelect: (selection: Selection) => void;
  className: string;
}

function Drawing({ diagram, direction, selected, onSelect, className }: DrawingProps) {
  const { width, height, boxes, lines } = layOut(diagram, direction);
  const node = selected && "node" in selected ? selected.node : null;
  const edge = selected && "edge" in selected ? selected.edge : null;

  const isLineOn = (line: DiagramEdge) => line === edge || line.from === node?.id || line.to === node?.id;
  const isBoxOn = (box: DiagramNode) => box === node || box.id === edge?.from || box.id === edge?.to;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={diagram.caption} className={`h-auto w-full ${className}`}>
      {lines.map((line) => {
        const isOn = isLineOn(line.edge);
        return (
          <g
            key={`${line.edge.from}-${line.edge.to}`}
            onPointerEnter={() => onSelect({ edge: line.edge })}
            className={isOn ? "text-ink" : "text-muted"}
          >
            <path d={line.path} fill="none" stroke="transparent" strokeWidth="22" />
            <path d={line.path} fill="none" stroke="currentColor" strokeWidth={isOn ? 2.5 : 1.5} />
            <path d={line.arrows.join("")} fill="currentColor" />
            {line.label.lines.map(({ text, y }) => (
              <text
                key={text}
                x={line.label.x}
                y={y}
                textAnchor={line.label.anchor}
                className={`fill-current stroke-panel text-[12.5px] ${isOn ? "font-semibold" : "font-medium"}`}
                strokeWidth="5"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {text}
              </text>
            ))}
          </g>
        );
      })}

      {boxes.map(({ node: box, x, y, width: boxWidth, height: boxHeight }) => {
        const isOn = isBoxOn(box);
        const label = wrap(box.label, boxWidth / 8.7); // about 8.7px per character
        const firstLine = y + boxHeight / 2 + 4 - (label.length * 16) / 2;
        return (
          <g
            key={box.id}
            role="button"
            tabIndex={0}
            aria-label={`${box.label} ${box.kind}. ${box.detail}`}
            aria-pressed={box === node}
            onPointerEnter={() => onSelect({ node: box })}
            onFocus={() => onSelect({ node: box })}
            onClick={() => onSelect({ node: box })}
            className="cursor-pointer outline-none"
          >
            <rect
              x={x}
              y={y}
              width={boxWidth}
              height={boxHeight}
              rx="3"
              strokeWidth={isOn ? 2.5 : 1.5}
              strokeDasharray={box.external && !isOn ? "4 4" : undefined}
              className={`stroke-ink ${box === node ? "fill-ink" : box.external ? "fill-panel" : "fill-ground"}`}
            />
            {[...label, box.kind].map((text, index) => (
              <Fragment key={text}>
                {/* This space isn't drawn. It stops the lines running together when software reads them. */}{" "}
                <text
                  x={x + boxWidth / 2}
                  y={firstLine + index * 16}
                  textAnchor="middle"
                  className={`${box === node ? "fill-ground" : "fill-ink"} ${index < label.length ? "text-[14px] font-semibold" : "text-[12.5px]"}`}
                >
                  {text}
                </text>
              </Fragment>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function Details({ diagram, selected }: { diagram: Diagram; selected: Selection }) {
  const nameOf = (id: string) => diagram.nodes.find((node) => node.id === id)?.label ?? id;

  // Screen readers get the same text from each box's label, so this panel is only for sighted readers.
  return (
    <div aria-hidden className="mt-4 min-h-36">
      {!selected && <p className="text-muted">Point at, tap or tab to any part to see what it does.</p>}
      {selected && "edge" in selected && (
        <>
          <p className="text-lg font-bold">
            {nameOf(selected.edge.from)} {selected.edge.both ? "↔" : "→"} {nameOf(selected.edge.to)}
          </p>
          <p className="voice mt-1 first-letter:uppercase">{selected.edge.detail ?? selected.edge.label}</p>
        </>
      )}
      {selected && "node" in selected && (
        <>
          <p className="text-lg font-bold">{selected.node.label}</p>
          <p className="voice mt-1 max-w-[60ch]">{selected.node.detail}</p>
          <ul className="mt-3 grid gap-x-8 gap-y-1 text-[0.9375rem] text-muted sm:grid-cols-2">
            {diagram.edges
              .filter(({ from, to }) => from === selected.node.id || to === selected.node.id)
              .map((edge) => (
                <li key={`${edge.from}-${edge.to}`}>
                  {edge.both ? "To and from" : edge.from === selected.node.id ? "To" : "From"}{" "}
                  {nameOf(edge.from === selected.node.id ? edge.to : edge.from)}: {edge.label}
                </li>
              ))}
          </ul>
        </>
      )}
    </div>
  );
}
