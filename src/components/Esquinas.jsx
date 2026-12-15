function Esq({ cls }) {
  return (
    <svg className={`pointer-events-none absolute h-9 w-9 ${cls}`} viewBox="0 0 40 40" fill="none" stroke="#C59B38" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 38V13Q2 2 13 2H38" />
      <path d="M8 38V17Q8 8 17 8H38" opacity=".5" />
      <circle cx="15" cy="15" r="2.2" fill="#C59B38" stroke="none" />
      <path d="M2 24q5-1 6-6" opacity=".7" />
    </svg>
  )
}

export default function Esquinas() {
  return (
    <>
      <Esq cls="left-2 top-2" />
      <Esq cls="right-2 top-2 rotate-90" />
      <Esq cls="bottom-2 right-2 rotate-180" />
      <Esq cls="bottom-2 left-2 -rotate-90" />
    </>
  )
}
