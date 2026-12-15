"use client";

import { useEffect, useRef, useState } from "react";
import { layers, work, type WorkId } from "@/config/stack";

type Selection = { kind: "tool" | "work"; id: string };

const tools = layers.flatMap((layer) => layer.tools);

export function StackMap() {
  const [pinned, setPinned] = useState<Selection>({ kind: "work", id: "lakehouse" });
  const [preview, setPreview] = useState<Selection | null>(null);
  const [lines, setLines] = useState<string[]>([]);
  const map = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  const { kind, id } = preview ?? pinned;
  const tool = kind === "tool" ? tools.find((item) => item.name === id) : undefined;
  const workIds = (tool ? tool.usedIn : [id]) as WorkId[];
  const lit = new Set(
    tools.filter((item) => item.usedIn.some((w) => workIds.includes(w))).map((item) => item.name),
  );

  // Connectors: a chain through a project's tools, or spokes from one tool to the tools used with it.
  useEffect(() => {
    const box = map.current;
    if (!box) return;
    const draw = () => {
      const origin = box.getBoundingClientRect();
      const points = [...box.querySelectorAll<HTMLElement>("[data-lit='true']")].map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          name: node.dataset.tool,
          x: rect.left - origin.left + rect.width / 2,
          y: rect.top - origin.top + rect.height / 2,
        };
      });
      const hub = kind === "tool" ? points.find((point) => point.name === id) : undefined;
      const pairs = hub
        ? points.filter((point) => point !== hub).map((point) => [hub, point])
        : points.slice(1).map((point, i) => [points[i], point]);
      setLines(
        pairs.map(([a, b]) => {
          const mid = (a.y + b.y) / 2;
          return `M${a.x} ${a.y}C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
        }),
      );
    };
    const observer = new ResizeObserver(draw); // also fires once on observe
    observer.observe(box);
    return () => observer.disconnect();
  }, [kind, id]);

  // A short pause before previewing, so sweeping the pointer across does not flicker.
  const handlers = (next: Selection) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setPreview(next), 140);
    },
    onPointerLeave: () => {
      window.clearTimeout(timer.current);
      setPreview(null);
    },
    onClick: () => {
      setPinned(next);
      setPreview(null);
    },
    "aria-pressed": pinned.kind === next.kind && pinned.id === next.id,
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(work).map(([workId, label]) => (
            <button
              key={workId}
              type="button"
              className="stack-chip"
              data-lit={workIds.includes(workId as WorkId)}
              {...handlers({ kind: "work", id: workId })}
            >
              {label}
            </button>
          ))}
        </div>

        <div ref={map} className="relative isolate mt-6">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full">
            {lines.map((d) => (
              <path key={d} d={d} pathLength={1} className="stack-line" />
            ))}
          </svg>
          {layers.map((layer) => (
            <div key={layer.name} className="grid gap-3 border-t border-line py-6 sm:grid-cols-[7rem_1fr]">
              <h3 className="font-mono text-xs uppercase text-muted">{layer.name}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-3">
                {layer.tools.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      className="stack-node"
                      data-tool={item.name}
                      data-lit={lit.has(item.name)}
                      data-current={tool?.name === item.name}
                      {...handlers({ kind: "tool", id: item.name })}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="frame sticky bottom-2 self-end bg-background p-3 lg:p-5 lg:top-24 lg:bottom-auto lg:self-start">
        <div key={`${kind}-${id}`} className="stack-detail">
          <p className="font-mono text-xs uppercase text-muted">{tool ? "Tool" : "Project or role"}</p>
          <h3 className="mt-2 text-2xl font-bold">{tool ? tool.name : work[id as WorkId]}</h3>
          {tool ? (
            <>
              <p className="mt-3">{tool.note}</p>
              <p className="mt-4 font-mono text-xs text-muted">
                Used in: {tool.usedIn.map((w) => work[w]).join(" / ")}
              </p>
            </>
          ) : (
            <p className="mt-3 font-mono text-sm text-muted max-lg:hidden">{[...lit].join(" / ")}</p>
          )}
        </div>
      </div>
    </div>
  );
}
