import { Brain, Cloud, Code2, GitBranch, Globe, Lightbulb, Palette, Smartphone } from "lucide-react";
import { CodeArt, WaveArt } from "@/components/ui/tile-art";

const services = [
  {
    icon: Code2,
    title: "Software development",
    tone: "deep",
    desc: "Software platforms and enterprise solutions built around how you operate.",
    items: ["Custom software", "Web applications", "Enterprise applications", "API development", "Database solutions", "Business automation"],
  },
  {
    icon: Brain,
    title: "AI and machine learning",
    tone: "lime",
    desc: "AI-powered applications, predictive models and intelligent automation.",
    items: ["Predictive analytics", "AI automation", "Recommendation systems", "NLP", "Computer vision"],
  },
  {
    icon: Cloud,
    title: "Cloud",
    tone: "plain",
    desc: "Cloud infrastructure, migration, deployment and management on AWS, Azure and Google Cloud.",
    items: ["Migration", "Architecture", "Server management", "Security", "Monitoring"],
  },
  {
    icon: GitBranch,
    title: "DevOps",
    tone: "mint",
    desc: "CI/CD, containerization and automated infrastructure, so releases stay routine.",
    items: ["Docker", "Kubernetes", "CI/CD", "Terraform", "Infrastructure automation"],
  },
  {
    icon: Lightbulb,
    title: "Strategy",
    tone: "plain",
    desc: "Technology consulting, architecture planning and digital transformation.",
    items: [],
  },
  {
    icon: Palette,
    title: "Design",
    tone: "mint",
    desc: "Modern UI/UX design and user-focused digital experiences.",
    items: [],
  },
  {
    icon: Globe,
    title: "Web development",
    tone: "mint",
    desc: "Fast, responsive sites and portals your team can manage.",
    items: ["Corporate websites", "E-commerce", "Web portals", "Admin dashboards", "CMS solutions"],
  },
  {
    icon: Smartphone,
    title: "Mobile development",
    tone: "plain",
    desc: "Apps for the phones your customers and teams already carry.",
    items: ["Android applications", "Cross-platform apps", "API integration", "Mobile dashboards"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section tone-light">
      <div className="container">
        <div className="head rise">
          <h2 className="title">One team for the whole stack</h2>
          <p className="lead">From strategy to deployment, we cover every part of getting software live.</p>
        </div>

        <div id="solutions" className="tiles">
          {services.map(({ icon: Icon, title, desc, items, tone }) => (
            <div key={title} className="tile" data-tone={tone}>
              <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
              {tone === "deep" && <CodeArt />}
              {tone === "lime" && <WaveArt />}
              <h3>{title}</h3>
              <p>{desc}</p>
              {items.length > 0 && <small>{items.join(", ")}</small>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
