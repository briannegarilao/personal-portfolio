"use client";

import { Children, cloneElement, isValidElement, type ComponentProps } from "react";
import { toDark, useDark } from "@/lib/dark";

type Source = { src?: string; srcSet?: string };

// A <picture> whose <source> and <img> files switch to their "-dark" twins in dark mode.
// It is also what the <picture> tags inside the case study text become (see mdx-components.tsx).
export function ThemedPicture({ children, ...rest }: ComponentProps<"picture">) {
  const dark = useDark();
  return (
    <picture {...rest}>
      {dark
        ? Children.map(children, (child) => {
            if (!isValidElement<Source>(child)) return child;
            const { src, srcSet } = child.props;
            return cloneElement(child, {
              ...(src ? { src: toDark(src) } : {}),
              ...(srcSet ? { srcSet: toDark(srcSet) } : {}),
            });
          })
        : children}
    </picture>
  );
}

export function ThemedImg({ src, alt = "", ...rest }: ComponentProps<"img"> & { src: string }) {
  const dark = useDark();
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={dark ? toDark(src) : src} alt={alt} {...rest} />;
}
