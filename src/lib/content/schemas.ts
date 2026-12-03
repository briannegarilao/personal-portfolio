import { z } from "zod";

export const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  year: z.coerce.string(),
  stack: z.array(z.string()),
  cover: z.string().optional(),
  repo: z.url().optional(),
  demo: z.url().optional(),
});

export type Project = z.infer<typeof projectSchema> & { slug: string };
