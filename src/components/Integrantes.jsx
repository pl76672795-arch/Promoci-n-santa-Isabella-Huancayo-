import { useMemo, useState } from 'react'
import { INTEGRANTES } from '../data/config'
import Reveal from './Reveal'

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Integrantes() {
  const [q, setQ] = useState('')
  const lista = useMemo(() => {
    const n = norm(q.trim())
    return INTEGRANTES.map((nombre, i) => ({ nombre, n: i + 1 })).filter((x) => !n || norm(x.nombre).includes(n))
  }, [q])

  return (
    <section id="integrantes" className="seccion scroll-mt-4 fondo-papel-sol" aria-label="Integrantes de la promoción">
      <Reveal className="text-center">
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-oscuro">PROMOCIÓN 2026 · S.H.A.N.H.E.T.</p>
        <h2 className="mt-1 font-vibes text-[48px] leading-none text-vino">Integrantes</h2>
        <p className="mt-1.5 font-cormorant text-[19px] italic text-vino/75">
          {INTEGRANTES.length} hermanos de la promoción 2026
        </p>
      </Reveal>

      <div className="tarjeta-editorial mt-7 p-4">
        <label className="relative block">
          <span className="sr-only">Buscar integrante</span>
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vino/45" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por nombre o apellido…"
            className="campo pl-10"
            autoComplete="off"
          />
        </label>
        <p className="mt-2 text-right font-jakarta text-[11px] text-vino/60" aria-live="polite">
          {lista.length} de {INTEGRANTES.length}
        </p>

        <ol className="mt-2 divide-y divide-oro/25">
          {lista.map((x) => (
            <li key={x.n} className="flex items-baseline gap-3 px-2 py-2.5">
              <span className="w-6 shrink-0 text-right font-cinzel text-[11.5px] font-semibold text-oro-oscuro">
                {String(x.n).padStart(2, '0')}
              </span>
              <span className="font-cormorant text-[19px] leading-snug text-vino-oscuro">{x.nombre}</span>
            </li>
          ))}
          {lista.length === 0 && (
            <li className="px-4 py-6 text-center font-jakarta text-[13px] text-vino/70">
              No hay integrantes con “{q}”. Prueba con otro apellido.
            </li>
          )}
        </ol>
      </div>
    </section>
  )
}
