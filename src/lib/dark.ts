"use client";

import { useSyncExternalStore } from "react";

// Pictures have a dark twin next to them: cover-rest.webp has cover-rest-dark.webp.
// The twin is used while the page is in dark mode (html[data-theme="dark"], which the toggle and the saved choice set).
export const toDark = (src: string) => src.replace(/(\.[a-z0-9]+)(\?.*)?$/i, "-dark$1$2");

const listeners = new Set<() => void>();
let watcher: MutationObserver | null = null;

// One observer is shared by every picture on the page.
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!watcher) {
    watcher = new MutationObserver(() => listeners.forEach((fn) => fn()));
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      watcher?.disconnect();
      watcher = null;
    }
  };
}

const read = () => document.documentElement.dataset.theme === "dark";

export function useDark() {
  return useSyncExternalStore(subscribe, read, () => false);
}
