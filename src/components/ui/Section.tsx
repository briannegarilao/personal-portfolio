type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-bold">{title}</h2>
      <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">{children}</ul>
    </section>
  );
}
