import Image from "next/image";
import Link from "next/link";

type EntryCardProps = {
  href: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  cover?: string;
};

export function EntryCard({
  href,
  title,
  year,
  summary,
  stack,
  cover,
}: EntryCardProps) {
  return (
    <Link href={href} scroll={false} className="group block">
      <div className="relative aspect-4/3 overflow-hidden border border-foreground bg-line/40">
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-sm text-muted">
            [Placeholder] Cover image
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full justify-between gap-4 bg-foreground p-4 text-sm text-background transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none md:flex">
          <span>{stack.join(", ")}</span>
          <span className="shrink-0">View case study</span>
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-bold decoration-accent decoration-2 underline-offset-8 group-hover:underline">
          {title}
        </h3>
        <span className="text-sm text-muted">{year}</span>
      </div>
      <p className="mt-3 text-muted">{summary}</p>
      <p className="mt-2 text-sm md:hidden">{stack.join(", ")}</p>
    </Link>
  );
}
