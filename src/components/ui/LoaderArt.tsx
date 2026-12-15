"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createAsciiField } from "@/lib/ascii-field";

// The picture on the loading screen: a text picture that builds in from the top right,
// twinkles, and scatters away from the pointer, like the one in the hero.
// Which picture is used is decided before first paint (html[data-loader]) so the layout never jumps.
type Kind = "butterfly" | "orchid";

const SETTINGS = {
  padCols: 60,
  padRows: 40,
  twinkle: 1,
  scatter: 1,
  flower: [],
  imageBox: { x: 0, y: 0, width: 100, height: 100 },
} as const;

const subscribe = () => () => {};
const readKind = (): Kind => (document.documentElement.dataset.loader === "butterfly" ? "butterfly" : "orchid");

export function LoaderArt() {
  const kind = useSyncExternalStore(subscribe, readKind, () => "orchid" as Kind);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const boxEl = box.current;
    const canvasEl = canvas.current;
    if (!boxEl || !canvasEl) return;
    let cancelled = false;
    let cleanup = () => {};

    import("@/config/loaderArt").then(({ butterflyArt, orchidArt }) => {
      if (cancelled) return;
      const art = kind === "butterfly" ? butterflyArt : orchidArt;
      const field = createAsciiField(canvasEl, art, SETTINGS);
      const aspect = (art[0].length * 0.55) / art.length; // width divided by height of the art
      let pointer: { x: number; y: number } | null = null;

      const readInk = () =>
        field.setInk(getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "#0e0e10");
      const fit = (draw = true) => {
        const narrow = innerWidth < 768;
        const widthCap = innerWidth * (narrow ? 0.9 : kind === "butterfly" ? 0.5 : 0.42);
        const height = Math.max(240, Math.min(innerHeight * (narrow ? 0.62 : 0.72), widthCap / aspect));
        readInk();
        const size = field.resize(height, draw);
        boxEl.style.width = `${size.width}px`;
        boxEl.style.height = `${size.height}px`;
      };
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
      let settle = 0;
      const onResize = () => {
        clearTimeout(settle);
        settle = window.setTimeout(() => fit(), 120);
      };
      const theme = new MutationObserver(readInk);

      // The build draws the picture itself, so the first paint is skipped; with motion reduced the picture is just drawn.
      const rebuild = document.documentElement.dataset.motion !== "reduced";
      fit(!rebuild);
      if (rebuild) field.playIntro(450, 450); // quick: the whole build takes under a second
      field.start();
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      addEventListener("pointermove", move);
      addEventListener("pointerup", touchEnd);
      addEventListener("resize", onResize);
      document.documentElement.addEventListener("pointerleave", away);

      cleanup = () => {
        field.destroy();
        clearTimeout(settle);
        theme.disconnect();
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", touchEnd);
        removeEventListener("resize", onResize);
        document.documentElement.removeEventListener("pointerleave", away);
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [kind]);

  return (
    <div ref={box} aria-hidden="true" className="loader-art max-md:opacity-40">
      <canvas ref={canvas} className="pointer-events-none absolute" />
    </div>
  );
}
