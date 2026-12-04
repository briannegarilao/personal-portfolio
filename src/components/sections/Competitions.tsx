import { EntryCard } from "@/components/ui/EntryCard";
import { Section } from "@/components/ui/Section";
import { getCompetitions } from "@/lib/content/load";

export function Competitions() {
  return (
    <Section id="competitions" title="Competitions">
      {getCompetitions().map((entry) => (
        <li key={entry.slug}>
          <EntryCard
            {...entry}
            href={
              entry.project
                ? `/work/${entry.project}`
                : `/competitions/${entry.slug}`
            }
            summary={`${entry.placement}, ${entry.event}. ${entry.summary}`}
          />
        </li>
      ))}
    </Section>
  );
}
