const stats = [
  { num: "50+", label: "Projects delivered" },
  { num: "20+", label: "Technologies" },
  { num: "30+", label: "Solutions built" },
  { num: "99%", label: "Client satisfaction" },
  { num: "24/7", label: "Technical support" },
];

export default function Stats() {
  return (
    <div className="container stats-wrap">
    <dl className="stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.num}</dd>
        </div>
      ))}
    </dl>
    </div>
  );
}
