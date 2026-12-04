import { about } from "@/config/about";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-bold">About</h2>
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl>
          {about.facts.map((fact) => (
            <div key={fact.term} className="border-t border-foreground py-4">
              <dt className="text-sm text-muted">{fact.term}</dt>
              <dd className="mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
