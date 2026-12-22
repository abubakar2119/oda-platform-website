import Image from "next/image";

type ScreenshotProps = {
  /** Path under /public, for example /images/screenshots/name.png */
  src: string;
  /** Describes what the image shows, for screen-reader users. */
  alt: string;
  /** Visible caption. States what the image shows and what the data is. */
  caption: string;
  /** Intrinsic pixel size of the file, so space is reserved before it loads. */
  width: number;
  height: number;
  /** Sizes hint for the optimiser, matching the layout where it is used. */
  sizes?: string;
};

/**
 * A framed screenshot at its natural aspect ratio. The image scales to the
 * container width and keeps the ratio of its file, given by width and height.
 * Clicking it opens the file in a new tab, so small text stays readable without
 * any script.
 */
export function Screenshot({
  src,
  alt,
  caption,
  width,
  height,
  sizes = "(min-width: 1152px) 1152px, 100vw",
}: ScreenshotProps) {
  return (
    <figure className="m-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="block h-auto w-full"
        />
        <span className="sr-only"> (opens the full-size image in a new tab)</span>
      </a>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
}
