"use client";
import { useState } from "react";

/** Smaller copies for phones: local files, or resized by the CMS image host. */
export function sizesOf(src: string) {
  const own = src.match(/^\/images\/(.+)-\d+\.webp$/)?.[1];
  if (own)
    return (own === "hero" ? [480, 768, 1080, 1536] : [400, 760])
      .map((w) => "/images/" + own + "-" + w + ".webp " + w + "w")
      .join(", ");
  const hosted = src.match(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/.+)$/,
  );
  if (hosted)
    return [400, 760, 1080, 1536]
      .map(
        (w) =>
          hosted[1] +
          "c_limit,f_auto,q_auto,w_" +
          w +
          "/" +
          hosted[2] +
          " " +
          w +
          "w",
      )
      .join(", ");
}
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(min-width: 800px) 44vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  // Try the resized copies, then the original file, then show the description.
  const [stage, next] = useState(src ? 0 : 2);
  const set = stage === 0 ? sizesOf(src) : undefined;
  return (
    <div className={"photo " + className}>
      {stage > 1 ? (
        <span className="photo-alt">{alt}</span>
      ) : (
        <img
          key={stage}
          alt={alt}
          src={src}
          srcSet={set}
          width={1536}
          height={1024}
          sizes={set && sizes}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          onError={() => next(set ? 1 : 2)}
        />
      )}
    </div>
  );
}
