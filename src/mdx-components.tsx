import type { MDXComponents } from "mdx/types";
import { ThemedPicture } from "@/components/ui/ThemedPicture";

export function useMDXComponents(): MDXComponents {
  // The diagrams in a case study are written as <ThemedPicture> tags; in dark mode they swap to their dark twins.
  return { ThemedPicture };
}
