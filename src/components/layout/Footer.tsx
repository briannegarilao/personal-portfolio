import { site } from "@/config/site";

const linkStyle = "underline underline-offset-8 hover:opacity-70";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-foreground text-background [&_:focus-visible]:outline-background"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold">Contact</h2>
        {site.email && (
          <p className="mt-8 text-2xl break-words sm:text-4xl">
            <a href={`mailto:${site.email}`} className={linkStyle}>
              {site.email}
            </a>
          </p>
        )}
        <ul className="mt-12 flex flex-wrap gap-8">
          {site.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={linkStyle}
              >
                {link.label}
              </a>
            </li>
          ))}
          {site.resume && (
            <li>
              <a href={site.resume} download className={linkStyle}>
                Download resume
              </a>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
