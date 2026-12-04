import { CompetitionCaseStudy } from "@/components/case-studies/CompetitionCaseStudy";
import { caseStudyTitleId } from "@/components/layout/CaseStudy";
import { Modal } from "@/components/ui/Modal";
import { getSlugs } from "@/lib/content/load";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSlugs("competitions").map((slug) => ({ slug }));
}

export default async function CompetitionModal({ params }: Props) {
  const { slug } = await params;

  return (
    <Modal key={slug} labelledBy={caseStudyTitleId}>
      <CompetitionCaseStudy slug={slug} />
    </Modal>
  );
}
