import { Section } from "@/components/ui/Section";
import { getCertifications } from "@/lib/content/load";

export function Certifications() {
  const certifications = getCertifications();
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" title="Certifications">
      {certifications.map((item) => (
        <li key={item.slug} data-reveal>
          <div className="focus-item border-t border-foreground pt-4">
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
          </div>
        </li>
      ))}
    </Section>
  );
}
