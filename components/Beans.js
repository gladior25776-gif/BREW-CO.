const BEANS = [
  { l: 4, s: 22, d: 0, t: 15 }, { l: 14, s: 16, d: 5, t: 18 }, { l: 27, s: 26, d: 2, t: 16 },
  { l: 40, s: 14, d: 8, t: 20 }, { l: 55, s: 20, d: 1, t: 17 }, { l: 66, s: 28, d: 6, t: 19 },
  { l: 78, s: 16, d: 3, t: 15 }, { l: 88, s: 24, d: 9, t: 18 }, { l: 95, s: 14, d: 4, t: 21 },
];
export default function Beans() {
  return (
    <div className="beans" aria-hidden="true">
      {BEANS.map((b, i) => (
        <svg key={i} className="bean" viewBox="0 0 24 32" style={{ left: `${b.l}%`, width: b.s, animationDelay: `-${b.d}s`, animationDuration: `${b.t}s` }}>
          <ellipse cx="12" cy="16" rx="10" ry="14" fill="#5B3624" />
          <path d="M12 3C5 12 19 20 12 29" fill="none" stroke="#EBD3AE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}
