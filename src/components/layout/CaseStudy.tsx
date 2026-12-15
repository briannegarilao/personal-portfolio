import { ThemedImg, ThemedPicture } from "@/components/ui/ThemedPicture";
import type { CaseArt } from "@/lib/content/art";

type CaseStudyProps = {
  art?: CaseArt;
  title: string;
  summary: string;
  facts: [term: string, value: string][];
  links?: { label: string; href?: string }[];
  children: React.ReactNode;
};

export const caseStudyTitleId = "case-study-title";

export function CaseStudy({
  title,
  summary,
  facts,
  links = [],
  art,
  children,
}: CaseStudyProps) {
  return (
    <>
      <h1 id={caseStudyTitleId} className="text-4xl font-bold sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-xl text-muted">{summary}</p>
      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {" "}
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="text-sm text-muted">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex gap-6">
        {links
          .filter((link) => link.href)
          .map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
      </ul>
      {art && (
        <ThemedPicture>
          <source media="(max-width: 640px)" srcSet={art.bannerMobile} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art.banner} width={2000} height={640} alt="" className="case-art mt-8" />
        </ThemedPicture>
      )}
      <article className="case-study mt-8">{children}</article>
      {art && (
        <ThemedImg src={art.closing} width={1600} height={1000} alt="" className="case-art mt-12" />
      )}
    </>
  );
}
