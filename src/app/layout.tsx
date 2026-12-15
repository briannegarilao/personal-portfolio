import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Loader } from "@/components/ui/Loader";
import { SmearFilters } from "@/components/ui/SmearFilters";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: `${site.name} | ${site.role}`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.description,
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

// Runs before the first paint so a saved dark theme does not flash white.
const themeScript = `document.documentElement.dataset.js="";document.documentElement.dataset.loader=Math.random()<.5?"butterfly":"orchid";try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark";if(localStorage.getItem("motion")==="reduced")document.documentElement.dataset.motion="reduced"}catch{}`;

type LayoutProps = Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>;

export default function RootLayout({ children, modal }: LayoutProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <Loader />
        <SmearFilters />
        <Header />
        {children}
        <Footer />
        {modal}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
