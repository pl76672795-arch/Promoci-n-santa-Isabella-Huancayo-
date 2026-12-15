import { useContext } from 'react'
import { EVENTO, GALERIA } from '../data/config'
import { ListoContext } from './Reveal'
import Esquinas from './Esquinas'
import Emblema from './Emblema'
import Polvo from './Polvo'

const d = (ms) => ({ '--d': `${ms}ms` })

export default function Hero() {
  const listo = useContext(ListoContext)
  return (
    <header className={`relative bg-gradient-to-b from-vino-oscuro via-vino to-[#4a0f1d] overflow-hidden px-7 pb-16 pt-14 text-center text-perla ${listo ? 'hero-on' : ''}`}>
      <div className="pointer-events-none absolute inset-3 border border-oro/45" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[18px] border border-oro/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"><Esquinas /></div>

      <Polvo />
      <Emblema className="hero-item mx-auto mb-3 h-24 w-24" />
      <p className="hero-item font-cinzel text-[12px] tracking-[0.34em] text-oro-claro" style={d(100)}>CLASS OF {EVENTO.promocion}</p>
      <p className="hero-item mx-auto mt-3 max-w-[310px] font-cormorant text-[17px] italic leading-snug text-perla/80" style={d(250)}>{EVENTO.institucion}</p>

      <div className="relative mx-auto mt-9 w-[76%]">
        <div className="hero-item absolute -inset-2.5 rounded-t-full border border-oro/70" style={d(400)} aria-hidden="true" />
        <div className="hero-item absolute -inset-5 rounded-t-full border border-oro/25" style={d(500)} aria-hidden="true" />
        <img
          src={GALERIA[0].src}
          alt={GALERIA[0].alt}
          width={GALERIA[0].w}
          height={GALERIA[0].h}
          className="hero-foto relative aspect-[3/4] w-full rounded-t-full border-[3px] border-oro object-cover object-[50%_40%] shadow-[0_24px_44px_-12px_rgba(0,0,0,0.7)]"
        />
      </div>

      <h1 className="hero-item mt-12 font-cinzel text-[38px] font-semibold leading-none tracking-[0.06em] oro-brillo" style={d(1100)}>{EVENTO.siglas}</h1>
      <p className="hero-item mt-3 font-cinzel text-[14px] tracking-[0.4em] text-perla/90" style={d(1250)}>PROMOCIÓN {EVENTO.promocion}</p>
      <div className="hero-item filete" style={d(1400)} />
      <p className="hero-item mx-auto max-w-[320px] font-vibes text-[34px] leading-[1.15] text-oro-claro [text-wrap:balance]" style={d(1500)}>“{EVENTO.lema}”</p>

      <div className="hero-item mx-auto mt-10 max-w-[300px] border-y border-oro/50 py-5" style={d(1700)}>
        <p className="font-cormorant text-[23px] font-semibold leading-tight text-perla">{EVENTO.nombreEvento}</p>
        <p className="mt-2 font-jakarta text-[13px] tracking-wide text-perla/80">{EVENTO.fechaTexto} · {EVENTO.horaTexto}</p>
      </div>
    </header>
  )
}
