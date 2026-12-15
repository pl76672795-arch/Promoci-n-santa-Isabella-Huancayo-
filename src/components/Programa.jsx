import { PROGRAMA } from '../data/config'
import Titulo from './Titulo'
import Reveal from './Reveal'

export default function Programa() {
  return (
    <section id="programa" className="seccion scroll-mt-4 papel-marfil" aria-label="Programa">
      <Titulo>Programa</Titulo>
      <Reveal as="p" className="text-center font-cormorant text-[20px] italic text-vino/80">Recepción de invitados</Reveal>

      <ol className="relative mx-auto mt-9 max-w-[370px]">
        <span className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-oro via-oro to-oro/20" aria-hidden="true" />
        {PROGRAMA.map((p, i) => (
          <Reveal as="li" variante="izq" retraso={i * 70} key={p} className="relative flex gap-4 pb-7 last:pb-0">
            <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-oro bg-perla font-cinzel text-[15px] font-semibold text-vino shadow-[0_0_0_4px_#F1EADB]">{i + 1}</span>
            <p className="pt-2 font-cormorant text-[21px] leading-snug text-vino-oscuro">{p}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
