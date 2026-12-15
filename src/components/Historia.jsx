import { EVENTO, GALERIA } from '../data/config'
import Reveal from './Reveal'

export default function Historia() {
  const foto = GALERIA[1] // Pirámide en el patio de Santa Isabel
  return (
    <section className="seccion fondo-terciopelo overflow-hidden px-6 py-16 text-center text-perla" aria-label="Nuestra historia y lema">
      {/* Marco interior dorado sutil */}
      <div className="pointer-events-none absolute inset-3.5 z-[1] rounded-2xl border border-oro/30" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[19px] z-[1] rounded-xl border border-oro/15" aria-hidden="true" />

      <Reveal>
        <p className="font-cinzel text-[11px] tracking-[0.3em] text-oro-claro">NUESTRA HISTORIA</p>
        <h2 className="mt-1 font-vibes text-[50px] leading-none oro-brillo">¡Nos Graduamos!</h2>
      </Reveal>

      {/* Foto destacada estilo editorial */}
      <Reveal variante="zoom" retraso={100} className="mx-auto mt-7 max-w-[330px]">
        <div className="polaroid">
          <div className="overflow-hidden rounded-[6px]">
            <img
              src={foto.src}
              alt={foto.alt}
              width={foto.w}
              height={foto.h}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 font-cormorant text-[16px] italic text-vino/85">
            {EVENTO.institucionCorta}
          </p>
        </div>
      </Reveal>

      <Reveal retraso={180}>
        <p className="mx-auto mt-7 max-w-[340px] font-cormorant text-[20px] leading-relaxed text-perla/90">
          Compartimos aulas, risas, retos y sueños que nos convirtieron en una sola familia. Hoy cerramos esta etapa con orgullo isabelino para celebrar juntos el inicio de un nuevo camino.
        </p>
      </Reveal>

      {/* Santuario en arco para el lema oficial */}
      <Reveal variante="zoom" retraso={240} className="tarjeta-arco mx-auto mt-9 max-w-[335px] px-7 pb-10 pt-14">
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-claro">NUESTRO LEMA</p>
        <div className="filete !my-3.5" />
        <blockquote className="font-cormorant text-[24px] font-medium italic leading-snug text-perla [text-wrap:balance]">
          «{EVENTO.lema}»
        </blockquote>
        <p className="mt-5 font-cinzel text-[11px] tracking-[0.24em] text-oro-claro/85">
          PROMOCIÓN {EVENTO.promocion} · {EVENTO.siglas}
        </p>
      </Reveal>
    </section>
  )
}
