import { EVENTO, MEDIA } from '../data/config'

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion scroll-mt-4 bg-esmeralda text-perla" aria-label="Ubicación">
      <h2 className="titulo text-oro-claro">Ubicación</h2>
      <div className="filete" />

      <div className="mt-6 overflow-hidden rounded-sm border border-oro bg-perla text-vino-oscuro shadow-[0_16px_34px_-12px_rgba(0,0,0,0.6)]">
        <a href={EVENTO.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir la ubicación en Google Maps" className="block">
          <img src={MEDIA.ubicacion} alt="Fachada del Salón de Convenciones VIRGO, número 1081" className="block w-full" loading="lazy" />
        </a>
        <div className="px-5 py-5 text-center">
          <h3 className="font-cinzel text-[17px] font-semibold tracking-[0.1em] text-vino">{EVENTO.lugar}</h3>
          <p className="mt-2 font-jakarta text-[14px]">{EVENTO.direccion}</p>
          <p className="font-cormorant text-[17px] italic text-vino/80">{EVENTO.referencia}</p>
          <a href={EVENTO.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-oro mt-5">CÓMO LLEGAR</a>
        </div>
      </div>

      <div className="mt-8 text-center">
        <h3 className="font-cinzel text-[14px] tracking-[0.2em] text-oro-claro">VESTIMENTA</h3>
        <p className="mt-2 font-cormorant text-[22px] font-semibold">{EVENTO.vestimenta}</p>
        <p className="mt-1 font-jakarta text-[13px] text-perla/85">
          Damas: {EVENTO.vestimentaDamas.toLowerCase()} · Caballeros: {EVENTO.vestimentaCaballeros.toLowerCase()}
        </p>
      </div>
    </section>
  )
}
