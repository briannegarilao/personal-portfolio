"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { LoaderArt } from "@/components/ui/LoaderArt";
import { MotionIcon } from "@/components/ui/MotionIcon";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const SHOW_MS = 5000; // the least time it stays up
const MAX_MS = 9000; // never hold the page longer than this
const LEAVE_MS = 700;

// A plain cover shown while the page settles. It also tells people about the motion button.
export function Loader() {
  const [state, setState] = useState<"showing" | "leaving" | "gone">("showing");

  useEffect(() => {
    const root = document.documentElement;
    let done = false;
    let timer = 0;
    const finish = () => {
      if (done) return;
      done = true;
      root.dataset.ready = "";
      window.dispatchEvent(new Event("site-ready"));
      setState("leaving");
      timer = window.setTimeout(() => setState("gone"), root.dataset.motion === "reduced" ? 0 : LEAVE_MS);
    };

    const minimum = new Promise<void>((resolve) => window.setTimeout(resolve, SHOW_MS));
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const cap = window.setTimeout(finish, MAX_MS);
    Promise.all([minimum, loaded]).then(finish);

    return () => {
      window.clearTimeout(cap);
      window.clearTimeout(timer);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div className="loader" data-leaving={state === "leaving" ? "" : undefined} role="status" aria-live="polite">
      <div className="loader-bleed" aria-hidden="true" />
      <LoaderArt />
      <div className="loader-top">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-end gap-4 px-6 text-sm">
          <MotionToggle />
          <ThemeToggle />
        </div>
      </div>
      <div className="loader-inner">
        <p className="font-bold">{site.name}</p>
        <div className="loader-track" aria-hidden="true">
          <div className="loader-bar" />
        </div>
        <p className="font-mono text-xs uppercase">Loading</p>
        <p className="loader-note text-sm text-muted">
          This site uses a lot of motion. To reduce it, use the <MotionIcon className="inline-block align-text-bottom" />{" "}
          icon at the top right.
        </p>
      </div>
    </div>
  );
}
