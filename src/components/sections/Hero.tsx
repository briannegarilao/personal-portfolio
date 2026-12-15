import { AsciiHero } from "@/components/ui/AsciiHero";
import { hero } from "@/config/home";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--header-height))] items-center overflow-x-clip">
      <AsciiHero className="pointer-events-none absolute top-6 -right-24 -z-10 opacity-15 lg:right-6 lg:opacity-100" />
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="max-w-xl">
          <h1 className="font-display text-6xl font-bold leading-[0.95] sm:text-8xl">
            {site.name.split(" ").map((word, n) => (
              <span key={word} className="mask">
                <span className="mask-in" style={{ "--d": `${n * 140}ms` } as React.CSSProperties}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="load-in mt-6 text-2xl" style={{ "--d": "420ms" } as React.CSSProperties}>{site.role}</p>
          <p className="load-in mt-4 text-lg leading-relaxed text-muted" style={{ "--d": "600ms" } as React.CSSProperties}>
            {hero.intro}
          </p>
          <ul className="load-in mt-10 flex gap-8" style={{ "--d": "780ms" } as React.CSSProperties}>
            {site.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-8 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
