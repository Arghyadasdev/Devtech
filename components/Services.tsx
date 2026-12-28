import { Brain, Cloud, Code2, GitBranch, Globe, Lightbulb, Palette, Smartphone } from "lucide-react";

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

/** An editor window with code reduced to bars. */
function CodeArt() {
  const rows = [
    [0, 70, 110], [0, 46, 150, 60], [24, 90, 64], [24, 54, 120, 40], [48, 130, 50], [48, 76], [24, 40], [0, 96, 44],
  ];
  return (
    <svg className="tile-art" viewBox="0 0 520 260" aria-hidden="true">
      <rect x="0.75" y="0.75" width="560" height="300" rx="18" fill="#0a2814" stroke="#2f6a42" strokeWidth="1.5" />
      <path d="M0 40 H520" stroke="#2f6a42" strokeWidth="1.5" />
      {[24, 42, 60].map((x) => (
        <circle key={x} cx={x} cy="21" r="5" fill="#2f6a42" />
      ))}
      {rows.map(([indent, ...bars], r) => {
        const y = 62 + r * 23;
        return bars.map((w, i) => {
          const x = 28 + indent + bars.slice(0, i).reduce((sum, b) => sum + b + 12, 0);
          return <rect key={`${r}-${i}`} x={x} y={y} width={w} height="9" rx="4.5" fill={(r + i) % 3 === 0 ? "#a3e635" : "#3f7a51"} />;
        });
      })}
    </svg>
  );
}

/** A field of dots swelling along a wave. */
function WaveArt() {
  const dots = [];
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 12; y++) {
      const wave = Math.sin(x * 0.55 + Math.sin(y * 0.6) * 1.4) * 0.5 + 0.5;
      const r = wave * 7 * Math.min(1, x / 7);
      if (r > 0.6) dots.push(<circle key={`${x}-${y}`} cx={x * 22 + 11} cy={y * 24 + 12} r={r.toFixed(2)} />);
    }
  }
  return (
    <svg className="tile-art" viewBox="0 0 352 288" preserveAspectRatio="xMaxYMid slice" fill="currentColor" aria-hidden="true">
      {dots}
    </svg>
  );
}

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
