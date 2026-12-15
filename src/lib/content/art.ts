import fs from "node:fs";
import path from "node:path";

export type CaseArt = { banner: string; bannerMobile: string; closing: string };

// Pictures for the top and bottom of a case study, if the folder has them:
// public/images/<folder>/{banner,banner-mobile,closing}.webp
export function getCaseArt(folder: "projects" | "competitions", slug: string): CaseArt | undefined {
  const dir = `/images/${folder}/${slug}`;
  const files = ["banner", "banner-mobile", "closing"].map((name) => `${dir}/${name}.webp`);
  const exists = files.every((file) => fs.existsSync(path.join(process.cwd(), "public", file)));
  return exists ? { banner: files[0], bannerMobile: files[1], closing: files[2] } : undefined;
}
