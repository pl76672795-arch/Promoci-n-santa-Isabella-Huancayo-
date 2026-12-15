import { EVENTO, MEDIA } from '../data/config'
import Esquinas from './Esquinas'
import Titulo from './Titulo'
import Reveal from './Reveal'

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion scroll-mt-4 fondo-esm text-perla" aria-label="Ubicación">
      <Titulo tono="claro">Ubicación</Titulo>

      <Reveal variante="zoom" className="relative mt-7 overflow-hidden rounded-sm border border-oro bg-perla text-vino-oscuro shadow-[0_18px_36px_-12px_rgba(0,0,0,0.65)]">
        <a href={EVENTO.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir la ubicación en Google Maps" className="block border-b border-oro/60">
          <img src={MEDIA.ubicacion} alt="Fachada del Salón de Convenciones VIRGO, número 1081" className="block w-full" loading="lazy" />
        </a>
        <div className="relative px-5 pb-8 pt-7 text-center">
          <h3 className="font-cinzel text-[19px] font-semibold tracking-[0.1em] text-vino">{EVENTO.lugar}</h3>
          <p className="mt-3 font-jakarta text-[14px]">{EVENTO.direccion}</p>
          <p className="font-cormorant text-[19px] italic text-vino/80">{EVENTO.referencia}</p>
          <a href={EVENTO.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-oro mt-6">CÓMO LLEGAR</a>
        </div>
      </Reveal>

      <Reveal retraso={120} className="tarjeta-oscura relative mt-9 px-6 py-9 text-center">
        <Esquinas />
        <h3 className="font-cinzel text-[15px] tracking-[0.24em] text-oro-claro">VESTIMENTA</h3>
        <p className="mt-3 font-cormorant text-[28px] font-semibold leading-none">{EVENTO.vestimenta}</p>
        <div className="filete" />
        <p className="font-cormorant text-[19px] italic text-perla/90">Damas: {EVENTO.vestimentaDamas.toLowerCase()}</p>
        <p className="font-cormorant text-[19px] italic text-perla/90">Caballeros: {EVENTO.vestimentaCaballeros.toLowerCase()}</p>
      </Reveal>
    </section>
  )
}
