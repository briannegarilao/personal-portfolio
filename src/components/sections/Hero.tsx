import { Sigil } from "@/components/ui/Sigil";
import { hero } from "@/config/home";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[2fr_1fr]">
      <div>
        <p className="font-mono text-sm text-accent">{site.role}</p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight font-stretch-125% sm:text-7xl">
          {site.name}
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          {hero.intro}
        </p>
        <ul className="mt-10 flex gap-8 border-t border-line pt-6">
          {site.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Sigil className="hidden h-[28rem] justify-self-end md:block" />
    </section>
  );
}
