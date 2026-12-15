"use client";

import { useEffect } from "react";

// Brings [data-reveal] elements in as they scroll into view, one after another.
// An element starts once a tenth of it is inside the window, so tall rows are seen arriving.
export function Reveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const element = entry.target as HTMLElement;
            element.style.transitionDelay = `${order * 160}ms`;
            element.dataset.shown = "";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
