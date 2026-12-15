import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";
import {
  certificationSchema,
  competitionSchema,
  experienceSchema,
  projectSchema,
} from "./schemas";

type Collection = "projects" | "competitions" | "certifications" | "experience";

const directory = (collection: Collection) =>
  path.join(process.cwd(), "src/content", collection);

// Files starting with "_" are templates and are skipped.
export function getSlugs(collection: Collection): string[] {
  return fs
    .readdirSync(directory(collection))
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function getEntry<T extends z.ZodObject>(
  collection: Collection,
  schema: T,
  slug: string,
) {
  const file = fs.readFileSync(
    path.join(directory(collection), `${slug}.mdx`),
    "utf8",
  );
  const result = schema.safeParse(matter(file).data);

  if (!result.success) {
    throw new Error(
      `Invalid header in ${collection}/${slug}.mdx:\n${result.error.message}`,
    );
  }

  return { ...(result.data as z.infer<T>), slug };
}

function getEntries<T extends z.ZodObject>(collection: Collection, schema: T) {
  return getSlugs(collection).map((slug) => getEntry(collection, schema, slug));
}

const newestFirst = (a: string, b: string) => b.localeCompare(a);

export const getProject = (slug: string) =>
  getEntry("projects", projectSchema, slug);

export const getCompetition = (slug: string) =>
  getEntry("competitions", competitionSchema, slug);

export const getCompetitions = () =>
  getEntries("competitions", competitionSchema).sort((a, b) =>
    newestFirst(a.date ?? a.year, b.date ?? b.year),
  );

export const getCertifications = () =>
  getEntries("certifications", certificationSchema).sort((a, b) =>
    newestFirst(a.date, b.date),
  );

export const getExperience = () =>
  getEntries("experience", experienceSchema).sort((a, b) =>
    Date.parse(b.start) - Date.parse(a.start), // "Mar 2026" style dates
  );
