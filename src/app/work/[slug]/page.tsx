import type { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/case-studies/ProjectCaseStudy";
import { CasePage } from "@/components/layout/CasePage";
import { site } from "@/config/site";
import { getProject, getSlugs } from "@/lib/content/load";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary } = getProject((await params).slug);
  return { title: `${title} | ${site.name}`, description: summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  return (
    <CasePage backHref="/#work" backLabel="Back to work">
      <ProjectCaseStudy slug={slug} />
    </CasePage>
  );
}
