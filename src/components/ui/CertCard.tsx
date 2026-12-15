import { ThemedImage } from "@/components/ui/ThemedImage";

type CertCardProps = {
  title: string;
  issuer: string;
  year: string;
  index: number;
  credentialId?: string;
  url?: string;
  cover?: string;
  coverHover?: string;
};

const BANDS = [0, 1, 2, 3, 4, 5];
const SIZES = "(min-width: 640px) 13rem, 7rem";

// Same picture box as the project and competition rows, without the link around it.
export function CertCard({ title, issuer, year, index, credentialId, url, cover, coverHover }: CertCardProps) {
  return (
    <div className="card block">
      <p className="flex justify-between gap-4 border-t border-foreground pt-2 font-mono text-xs uppercase">
        <span>
          {String(index + 1).padStart(2, "0")} {"///"} {year}
        </span>
        <span className="text-right">[{issuer}]</span>
      </p>
      <div className="mt-3 grid grid-cols-[7rem_1fr] gap-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
        <div className="card-frame self-start">
          <div className="relative aspect-4/3 overflow-hidden bg-white">
            {cover && <ThemedImage src={cover} alt="" fill sizes={SIZES} className="card-base object-cover" />}
            {cover && coverHover && (
              <>
                {BANDS.map((band) => (
                  <div key={band} className="card-band" style={{ "--band": band } as React.CSSProperties}>
                    <ThemedImage src={coverHover} alt="" fill sizes={SIZES} className="object-cover" />
                  </div>
                ))}
                <div className="card-echo">
                  <ThemedImage src={cover} alt="" fill sizes={SIZES} className="object-cover" />
                </div>
              </>
            )}
          </div>
          {["tl", "tr", "bl", "br"].map((corner) => (
            <span key={corner} aria-hidden="true" className={`card-cross card-cross-${corner}`} />
          ))}
        </div>
        <div className="min-w-0">
          <h3 className="card-title text-lg font-bold sm:text-xl" data-text={title}>
            <span>{title}</span>
          </h3>
          {credentialId && <p className="mt-1 font-mono text-xs text-muted">ID {credentialId}</p>}
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block underline underline-offset-4 hover:text-accent"
            >
              Verify
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
