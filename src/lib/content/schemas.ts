import { z } from "zod";

const text = z.coerce.string();

export const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  year: text,
  stack: z.array(z.string()),
  cover: z.string().optional(),
  coverHover: z.string().optional(),
  repo: z.url().optional(),
  demo: z.url().optional(),
});

export const competitionSchema = z.object({
  title: z.string(),
  event: z.string(),
  placement: z.string(),
  year: text,
  summary: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  cover: z.string().optional(),
  coverHover: z.string().optional(),
  // "YYYY-MM", only used to order entries from the same year.
  date: z.string().optional(),
  // File name of a project that already tells this story.
  project: z.string().optional(),
});

export const certificationSchema = z.object({
  title: z.string(),
  issuer: z.string(),
  year: text, // shown on the page, for example "November 2026"
  date: z.string(), // "2026-11", used for sorting
  credentialId: z.string().optional(),
  cover: z.string().optional(),
  coverHover: z.string().optional(),
  url: z.url().optional(),
});

export const experienceSchema = z.object({
  organization: z.string(),
  role: z.string(),
  start: text,
  end: text,
  summary: z.string(),
  highlights: z.array(z.string()),
});
