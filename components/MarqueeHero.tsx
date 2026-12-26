import { AnimatedMarqueeHero } from "@/components/ui/hero-3";

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=600&h=750&fit=crop&q=75&auto=format`;

const IMAGES = [
  "1518770660439-4636190af475",
  "1504639725590-34d0984388bd",
  "1451187580459-43490279c0fa",
  "1498050108023-c5249f4df085",
  "1550751827-4bd374c3f58b",
  "1460925895917-afdab827c52f",
].map(unsplash);

export default function MarqueeHero() {
  return (
    <AnimatedMarqueeHero
      title="We build products people actually use."
      description="From startups to enterprises, more than 50 businesses rely on Dev Technology to ship their software, run their cloud infrastructure and put AI to work."
      images={IMAGES}
    />
  );
}
