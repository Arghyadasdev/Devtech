"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Stats from "@/components/Stats";
import { BlackHoleHeroSection } from "@/components/ui/blackhole-hero-section";

function useNarrow(query = "(max-width: 767px)") {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const sync = () => setNarrow(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, [query]);
  return narrow;
}

export default function Hero() {
  const narrow = useNarrow();

  return (
    <section id="hero" style={{ minHeight: "100svh", position: "relative" }}>
      <BlackHoleHeroSection
        focus={narrow ? [0.5, 0.78] : [0.72, 0.46]}
        scrim={narrow ? "top" : "left"}
        scrimStrength={0.88}
        distance={24}
        elevation={narrow ? -7 : -5.5}
        fov={narrow ? 58 : 42}
        hotColor="#EEFFD6"
        midColor="#69E219"
        coolColor="#1a4a05"
        glow={1}
        steps={narrow ? 200 : 280}
        resolution={narrow ? 0.55 : 0.65}
        style={{ minHeight: "100svh" }}
      >
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 className="display">
              Technology
              <br />
              solutions
              <br />
              <span className="gradient-text">built to scale.</span>
            </h1>
            <p className="lead">
              Dev Technology builds modern software, cloud infrastructure, AI
              solutions and digital products that grow with your business.
            </p>
            <div className="actions">
              <Link href="/#contact" className="btn-violet">
                Start a project <ArrowRight size={17} />
              </Link>
              <Link href="/#projects" className="btn-outline">
                View our work
              </Link>
            </div>
          </div>
          <Stats />
        </div>
      </BlackHoleHeroSection>
    </section>
  );
}
