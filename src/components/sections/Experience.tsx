import { Section } from "@/components/ui/Section";
import { getExperience } from "@/lib/content/load";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {getExperience().map((job) => (
        <li key={job.slug} className="border-t border-foreground pt-4">
          <p className="text-sm text-muted">
            {job.start} to {job.end}
          </p>
          <h3 className="mt-2 text-2xl font-bold">{job.organization}</h3>
          <p>{job.role}</p>
          <p className="mt-4 text-muted">{job.summary}</p>
          <ul className="mt-4 list-[square] space-y-1 pl-5">
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </Section>
  );
}
