import { EntryCard } from "@/components/ui/EntryCard";
import { Section } from "@/components/ui/Section";
import { featuredProjects } from "@/config/home";
import { getProject } from "@/lib/content/load";

export function SelectedWork() {
  return (
    <Section id="work" title="Selected work">
      {featuredProjects.map(getProject).map((project, index) => (
        <li key={project.slug} className="card-reveal">
          <EntryCard
            {...project}
            index={index}
            tag={project.role}
            href={`/work/${project.slug}`}
          />
        </li>
      ))}
    </Section>
  );
}
