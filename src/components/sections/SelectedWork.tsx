import Link from "next/link";
import { featuredProjects } from "@/config/home";
import { getProject } from "@/lib/content/load";

export function SelectedWork() {
  const projects = featuredProjects.map(getProject);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="font-display text-4xl font-bold">Selected work</h2>
      <ul className="mt-10 border-t border-foreground">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-foreground">
            <Link
              href={`/work/${project.slug}`}
              className="group grid gap-3 py-8 md:grid-cols-[2fr_3fr_auto] md:gap-8"
            >
              <h3 className="font-display text-2xl font-bold group-hover:text-accent">
                {project.title}
              </h3>
              <div>
                <p>{project.summary}</p>
                <p className="mt-2 text-sm text-muted">
                  {project.stack.join(", ")}
                </p>
              </div>
              <p className="text-sm text-muted">{project.year}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
