/* eslint-disable @next/next/no-img-element */
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Course card photo that fills its box. next/image is `unoptimized` on this
 * site, so it always sends the full 1024px JPG/PNG. This picks a ready-made
 * webp copy instead: `<name>-720.webp` for phones and cards,
 * `<name>-1024.webp` for wide boxes. A new course photo needs both copies.
 */
export function CoursePhoto({
  src,
  alt,
  className,
  priority = false,
  desktopWidth = "576px",
  ...rest
}: Omit<ComponentProps<"img">, "src"> & {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  desktopWidth?: string;
}) {
  const base = src.replace(/\.(jpe?g|png|webp)$/, "");
  return (
    <img
      {...rest}
      src={`${base}-1024.webp`}
      srcSet={`${base}-720.webp 720w, ${base}-1024.webp 1024w`}
      // 240px on phones keeps 3x screens on the 720px copy
      sizes={`(max-width: 767px) 240px, ${desktopWidth}`}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("absolute inset-0 h-full w-full", className)}
    />
  );
}
