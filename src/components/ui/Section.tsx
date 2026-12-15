type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <h2 data-reveal className="text-4xl font-bold">{title}</h2>
      <ul className="card-list focus-list mt-10 flex flex-col gap-10">{children}</ul>
    </section>
  );
}
