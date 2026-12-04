import Link from "next/link";

type CasePageProps = {
  backHref: string;
  backLabel: string;
  children: React.ReactNode;
};

export function CasePage({ backHref, backLabel, children }: CasePageProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href={backHref}
        className="underline underline-offset-4 hover:text-accent"
      >
        {backLabel}
      </Link>
      <div className="mt-12">{children}</div>
    </main>
  );
}
