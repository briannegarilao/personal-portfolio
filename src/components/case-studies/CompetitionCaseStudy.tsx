import { CaseStudy } from "@/components/layout/CaseStudy";
import { getCaseArt } from "@/lib/content/art";
import { getCompetition } from "@/lib/content/load";

export async function CompetitionCaseStudy({ slug }: { slug: string }) {
  const entry = getCompetition(slug);
  const { default: Content } = await import(
    `@/content/competitions/${slug}.mdx`
  );

  return (
    <CaseStudy
      title={entry.title}
      art={getCaseArt("competitions", slug)}
      summary={entry.summary}
      facts={[
        ["Event", entry.event],
        ["Placement", entry.placement],
        ["Role", entry.role],
        ["Year", entry.year],
        ["Stack", entry.stack.join(", ")],
      ]}
    >
      <Content />
    </CaseStudy>
  );
}
