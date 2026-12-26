import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";

const IMAGES = [
  "1526374965328-7f61d4dc18c5",
  "1531297484001-80022131f5a1",
  "1544197150-b99a580bb7a8",
  "1555949963-ff9fe0c870eb",
  "1517694712202-14dd9538aa97",
  "1558618666-fcd25c85cd64",
].map((id) => ({
  src: `https://images.unsplash.com/photo-${id}?w=400&h=560&fit=crop&q=75&auto=format`,
}));

export default function CTA() {
  return (
    <section className="ruled" style={{ borderBottom: "1px solid var(--border)" }}>
      <ImageStreamHero images={IMAGES} cards={9} speed={36} axis={50}>
        <div className="closing">
          <h2 className="display">
            Have an idea?
            <br />
            Let&apos;s build it.
          </h2>
          <p className="lead">
            Tell us about your project and we&apos;ll create a technology solution designed for your
            business.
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
      </ImageStreamHero>
    </section>
  );
}
