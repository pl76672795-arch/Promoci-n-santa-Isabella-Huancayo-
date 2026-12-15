import { useMemo, useState } from 'react'
import { INTEGRANTES } from '../data/config'
import Titulo from './Titulo'
import Reveal from './Reveal'

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Integrantes() {
  const [q, setQ] = useState('')
  const lista = useMemo(() => {
    const n = norm(q.trim())
    return INTEGRANTES.map((nombre, i) => ({ nombre, n: i + 1 })).filter((x) => !n || norm(x.nombre).includes(n))
  }, [q])

  return (
    <section id="integrantes" className="seccion scroll-mt-4 papel" aria-label="Integrantes de la promoción">
      <Titulo tono="oscuro">Integrantes</Titulo>
      <p className="text-center font-cormorant text-[20px] italic text-vino/80">{INTEGRANTES.length} hermanos de la promoción 2026</p>

      <label className="relative mt-6 block">
        <span className="sr-only">Buscar integrante</span>
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-vino/50" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.500-3.500" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o apellido" className="campo pl-11" autoComplete="off" />
      </label>
      <p className="mt-2 text-right font-jakarta text-[11px] text-vino/60" aria-live="polite">{lista.length} de {INTEGRANTES.length}</p>

      <ol className="mt-2 divide-y divide-oro/30 rounded-sm border border-oro/50 bg-marfil/60">
        {lista.map((x) => (
          <li key={x.n} className="flex items-baseline gap-3 px-4 py-2.5">
            <span className="w-6 shrink-0 text-right font-cinzel text-[12px] font-semibold text-oro-oscuro">{x.n}</span>
            <span className="font-cormorant text-[19.5px] leading-snug text-vino-oscuro">{x.nombre}</span>
          </li>
        ))}
        {lista.length === 0 && <li className="px-4 py-6 text-center font-jakarta text-[13px] text-vino/70">No hay integrantes con “{q}”. Prueba con otro apellido.</li>}
      </ol>
    </section>
  )
}
