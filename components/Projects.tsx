import type { CSSProperties } from "react";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;

function Art({ children }: { children: React.ReactNode }) {
  return (
    <div className="job-art" aria-hidden="true">
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
        {children}
      </svg>
    </div>
  );
}

/** A small neural network with one path lit. */
function NetworkArt() {
  const layers = [
    { x: 80, ys: [50, 100, 150] },
    { x: 160, ys: [34, 78, 122, 166] },
    { x: 240, ys: [34, 78, 122, 166] },
    { x: 320, ys: [70, 130] },
  ];
  return (
    <Art>
      <g {...line} opacity={0.45} strokeWidth={1}>
        {layers.slice(0, -1).flatMap((a, i) =>
          a.ys.flatMap((y1) =>
            layers[i + 1].ys.map((y2) => (
              <line key={`${i}-${y1}-${y2}`} x1={a.x} y1={y1} x2={layers[i + 1].x} y2={y2} />
            ))
          )
        )}
      </g>
      <path className="hot trace" pathLength={1} d="M80 100 L160 78 L240 122 L320 70" {...line} strokeWidth={2} />
      {layers.flatMap((l) =>
        l.ys.map((y) => <circle key={`${l.x}-${y}`} cx={l.x} cy={y} r={6} {...line} fill="var(--art)" />)
      )}
      <g className="hot" fill="currentColor">
        <circle cx={80} cy={100} r={6} />
        <circle cx={160} cy={78} r={6} />
        <circle cx={240} cy={122} r={6} />
        <circle cx={320} cy={70} r={6} />
      </g>
    </Art>
  );
}

/** Four modules joined to one shared record. */
function ModulesArt() {
  const boxes = [[70, 28], [270, 28], [70, 132], [270, 132]];
  return (
    <Art>
      <path className="hot trace" pathLength={1} d="M130 48 H200 V152 H270" {...line} strokeWidth={2} />
      <path d="M270 48 H200 M130 152 H200" {...line} />
      {boxes.map(([x, y]) => (
        <g key={`${x}-${y}`} {...line}>
          <rect x={x} y={y} width={60} height={40} rx={5} fill="var(--art)" />
          <path d={`M${x + 10} ${y + 15} h26 M${x + 10} ${y + 25} h40`} />
        </g>
      ))}
      <rect className="hot" x={180} y={80} width={40} height={40} rx={8} {...line} strokeWidth={2} fill="var(--art)" />
    </Art>
  );
}

/** A vital-signs trace over a baseline. */
function PulseArt() {
  return (
    <Art>
      <path d="M50 60 H350 M50 100 H350 M50 140 H350" {...line} opacity={0.4} strokeWidth={1} />
      <path
        className="hot trace"
        pathLength={1}
        d="M50 100 H130 L145 84 L160 100 H180 L196 40 L214 162 L228 100 H256 L272 86 L288 100 H350"
        {...line}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Art>
  );
}

/** Three regions of nodes under one control plane. */
function ClusterArt() {
  return (
    <Art>
      <path d="M200 58 V84 M100 116 V84 H300 V116 M200 84 V116" {...line} />
      <rect className="hot" x={160} y={26} width={80} height={32} rx={6} {...line} strokeWidth={2} />
      {[60, 160, 260].map((x, r) => (
        <g key={x} {...line}>
          <rect x={x} y={116} width={80} height={56} rx={6} />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              className={i <= r ? "hot" : undefined}
              x={x + 12 + i * 20}
              y={136}
              width={14}
              height={16}
              rx={2}
              fill={i <= r ? "currentColor" : "none"}
            />
          ))}
        </g>
      ))}
    </Art>
  );
}

/** Orders climbing over time. */
function OrdersArt() {
  const bars = [28, 40, 36, 54, 62, 58, 80, 96];
  return (
    <Art>
      <path d="M70 160 H330" {...line} />
      {bars.map((h, i) => (
        <rect key={i} x={78 + i * 32} y={160 - h} width={18} height={h} rx={2} fill="currentColor" opacity={0.45} />
      ))}
      <path
        className="hot trace"
        pathLength={1}
        d={bars.map((h, i) => `${i ? "L" : "M"}${87 + i * 32} ${142 - h}`).join(" ")}
        {...line}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Art>
  );
}

const projects = [
  {
    name: "Dev AI",
    category: "AI and machine learning",
    desc: "AI-powered software and intelligent automation platform enabling businesses to automate repetitive workflows.",
    stack: ["Python", "TensorFlow", "FastAPI", "React"],
    art: NetworkArt,
    colors: { "--art": "#a3e635", "--ink": "#14532d", "--hot": "#0b2213" },
  },
  {
    name: "Enterprise ERP",
    category: "Software development",
    desc: "Integrated ERP for schools, colleges and businesses. HR, finance, inventory and academic management.",
    stack: ["Node.js", "PostgreSQL", "React", "Docker"],
    art: ModulesArt,
    colors: { "--art": "#0f3a1f", "--ink": "#6fa07c", "--hot": "#a3e635" },
  },
  {
    name: "HealthPredict",
    category: "AI for healthcare",
    desc: "AI health risk prediction using ML models trained on clinical datasets to surface early risk signals.",
    stack: ["Python", "Scikit-learn", "Next.js", "AWS"],
    art: PulseArt,
    colors: { "--art": "#d5ebc9", "--ink": "#7fa67f", "--hot": "#14532d" },
  },
  {
    name: "CloudOps",
    category: "Cloud and DevOps",
    desc: "Cloud infrastructure automation. Multi-cloud provisioning, monitoring, alerting and CI/CD management.",
    stack: ["Terraform", "Kubernetes", "Go", "Grafana"],
    art: ClusterArt,
    colors: { "--art": "#1f6b38", "--ink": "#a5cfa8", "--hot": "#d9f99d" },
  },
  {
    name: "E-Commerce Platform",
    category: "Web development",
    desc: "Scalable commerce platform with payment gateway, logistics management and real-time inventory.",
    stack: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    art: OrdersArt,
    colors: { "--art": "#c3e3ac", "--ink": "#5f8f5f", "--hot": "#0b2213" },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section tone-forest">
      <div className="container">
        <div className="head rise">
          <h2 className="title">Selected work</h2>
          <p className="lead">Platforms we have designed, built and shipped.</p>
        </div>

        <div className="jobs">
          {projects.map(({ name, category, desc, stack, colors, art: ProjectArt }, i) => (
            <article key={name} className="job" style={{ "--i": i, ...colors } as CSSProperties}>
              <ProjectArt />
              <div className="job-body">
                <span>{category}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <ul>
                  {stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
