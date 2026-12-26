const techGroups = [
  { label: "Languages", items: ["Python", "Java", "C++", "JavaScript", "PHP", "SQL"] },
  { label: "Frontend", items: ["HTML", "CSS", "React", "Angular", "Bootstrap", "TypeScript"] },
  { label: "Backend", items: ["Node.js", "Express", "Laravel", "Flask", "Django", "Spring"] },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Redis"] },
  { label: "Cloud", items: ["AWS", "Azure", "Google Cloud"] },
  { label: "DevOps", items: ["Docker", "Kubernetes", "Terraform", "Git", "CI/CD"] },
  { label: "AI and ML", items: ["TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy", "OpenAI", "Hugging Face"] },
];

export default function TechStack() {
  return (
    <section className="section ruled" style={{ background: "var(--surface)" }}>
      <div className="container split">
        <div className="aside">
          <h2 className="title">Technologies we work with</h2>
          <p className="lead">Proven, widely supported tools, chosen to fit the project.</p>
        </div>
        <dl className="spec">
          {techGroups.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>
                {g.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
