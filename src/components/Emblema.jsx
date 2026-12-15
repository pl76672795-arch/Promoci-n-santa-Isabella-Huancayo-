// Laurel dorado con birrete: emblema de graduación dibujado en SVG.
const R = 37
const hojas = Array.from({ length: 10 }, (_, i) => {
  const phi = 262 - (i / 9) * 150
  const rad = (phi * Math.PI) / 180
  return { x: 60 + R * Math.cos(rad), y: 62 - R * Math.sin(rad), rot: phi - 180 + 24, i }
})

export default function Emblema({ className = '' }) {
  const rama = (
    <>
      {hojas.map((h) => (
        <ellipse key={h.i} cx={h.x} cy={h.y} rx="3" ry={7.5 - h.i * 0.18} transform={`rotate(${h.rot} ${h.x} ${h.y})`} fill="url(#emb-oro)" />
      ))}
      <path d={`M${60 + R * Math.cos((262 * Math.PI) / 180)} ${62 - R * Math.sin((262 * Math.PI) / 180)} A${R} ${R} 0 0 1 ${60 + R * Math.cos((112 * Math.PI) / 180)} ${62 - R * Math.sin((112 * Math.PI) / 180)}`} fill="none" stroke="#C59B38" strokeWidth="1" opacity=".8" />
    </>
  )
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="emb-oro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3DD9E" /><stop offset=".5" stopColor="#C59B38" /><stop offset="1" stopColor="#8A6A1E" />
        </linearGradient>
      </defs>
      <g>{rama}</g>
      <g transform="translate(120 0) scale(-1 1)">{rama}</g>
      <polygon points="60,36 88,48 60,60 32,48" fill="url(#emb-oro)" />
      <path d="M46 54v10q14 8 28 0V54l-14 6z" fill="#C59B38" opacity=".92" />
      <path d="M86 49v16" stroke="#E6C878" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M83.500 65h5l-1 7h-3z" fill="#E6C878" />
    </svg>
  )
}
