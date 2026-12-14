import { EntryCard } from "@/components/ui/EntryCard";
import { Section } from "@/components/ui/Section";
import { getCompetitions } from "@/lib/content/load";

export function Competitions() {
  return (
    <Section id="competitions" title="Competitions">
      {getCompetitions().map((entry, index) => (
        <li key={entry.slug} className="card-reveal">
          <EntryCard
            {...entry}
            index={index}
            tag={entry.placement}
            href={
              entry.project
                ? `/work/${entry.project}`
                : `/competitions/${entry.slug}`
            }
            summary={`${entry.event}. ${entry.summary}`}
          />
        </li>
      ))}
    </Section>
  );
}
