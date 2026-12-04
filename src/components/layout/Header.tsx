import Link from "next/link";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-10 h-(--header-height) border-b border-line bg-background">
      <div className="mx-auto flex h-full max-w-6xl flex-col justify-center gap-3 px-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="font-bold hover:text-accent">
          {site.name}
        </Link>
        <nav aria-label="Main" className="overflow-x-auto">
          <ul className="flex gap-5 py-1 text-sm whitespace-nowrap">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="underline-offset-8 hover:text-accent hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
