import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getSlugs } from "@/lib/content/load";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];

  const paths = [
    "",
    ...getSlugs("projects").map((slug) => `/work/${slug}`),
    ...getSlugs("competitions").map((slug) => `/competitions/${slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
