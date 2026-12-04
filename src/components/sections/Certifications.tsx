import { Section } from "@/components/ui/Section";
import { getCertifications } from "@/lib/content/load";

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      {getCertifications().map((item) => (
        <li key={item.slug} className="border-t border-foreground pt-4">
          <h3 className="text-xl font-bold">{item.title}</h3>
          <p className="text-muted">
            {item.issuer}, {item.year}
          </p>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block underline underline-offset-4 hover:text-accent"
            >
              Verify
            </a>
          )}
        </li>
      ))}
    </Section>
  );
}
