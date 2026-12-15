import { EVENTO, GALERIA } from '../data/config'

export default function Hero() {
  return (
    <header className="relative bg-gradient-to-b from-vino-oscuro via-vino to-vino px-6 pb-16 pt-14 text-center text-perla">
      <p className="font-cinzel text-[11px] tracking-[0.3em] text-oro-claro">CLASS OF {EVENTO.promocion}</p>
      <p className="mx-auto mt-3 max-w-[320px] font-cormorant text-[15px] italic leading-snug text-perla/80">
        {EVENTO.institucion}
      </p>

      <div className="relative mx-auto mt-8 w-[78%]">
        <div className="absolute -inset-2 rounded-t-full border border-oro/70" aria-hidden="true" />
        <img
          src={GALERIA[0].src}
          alt={GALERIA[0].alt}
          width={GALERIA[0].w}
          height={GALERIA[0].h}
          className="relative aspect-[3/4] w-full rounded-t-full border-[3px] border-oro object-cover object-[50%_40%] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]"
        />
      </div>

      <h1 className="mt-10 font-cinzel text-[38px] font-semibold leading-none tracking-[0.08em] oro-texto">{EVENTO.siglas}</h1>
      <p className="mt-2 font-cinzel text-[13px] tracking-[0.35em] text-perla/90">PROMOCIÓN {EVENTO.promocion}</p>
      <div className="filete" />
      <p className="mx-auto max-w-[300px] font-vibes text-[30px] leading-tight text-oro-claro">“{EVENTO.lema}”</p>
      <p className="mt-8 font-cormorant text-[19px] font-medium text-perla">{EVENTO.nombreEvento}</p>
      <p className="mt-1 font-jakarta text-[13px] tracking-wide text-perla/75">
        {EVENTO.fechaTexto} · {EVENTO.horaTexto}
      </p>
    </header>
  )
}
