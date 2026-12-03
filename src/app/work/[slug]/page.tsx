import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { getProject, getProjectSlugs } from "@/lib/content/load";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary } = getProject((await params).slug);
  return { title: `${title} | ${site.name}`, description: summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);
  const links = [
    { label: "Repository", href: project.repo },
    { label: "Live demo", href: project.demo },
  ].filter((link) => link.href);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/#work"
        className="underline underline-offset-4 hover:text-accent"
      >
        Back to work
      </Link>
      <h1 className="mt-12 font-display text-5xl font-bold">{project.title}</h1>
      <p className="mt-4 text-xl text-muted">{project.summary}</p>
      <dl className="mt-10 grid gap-4 sm:grid-cols-[1fr_1fr_2fr]">
        {[
          ["Role", project.role],
          ["Year", project.year],
          ["Stack", project.stack.join(", ")],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-sm text-muted">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {links.length > 0 && (
        <ul className="mt-6 flex gap-6">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="underline underline-offset-4 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <article className="case-study mt-8">
        <Content />
      </article>
    </main>
  );
}
