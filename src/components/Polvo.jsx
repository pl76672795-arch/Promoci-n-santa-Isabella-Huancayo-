// Polvo dorado suave que flota detrás del Hero.
const P = [
  [8, 22, 3, 0, 7], [18, 64, 2, 1.5, 9], [27, 40, 4, 3, 8], [36, 80, 2, 0.8, 10], [45, 18, 3, 2.2, 7.5],
  [55, 70, 2, 4, 9], [63, 34, 4, 1, 8.5], [72, 86, 3, 2.8, 7], [81, 28, 2, 0.4, 10], [90, 58, 4, 3.4, 8],
  [14, 90, 3, 5, 9], [50, 50, 2, 1.8, 11], [94, 12, 3, 2.4, 8], [4, 52, 2, 4.4, 10],
]

export default function Polvo() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {P.map(([l, t, s, d, u], i) => (
        <span key={i} className="polvo" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, '--del': `${d}s`, '--dur': `${u}s` }} />
      ))}
    </div>
  )
}
