import { ThemedImage } from "@/components/ui/ThemedImage";
import Link from "next/link";

type EntryCardProps = {
  href: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  index: number;
  tag: string; // placement or role, shown in brackets
  cover?: string;
  coverHover?: string; // full color version, wiped in band by band on hover
};

const SIZES = "(min-width: 640px) 13rem, 7rem";
const BANDS = [0, 1, 2, 3, 4, 5];

export function EntryCard({
  href,
  title,
  year,
  summary,
  stack,
  index,
  tag,
  cover,
  coverHover,
}: EntryCardProps) {
  return (
    <Link href={href} scroll={false} className="card block">
      <p className="flex justify-between gap-4 border-t border-foreground pt-2 font-mono text-xs uppercase">
        <span>
          {String(index + 1).padStart(2, "0")} {"///"} {year}
        </span>
        <span className="text-right">[{tag}]</span>
      </p>

      <div className="mt-3 grid grid-cols-[7rem_1fr] gap-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
        <div className="card-frame self-start">
          <div className="relative aspect-4/3 overflow-hidden bg-white">
            {cover ? (
              <ThemedImage src={cover} alt="" fill sizes={SIZES} className="card-base object-cover" />
            ) : null}
            {cover && coverHover ? (
              <>
                {BANDS.map((band) => (
                  <div
                    key={band}
                    className="card-band"
                    style={{ "--band": band } as React.CSSProperties}
                  >
                    <ThemedImage src={coverHover} alt="" fill sizes={SIZES} className="object-cover" />
                  </div>
                ))}
                <div className="card-echo">
                  <ThemedImage src={cover} alt="" fill sizes={SIZES} className="object-cover" />
                </div>
              </>
            ) : null}
          </div>
          {["tl", "tr", "bl", "br"].map((corner) => (
            <span key={corner} aria-hidden="true" className={`card-cross card-cross-${corner}`} />
          ))}
        </div>

        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="card-title text-lg font-bold sm:text-xl" data-text={title}>
              <span>{title}</span>
            </h3>
            <p aria-hidden="true" className="card-cta hidden shrink-0 font-mono text-xs font-bold uppercase text-accent md:block">
              View case study
            </p>
          </div>
          <p className="mt-1 text-sm text-muted sm:text-base">{summary}</p>
          <p className="mt-2 hidden font-mono text-xs text-muted sm:block">{stack.join(" / ")}</p>
        </div>
      </div>
    </Link>
  );
}
