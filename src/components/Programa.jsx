import { PROGRAMA } from '../data/config'

export default function Programa() {
  return (
    <section id="programa" className="seccion scroll-mt-4 bg-perla" aria-label="Programa">
      <h2 className="titulo text-vino">Programa</h2>
      <div className="filete" />
      <p className="text-center font-cormorant text-[18px] italic text-vino/80">Recepción de invitados</p>

      <ol className="relative mx-auto mt-8 max-w-[360px]">
        <span className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-oro via-oro to-oro/20" aria-hidden="true" />
        {PROGRAMA.map((p, i) => (
          <li key={p} className="relative flex gap-4 pb-6 last:pb-0">
            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-oro bg-perla font-cinzel text-[14px] font-semibold text-vino">{i + 1}</span>
            <p className="pt-1.5 font-cormorant text-[19px] leading-snug text-vino-oscuro">{p}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
