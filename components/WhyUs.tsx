const reasons = [
  { title: "Multi-technology expertise", desc: "Software engineering, cloud, AI and DevOps in one team, with full stack coverage." },
  { title: "Custom solutions", desc: "No templates. Every solution is designed to your specific business requirements." },
  { title: "Scalable architecture", desc: "Systems built for 10x growth without requiring a full rebuild later." },
  { title: "Security first", desc: "Security and reliability built into every layer from day one, not added after." },
  { title: "End-to-end development", desc: "Planning through deployment and live support, owned by a single team." },
  { title: "Continuous support", desc: "24/7 maintenance, improvements and technical support for every project." },
];

export default function WhyUs() {
  return (
    <section className="tone-light" style={{ paddingBottom: "var(--section)" }}>
      <div className="container">
        <h2 className="title rise" style={{ marginBottom: 48, fontSize: "clamp(30px, 3.4vw, 46px)" }}>
          Why teams choose us
        </h2>
        <div className="reasons rise">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
