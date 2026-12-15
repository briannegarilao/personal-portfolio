import Link from "next/link";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { getCertifications } from "@/lib/content/load";

export function Header() {
  // The Certifications section is hidden until there is at least one entry.
  const items = navigation.filter(
    (item) =>
      item.href !== "/#certifications" || getCertifications().length > 0,
  );

  return (
    <header className="load-down sticky top-0 z-10 h-(--header-height) border-b border-line bg-background">
      <div className="mx-auto flex h-full max-w-6xl flex-wrap content-center items-center justify-between gap-x-6 gap-y-3 px-6">
        <Link href="/" className="font-bold hover:text-accent">
          {site.name}
        </Link>
        <nav aria-label="Main" className="order-last w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex gap-5 py-1 text-sm whitespace-nowrap">
            {items.map((item) => (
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
        <div className="flex items-center gap-4">
          <MotionToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
