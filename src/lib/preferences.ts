"use client";

import { flushSync } from "react-dom";

/** The choice is an attribute on <html>, so CSS reacts to it directly. layout.tsx restores it before the first paint. */
export function toggleTheme() {
  const { dataset } = document.documentElement;
  const isDark = dataset.theme ? dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  dataset.theme = isDark ? "light" : "dark";
  try {
    localStorage.setItem("theme", dataset.theme);
  } catch {
    // Storage can be blocked. The choice still applies to this visit.
  }
}

/** Makes a change that resizes the page, then scrolls so `focus` doesn't move. */
export function keepInPlace(change: () => void, focus: Element) {
  // The change can remove or hide that element, so note its ancestors too and use the closest one left.
  const places: { element: Element; top: number }[] = [];
  for (let element: Element | null = focus; element; element = element.parentElement) {
    places.push({ element, top: element.getBoundingClientRect().top });
  }
  flushSync(change);
  const kept = places.find(({ element }) => element.getClientRects().length > 0);
  if (kept) window.scrollBy({ top: kept.element.getBoundingClientRect().top - kept.top, behavior: "instant" });
}
