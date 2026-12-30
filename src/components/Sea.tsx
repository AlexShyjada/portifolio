/** Horizonte em linhas: o sol e o mar de Salvador. Ocupa o lugar da galeria enquanto não há fotos. */
const wave = (y: number, size: number, length: number) =>
  `M${-length} ${y}q${length / 4} ${-size} ${length / 2} 0` + `t${length / 2} 0`.repeat(Math.ceil(1500 / length));

const lines = Array.from({ length: 9 }, (_, i) => ({ y: 176 + 4 * i + 2.2 * i * i, size: 2 + i * 1.7, length: 60 + i * 22 }));

export function Sea() {
  return (
    <svg className="sea" viewBox="0 0 640 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--tint-2)" /><stop offset="1" stopColor="var(--tint-2)" stopOpacity="0.15" /></linearGradient>
        <clipPath id="ceu"><rect width="640" height="170" /></clipPath>
      </defs>
      <circle cx="440" cy="170" r="92" fill="url(#sol)" clipPath="url(#ceu)" />
      <path className="sea__horizon" d="M0 170H640" />
      {lines.map((l, i) => <path key={i} d={wave(l.y, l.size, l.length)} style={{ '--l': `${l.length}px`, '--t': `${16 - i}s`, opacity: 0.95 - i * 0.08 } as React.CSSProperties} />)}
    </svg>
  );
}
