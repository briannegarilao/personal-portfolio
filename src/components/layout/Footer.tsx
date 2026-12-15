import { site } from "@/config/site";

const linkStyle = "underline underline-offset-8 hover:opacity-70";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-foreground text-background [&_:focus-visible]:outline-background"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-x-10 gap-y-3 px-6 py-10 md:flex-row md:items-baseline">
        <h2 className="text-2xl font-bold">Contact</h2>
        {site.email && (
          <a
            href={`mailto:${site.email}`}
            className={`${linkStyle} text-xl break-words sm:text-2xl md:flex-1`}
          >
            {site.email}
          </a>
        )}
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:ml-auto">
          {site.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer" className={linkStyle}>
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
