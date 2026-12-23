"use client"; // otherwise every link's prefetch also downloads the other page's main photo

import images from "@/lib/images.json";

type Entry = { width: number; height: number; widths?: number[] };
export type ImageName = keyof typeof images;

type Props = {
  name: ImageName;
  alt: string;
  /** How wide the picture is on the page, e.g. "(max-width: 800px) 100vw, 50vw". Count the parts that are cropped away too. */
  sizes?: string;
  /** Set on the one large picture at the top of a page. */
  first?: boolean;
  className?: string;
};

/** A photo or mark from public/images in the right size for the screen. */
export function Photo({ name, alt, sizes = "100vw", first, className }: Props) {
  const { width, height, widths } = images[name] as Entry;
  const src = widths
    ? `/images/${name}-${widths.at(-1)}.webp`
    : `/images/${name}.webp`;
  return (
    <img
      className={className}
      src={src}
      srcSet={widths?.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={widths ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      decoding="async"
    />
  );
}
