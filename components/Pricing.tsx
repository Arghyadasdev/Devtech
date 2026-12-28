import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "25,000",
    desc: "Landing pages and small business websites that need to launch fast.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form integration",
      "2 weeks delivery",
      "14 days support",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Growth",
    price: "50,000",
    desc: "Full-featured web apps and e-commerce for growing businesses.",
    features: [
      "Up to 15 pages / screens",
      "Custom backend & database",
      "Admin dashboard",
      "Payment gateway integration",
      "4–6 weeks delivery",
      "30 days support",
    ],
    cta: "Get started",
    featured: true,
  },
  {
    name: "Professional",
    price: "75,000",
    desc: "Production-grade platforms with cloud infrastructure and automation.",
    features: [
      "Unlimited pages / screens",
      "Cloud deployment (AWS/Azure)",
      "CI/CD pipeline setup",
      "API development & integrations",
      "6–8 weeks delivery",
      "60 days support",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Enterprise",
    price: "1,00,000",
    desc: "Custom software, AI solutions and large-scale system builds.",
    features: [
      "Fully custom architecture",
      "AI / ML integration",
      "Dedicated engineering team",
      "SLA-backed delivery",
      "Flexible timeline",
      "Ongoing maintenance plan",
    ],
    cta: "Talk to us",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section tone-light">
      <div className="container">
        <div className="head rise">
          <h2 className="title">Clear, affordable pricing</h2>
          <p className="lead">
            Plans from ₹25,000 to ₹1,00,000 and up, with no hidden fees. Every project starts with a
            free consultation to scope the right plan for you.
          </p>
        </div>

        <div className="plans rise">
          {plans.map((p) => (
            <div key={p.name} className="plan" data-featured={p.featured}>
              <h3>
                {p.name}
                {p.featured && <span>Most popular</span>}
              </h3>
              <div>
                Starting at
                <strong>₹{p.price}</strong>
              </div>
              <p>{p.desc}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={16} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/#contact" className={p.featured ? "btn-violet" : "btn-outline"}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="note">
          Need something outside these ranges?{" "}
          <Link href="/#contact" className="link">
            Get a custom quote
          </Link>
        </p>
      </div>
    </section>
  );
}
