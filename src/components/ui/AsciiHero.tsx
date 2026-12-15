"use client";

import { useEffect, useRef } from "react";
import { heroAscii } from "@/config/heroAscii";
import { createAsciiField } from "@/lib/ascii-field";

// Draws the lily as a canvas of text. It sits behind the hero copy and may run down into the next section.
// The picture loads after the page does and pauses when it is off screen. It always animates, whatever the system motion setting says.
export function AsciiHero({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const boxEl = box.current;
    const canvasEl = canvas.current;
    const hero = boxEl?.parentElement;
    if (!boxEl || !canvasEl || !hero) return;

    let cancelled = false;
    let cleanup = () => {};

    // The art starts downloading at once. The picture is set up (blank) once the page has gone quiet behind the loading
    // screen, and only starts drawing when the loading screen leaves, so setting it up never costs a frame on screen.
    const ready =
      document.documentElement.dataset.ready !== undefined
        ? Promise.resolve()
        : new Promise<void>((resolve) => addEventListener("site-ready", () => resolve(), { once: true }));

    const quiet = new Promise<void>((resolve) => window.setTimeout(resolve, 1800));

    Promise.all([import("@/config/heroArt"), Promise.race([quiet, ready])]).then(([{ heroArt }]) => {
      if (cancelled) return;
      const field = createAsciiField(canvasEl, heroArt, heroAscii);
      let onScreen = true;
      let live = false; // true once the loading screen has left
      let pointer: { x: number; y: number } | null = null;

      const readInk = () => {
        field.setInk(getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "#0e0e10");
      };

      // Big enough to show the flower, a little taller than the hero, and never wider than about half the window.
      const fit = (draw = true) => {
        const wide = innerWidth >= 1024;
        const height = wide
          ? Math.min(hero.clientHeight * 1.1, (innerWidth * 0.52) / 0.72)
          : hero.clientHeight * 0.9;
        readInk();
        const size = field.resize(Math.max(height, 360), draw);
        boxEl.style.width = `${size.width}px`;
        boxEl.style.height = `${size.height}px`;
      };

      const sync = () => {
        if (live && onScreen && !document.hidden) field.start();
        else field.stop();
      };

      // Pointer position is measured when it is used, so scrolling without moving still lines up.
      const place = () => {
        if (!pointer) return field.setPointer(null, null);
        const r = boxEl.getBoundingClientRect();
        field.setPointer(pointer.x - r.left, pointer.y - r.top);
      };
      const move = (e: PointerEvent) => {
        pointer = { x: e.clientX, y: e.clientY };
        place();
      };
      const away = () => {
        pointer = null;
        place();
      };
      const touchEnd = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") away();
      };

      // The observer reports once when it starts; that first report is not a resize and must not cut the intro short.
      let firstReport = true;
      let settle = 0;
      const resizeWatch = new ResizeObserver(() => {
        if (firstReport) {
          firstReport = false;
          return;
        }
        // Wait until the size stops changing, so dragging the window edge does not repaint every frame.
        clearTimeout(settle);
        settle = window.setTimeout(() => {
          fit(live);
          sync();
        }, 120);
      });
      const view = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      });
      const themeWatch = new MutationObserver(readInk);

      // The rebuild draws the picture itself, so the first paint is skipped; with motion reduced the picture is just drawn.
      fit(false);
      ready.then(() => {
        if (cancelled) return;
        live = true;
        if (document.documentElement.dataset.motion === "reduced") field.reset();
        else field.playIntro();
        sync();
      });
      resizeWatch.observe(hero);
      view.observe(boxEl);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      addEventListener("pointermove", move);
      addEventListener("pointerup", touchEnd);
      addEventListener("scroll", place, { passive: true });
      document.documentElement.addEventListener("pointerleave", away);
      document.addEventListener("visibilitychange", sync);
      sync();

      cleanup = () => {
        field.destroy();
        clearTimeout(settle);
        resizeWatch.disconnect();
        view.disconnect();
        themeWatch.disconnect();
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", touchEnd);
        removeEventListener("scroll", place);
        document.documentElement.removeEventListener("pointerleave", away);
        document.removeEventListener("visibilitychange", sync);
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={box} data-ascii-art aria-hidden="true" className={className}>
      <canvas ref={canvas} className="pointer-events-none absolute" />
    </div>
  );
}
