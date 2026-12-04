import type { Metadata } from "next";
import { CompetitionCaseStudy } from "@/components/case-studies/CompetitionCaseStudy";
import { CasePage } from "@/components/layout/CasePage";
import { site } from "@/config/site";
import { getCompetition, getSlugs } from "@/lib/content/load";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("competitions").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary } = getCompetition((await params).slug);
  return { title: `${title} | ${site.name}`, description: summary };
}

export default async function CompetitionPage({ params }: Props) {
  const { slug } = await params;

  return (
    <CasePage backHref="/#competitions" backLabel="Back to competitions">
      <CompetitionCaseStudy slug={slug} />
    </CasePage>
  );
}
