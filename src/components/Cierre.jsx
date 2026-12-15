import { useState } from 'react'
import { EVENTO, MEDIA } from '../data/config'
import Reveal from './Reveal'

export default function Cierre({ onCelebrar }) {
  const [hecho, setHecho] = useState(false)

  const celebrar = (e) => {
    onCelebrar(e.currentTarget)
    setHecho(true)
    setTimeout(() => setHecho(false), 3200)
  }

  const irConfirmar = () => {
    document.getElementById('confirmar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Despedida luminosa con ilustración dorada de birrete y laureles */}
      <section className="seccion fondo-laureles pb-14 pt-16 text-center text-vino-oscuro" aria-label="Agradecimiento">
        <Reveal>
          <p className="font-vibes text-[56px] leading-[0.92] text-vino">Gracias</p>
          <p className="mt-1 font-cormorant text-[22px] italic text-oro-oscuro">por acompañarnos</p>
          <p className="mx-auto mt-4 max-w-[310px] font-cormorant text-[20px] leading-snug text-vino/85">
            Un día para agradecer, abrazarnos y celebrar todo lo vivido.
          </p>
          <p className="mt-3 font-vibes text-[38px] leading-none text-vino">
            ¡Nos vemos en nuestra gala!
          </p>
        </Reveal>

        <Reveal variante="zoom" retraso={140} className="mx-auto mt-4 max-w-[270px]">
          <img
            src={MEDIA.birreteOro}
            alt="Birrete de graduación y corona de laureles dorados"
            className="mx-auto w-full mix-blend-multiply"
            loading="lazy"
          />
        </Reveal>
      </section>

      {/* Cierre en terciopelo borgoña con confeti interactivo */}
      <section className="seccion fondo-terciopelo pb-14 pt-12 text-center text-perla" aria-label="Celebración final">
        <Reveal>
          <p className="font-vibes text-[44px] leading-none oro-brillo">¡Siempre hermanos!</p>
          <p className="mt-3 font-cinzel text-[12px] tracking-[0.26em] text-oro-claro">
            {EVENTO.siglas} · {EVENTO.fechaCorta}
          </p>
          <p className="mt-1 font-jakarta text-[12.5px] text-perla/75">
            {EVENTO.horaTexto} · {EVENTO.lugar}
          </p>
        </Reveal>

        <Reveal retraso={120} className="mx-auto mt-7 flex max-w-[310px] flex-col gap-3">
          <button type="button" onClick={celebrar} className="btn-oro animar-pulso w-full py-4">
            {hecho ? '¡PROMOCIÓN 2026!' : '¡CELEBRAR!'}
          </button>
          <button
            type="button"
            onClick={irConfirmar}
            className="rounded-full border border-oro/65 bg-white/10 px-7 py-3.5 font-cinzel text-[12px] font-semibold tracking-[0.16em] text-perla backdrop-blur-sm transition active:scale-[0.97]"
          >
            CONFIRMAR ASISTENCIA
          </button>
        </Reveal>
      </section>
    </>
  )
}
