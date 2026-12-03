import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectSchema, type Project } from "./schemas";

const projectsDir = path.join(process.cwd(), "src/content/projects");

// Files starting with "_" are templates and are skipped.
export function getProjectSlugs(): string[] {
  return fs
    .readdirSync(projectsDir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getProject(slug: string): Project {
  const file = fs.readFileSync(path.join(projectsDir, `${slug}.mdx`), "utf8");
  const result = projectSchema.safeParse(matter(file).data);

  if (!result.success) {
    throw new Error(`Invalid header in ${slug}.mdx:\n${result.error.message}`);
  }

  return { slug, ...result.data };
}
