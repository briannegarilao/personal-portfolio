import { Section } from "@/components/ui/Section";
import { getExperience } from "@/lib/content/load";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {getExperience().map((job) => (
        <li key={job.slug} data-reveal>
          <div className="focus-item grid gap-2 border-t border-foreground pt-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <p className="text-sm text-muted">
            {job.start} to {job.end}
          </p>
          <div>
            <h3 className="text-xl font-bold">{job.organization}</h3>
            <p>{job.role}</p>
            <p className="mt-2 text-muted">{job.summary}</p>
            <ul className="mt-4 list-[square] space-y-1 pl-5">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          </div>
        </li>
      ))}
    </Section>
  );
}
