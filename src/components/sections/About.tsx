import { about } from "@/config/about";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <h2 data-reveal className="text-4xl font-bold">
        About
      </h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div data-reveal className="frame self-start px-6 py-10 sm:px-10">
          <p className="text-2xl leading-snug font-bold sm:text-4xl">{about.statement}</p>
          <div className="mt-10 border-t border-line pt-4">
            <p className="font-mono text-xs uppercase text-muted">Education</p>
            <p className="mt-2">{about.education.course}</p>
            <p className="text-muted">{about.education.school}</p>
          </div>
        </div>
        <ol className="focus-list">
          {about.principles.map((principle, index) => (
            <li key={principle.title} data-reveal>
              <div className="focus-item border-t border-foreground py-6">
                <p className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-bold">{principle.title}</h3>
                <p className="mt-2 text-muted">{principle.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
