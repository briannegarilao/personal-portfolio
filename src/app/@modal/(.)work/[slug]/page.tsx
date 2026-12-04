import { ProjectCaseStudy } from "@/components/case-studies/ProjectCaseStudy";
import { caseStudyTitleId } from "@/components/layout/CaseStudy";
import { Modal } from "@/components/ui/Modal";
import { getSlugs } from "@/lib/content/load";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSlugs("projects").map((slug) => ({ slug }));
}

export default async function ProjectModal({ params }: Props) {
  const { slug } = await params;

  return (
    <Modal key={slug} labelledBy={caseStudyTitleId}>
      <ProjectCaseStudy slug={slug} />
    </Modal>
  );
}
