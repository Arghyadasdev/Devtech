import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedMarqueeHeroProps {
  title: React.ReactNode;
  description: string;
  images: string[];
  className?: string;
}

/** A statement beside its supporting copy, above a slow, seamless image band. */
export function AnimatedMarqueeHero({ title, description, images, className }: AnimatedMarqueeHeroProps) {
  return (
    <section className={cn("band tone-light", className)}>
      <div className="container band-copy rise">
        <h2 className="title">{title}</h2>
        <p className="lead">{description}</p>
      </div>
      {/* Decorative. Rendered twice so the -50% loop never shows a seam. */}
      <div className="band-track" aria-hidden="true">
        {[...images, ...images].map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={src} alt="" width={300} height={375} loading="lazy" decoding="async" />
        ))}
      </div>
    </section>
  );
}
