import { useState } from 'react'
import { EVENTO } from '../data/config'
import Reveal from './Reveal'
import Emblema from './Emblema'
import Esquinas from './Esquinas'

export default function Cierre({ onCelebrar }) {
  const [hecho, setHecho] = useState(false)

  const celebrar = (e) => {
    onCelebrar(e.currentTarget)
    setHecho(true)
    setTimeout(() => setHecho(false), 3200)
  }

  return (
    <section className="seccion fondo-vino overflow-hidden px-6 pb-24 pt-20 text-center text-perla" aria-label="Despedida">
      <div className="pointer-events-none absolute inset-3 border border-oro/40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"><Esquinas /></div>

      <Reveal variante="zoom"><Emblema className="mx-auto h-24 w-24" /></Reveal>
      <Reveal retraso={120}><p className="mt-5 font-vibes text-[68px] leading-[0.95] oro-brillo">Te esperamos</p></Reveal>
      <Reveal retraso={220}>
        <div className="filete" />
        <p className="mx-auto max-w-[300px] font-cormorant text-[21px] italic leading-snug text-perla/90 [text-wrap:balance]">
          Un día para agradecer, abrazarnos y celebrar todo lo vivido. Siempre hermanos.
        </p>
        <p className="mt-6 font-cinzel text-[13px] tracking-[0.28em] text-oro-claro">{EVENTO.fechaTexto.toUpperCase()}</p>
        <p className="mt-1 font-jakarta text-[13px] tracking-wide text-perla/75">{EVENTO.horaTexto} · {EVENTO.lugar}</p>
      </Reveal>

      <Reveal retraso={320} className="mt-10">
        <button onClick={celebrar} className="btn-oro animar-pulso px-9 py-4 text-[13px]">
          {hecho ? '¡SIEMPRE HERMANOS!' : 'TOCA PARA CELEBRAR'}
        </button>
      </Reveal>
    </section>
  )
}
