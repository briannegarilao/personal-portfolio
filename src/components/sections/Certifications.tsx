import { CertCard } from "@/components/ui/CertCard";
import { Section } from "@/components/ui/Section";
import { getCertifications } from "@/lib/content/load";

export function Certifications() {
  const certifications = getCertifications();
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" title="Certifications">
      {certifications.map((item, index) => (
        <li key={item.slug} data-reveal>
          <CertCard {...item} index={index} />
        </li>
      ))}
    </Section>
  );
}
