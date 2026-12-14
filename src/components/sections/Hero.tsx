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
            {site.name}
          </h1>
          <p className="mt-6 text-2xl">{site.role}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {hero.intro}
          </p>
          <ul className="mt-10 flex gap-8">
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
