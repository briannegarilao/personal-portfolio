"use client";

import { useSyncExternalStore } from "react";
import { MotionIcon } from "@/components/ui/MotionIcon";

// The choice lives on <html> (set before first paint from localStorage), so the button just follows it.
function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => watch.disconnect();
}
const read = () => document.documentElement.dataset.motion === "reduced";

// Reduces the transitions and slide-ins across the page. The hero picture keeps reacting to the pointer.
export function MotionToggle() {
  const reduced = useSyncExternalStore(subscribe, read, () => false);

  function toggle() {
    const next = !reduced;
    if (next) document.documentElement.dataset.motion = "reduced";
    else delete document.documentElement.dataset.motion;
    try {
      if (next) localStorage.setItem("motion", "reduced");
      else localStorage.removeItem("motion");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      aria-label="Reduce motion"
      title={reduced ? "Motion reduced. Click to turn it back on" : "Reduce motion"}
      className="flex h-6 w-6 cursor-pointer items-center justify-center hover:text-accent"
    >
      <MotionIcon still={reduced} />
    </button>
  );
}
