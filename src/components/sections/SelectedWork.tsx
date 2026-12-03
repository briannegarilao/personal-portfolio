import { ProjectCard } from "@/components/ui/ProjectCard";
import { featuredProjects } from "@/config/home";
import { getProject } from "@/lib/content/load";

export function SelectedWork() {
  const projects = featuredProjects.map(getProject);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-bold">Selected work</h2>
      <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
