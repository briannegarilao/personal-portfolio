import { StackMap } from "@/components/ui/StackMap";

export function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-24">
      <h2 data-reveal className="text-4xl font-bold">
        Tech stack
      </h2>
      <p data-reveal className="mt-4 text-muted">
        Pick a tool to see how I used it, or a project to trace its tools.
      </p>
      <div data-reveal className="mt-10">
        <StackMap />
      </div>
    </section>
  );
}
