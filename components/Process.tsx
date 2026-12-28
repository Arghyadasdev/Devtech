const steps = [
  { title: "Discover", desc: "Understand the business problem, goals and requirements." },
  { title: "Plan", desc: "Define architecture, technology stack and project roadmap." },
  { title: "Design", desc: "Create UI/UX wireframes and technical system architecture." },
  { title: "Develop", desc: "Build and test the complete solution with iterative sprints." },
  { title: "Deploy and support", desc: "Deploy and provide ongoing 24/7 maintenance and support." },
];

export default function Process() {
  return (
    <section id="process" className="section tone-light">
      <div className="container">
        <div className="head rise">
          <h2 className="title">How we work</h2>
          <p className="lead">Five stages, one team throughout, from first call to live support.</p>
        </div>
        <ol className="steps rise">
          {steps.map((s, i) => (
            <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
