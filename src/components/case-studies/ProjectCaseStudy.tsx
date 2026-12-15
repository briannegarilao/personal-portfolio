import { CaseStudy } from "@/components/layout/CaseStudy";
import { getCaseArt } from "@/lib/content/art";
import { getProject } from "@/lib/content/load";

export async function ProjectCaseStudy({ slug }: { slug: string }) {
  const project = getProject(slug);
  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <CaseStudy
      title={project.title}
      summary={project.summary}
      facts={[
        ["Role", project.role],
        ["Year", project.year],
        ["Stack", project.stack.join(", ")],
      ]}
      art={getCaseArt("projects", slug)}
      links={[
        { label: "Repository", href: project.repo },
        { label: "Live demo", href: project.demo },
      ]}
    >
      <Content />
    </CaseStudy>
  );
}
