import Link from "next/link";
import { Check } from "lucide-react";
import AboutVideo from "@/components/AboutVideo";

const commitments = [
  "Senior engineering teams, no outsourcing",
  "Agile delivery with transparent communication",
  "Open-source stack, no vendor lock-in",
  "Post-launch support and SLA guarantees",
];

const facts = [
  { value: "50+", label: "Clients" },
  { value: "10+", label: "Countries" },
  { value: "99%", label: "Uptime SLA" },
];

export default function About() {
  return (
    <section id="about" className="section tone-light">
      <div className="container about-grid">
        <div className="rise">
          <h2 className="title">We build technology that moves businesses forward</h2>
          <p className="lead">
            Dev Technology is a technology solutions company. We work across development, cloud,
            AI, DevOps and IT consulting to turn ideas into reliable digital products.
          </p>
          <ul className="checks">
            {commitments.map((c) => (
              <li key={c}>
                <Check size={18} aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <Link href="/portfolio" className="btn-outline">
            Meet the founder
          </Link>
        </div>

        <div className="about-media rise">
          <AboutVideo />
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
