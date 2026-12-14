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

    import("@/config/heroArt").then(({ heroArt }) => {
      if (cancelled) return;
      const field = createAsciiField(canvasEl, heroArt, heroAscii);
      let onScreen = true;
      let pointer: { x: number; y: number } | null = null;

      const readInk = () => {
        field.setInk(getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "#0e0e10");
      };

      // Big enough to show the flower, a little taller than the hero, and never wider than about half the window.
      const fit = () => {
        const wide = innerWidth >= 1024;
        const height = wide
          ? Math.min(hero.clientHeight * 1.1, (innerWidth * 0.52) / 0.72)
          : hero.clientHeight * 0.9;
        readInk();
        const size = field.resize(Math.max(height, 360));
        boxEl.style.width = `${size.width}px`;
        boxEl.style.height = `${size.height}px`;
      };

      const sync = () => {
        if (onScreen && !document.hidden) field.start();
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

      const resizeWatch = new ResizeObserver(() => {
        fit();
        sync();
      });
      const view = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      });
      const themeWatch = new MutationObserver(readInk);

      fit();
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
