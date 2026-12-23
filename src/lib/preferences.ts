"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type ReadingMode = "scan" | "deep";

// Both preferences live as data attributes on <html>, so CSS can react to them without a render.
// layout.tsx restores saved values before the first paint.
const listeners = new Set<() => void>();

function save(key: "theme" | "mode", value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked. The choice still applies to this visit.
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useReadingMode = () =>
  useSyncExternalStore<ReadingMode>(
    subscribe,
    () => (document.documentElement.dataset.mode === "deep" ? "deep" : "scan"),
    () => "scan",
  );

export const setReadingMode = (mode: ReadingMode) => keepInPlace(() => save("mode", mode));

export function toggleTheme() {
  const { theme } = document.documentElement.dataset;
  const isDark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  save("theme", isDark ? "light" : "dark");
}

/** Makes a change that resizes the page, then scrolls so what the reader was looking at doesn't move. */
export function keepInPlace(change: () => void, focus: Element | null = elementBeingRead()) {
  // The change can remove or hide that element, so note its ancestors too and use the closest one left.
  const places: { element: Element; top: number }[] = [];
  for (let element = focus; element; element = element.parentElement) {
    places.push({ element, top: element.getBoundingClientRect().top });
  }
  flushSync(change);
  const kept = places.find(({ element }) => element.getClientRects().length > 0);
  if (kept) window.scrollBy({ top: kept.element.getBoundingClientRect().top - kept.top, behavior: "instant" });
}

/** Whatever is just below the sticky header, a quarter of the way across so it isn't the gap between two cards. */
const elementBeingRead = () => document.elementFromPoint(window.innerWidth / 4, 160);
