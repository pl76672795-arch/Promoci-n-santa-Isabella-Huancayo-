import { PROGRAMA } from '../data/config'
import Reveal from './Reveal'

export default function Programa() {
  return (
    <section id="programa" className="seccion scroll-mt-4 fondo-laureles" aria-label="Programa">
      <Reveal className="text-center">
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-oscuro">ASÍ VIVIREMOS NUESTRO DÍA</p>
        <h2 className="mt-1 font-vibes text-[48px] leading-none text-vino">Programa Especial</h2>
        <p className="mt-1.5 font-cormorant text-[19px] italic text-vino/75">Recepción de invitados · 12:00 m.</p>
      </Reveal>

      <div className="tarjeta-editorial mx-auto mt-8 max-w-[375px] px-5 py-7">
        <ol className="relative">
          <span
            className="absolute bottom-5 left-[17px] top-5 w-px bg-gradient-to-b from-oro via-oro/70 to-oro/20"
            aria-hidden="true"
          />
          {PROGRAMA.map((p, i) => (
            <Reveal as="li" variante="izq" retraso={i * 65} key={p} className="relative flex items-start gap-4 pb-6 last:pb-0">
              <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-oro bg-gradient-to-br from-[#4D1221] to-[#2E0813] font-cinzel text-[13px] font-semibold text-oro-claro shadow-[0_0_0_4px_rgba(255,253,248,0.95)]">
                {i + 1}
              </span>
              <p className="pt-1 font-cormorant text-[20px] leading-snug text-vino-oscuro">{p}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
