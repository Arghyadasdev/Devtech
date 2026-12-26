"use client";

import { useEffect, useRef, useState } from "react";
import Globe from "@/components/ui/globe";
import { cn } from "@/lib/utils";

export interface ScrollGlobeStep {
  id: string;
  title: string;
  description: string;
  features?: { title: string; description: string }[];
  /** Where the globe settles while this step is read. x is a % of its width. */
  globe: { x: number; scale: number };
}

/**
 * Copy scrolls past a globe that stays pinned beside it and shifts with each
 * step. The globe is position: sticky, so it cannot leave its own section.
 */
export function ScrollGlobe({ steps, className }: { steps: ScrollGlobeStep[]; className?: string }) {
  const [active, setActive] = useState(0);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    const items = Array.from(copy.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -49% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const { x, scale } = steps[active].globe;

  return (
    <section className={cn("reach-section", className)}>
      <div className="container reach">
        <div ref={copyRef}>
          {steps.map((step, i) => (
            <div key={step.id} id={step.id} className="reach-step" data-active={i === active}>
              <h2 className="title">{step.title}</h2>
              <p className="lead">{step.description}</p>
              {step.features && (
                <ul>
                  {step.features.map((f) => (
                    <li key={f.title}>
                      <strong>{f.title}</strong>
                      {f.description}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="reach-stage" aria-hidden="true">
          <div className="reach-globe" style={{ transform: `translateX(${x}%) scale(${scale})` }}>
            <Globe />
          </div>
        </div>
      </div>
    </section>
  );
}
