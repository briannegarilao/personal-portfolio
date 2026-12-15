"use client";

import Image, { type ImageProps } from "next/image";
import { toDark, useDark } from "@/lib/dark";

// next/image that switches to the "-dark" twin of its file in dark mode.
export function ThemedImage({ src, alt, ...rest }: ImageProps & { src: string }) {
  const dark = useDark();
  return <Image src={dark ? toDark(src) : src} alt={alt} {...rest} />;
}
