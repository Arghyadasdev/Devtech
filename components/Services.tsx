import Link from "next/link";
import { ArrowRight, Brain, Cloud, Code2, GitBranch, Globe, Lightbulb, Palette, Smartphone } from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "Strategy",
    desc: "Technology consulting, architecture planning and digital transformation.",
    items: [],
  },
  {
    icon: Palette,
    title: "Design",
    desc: "Modern UI/UX design and user-focused digital experiences.",
    items: [],
  },
  {
    icon: Code2,
    title: "Software development",
    desc: "Software platforms and enterprise solutions built around how you operate.",
    items: ["Custom software", "Web applications", "Enterprise applications", "API development", "Database solutions", "Business automation"],
  },
  {
    icon: Globe,
    title: "Web development",
    desc: "Fast, responsive sites and portals your team can manage.",
    items: ["Corporate websites", "E-commerce", "Web portals", "Admin dashboards", "CMS solutions"],
  },
  {
    icon: Smartphone,
    title: "Mobile development",
    desc: "Apps for the phones your customers and teams already carry.",
    items: ["Android applications", "Cross-platform apps", "API integration", "Mobile dashboards"],
  },
  {
    icon: Cloud,
    title: "Cloud",
    desc: "Cloud infrastructure, migration, deployment and management on AWS, Azure and Google Cloud.",
    items: ["Migration", "Architecture", "Server management", "Security", "Monitoring"],
  },
  {
    icon: Brain,
    title: "AI and machine learning",
    desc: "AI-powered applications, predictive models and intelligent automation.",
    items: ["Predictive analytics", "AI automation", "Recommendation systems", "NLP", "Computer vision"],
  },
  {
    icon: GitBranch,
    title: "DevOps",
    desc: "CI/CD, containerization and automated infrastructure, so releases stay routine.",
    items: ["Docker", "Kubernetes", "CI/CD", "Terraform", "Infrastructure automation"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container split">
        <div className="aside">
          <h2 className="title">One team for the whole stack</h2>
          <p className="lead">From strategy to deployment, we cover every part of getting software live.</p>
          <div className="actions">
            <Link href="/#contact" className="btn-outline">
              Discuss your project <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div id="solutions">
          {services.map(({ icon: Icon, title, desc, items }) => (
            <div key={title} className="svc rise">
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
                {items.length > 0 && (
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
