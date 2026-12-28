/** An editor window with code reduced to bars. */
export function CodeArt() {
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
export function WaveArt() {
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
