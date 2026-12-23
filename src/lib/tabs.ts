import { useId, useRef, useState, type KeyboardEvent } from "react";

const STEP: Partial<Record<string, number>> = { ArrowRight: 1, ArrowLeft: -1 };

/** Props for a row of tabs sharing one panel, with arrow, Home and End keys. */
export function useTabs(count: number, initial = 0) {
  const [selected, setSelected] = useState(initial);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const select = (index: number) => {
    setSelected(index);
    buttons.current[index]?.focus();
    buttons.current[index]?.closest("dialog")?.scrollTo({ top: 0 });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (step) select((selected + step + count) % count);
    else if (event.key === "Home") select(0);
    else if (event.key === "End") select(count - 1);
    else return;
    event.preventDefault();
  };

  return {
    selected,
    list: { role: "tablist", onKeyDown } as const,
    tab: (index: number) =>
      ({
        ref: (button: HTMLButtonElement | null) => {
          buttons.current[index] = button;
        },
        type: "button",
        role: "tab",
        id: `${id}-tab-${index}`,
        "aria-controls": `${id}-panel`,
        "aria-selected": index === selected,
        tabIndex: index === selected ? 0 : -1,
        onClick: () => select(index),
      }) as const,
    panel: { role: "tabpanel", tabIndex: 0, id: `${id}-panel`, "aria-labelledby": `${id}-tab-${selected}` } as const,
  };
}
