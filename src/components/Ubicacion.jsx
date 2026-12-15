import { useState } from 'react'
import { EVENTO, MEDIA, PALETA_GALA } from '../data/config'
import Reveal from './Reveal'

export default function Ubicacion() {
  const [copiado, setCopiado] = useState(false)

  const copiarDireccion = async () => {
    const texto = `${EVENTO.lugar} — ${EVENTO.direccion} (${EVENTO.referencia}) · ${EVENTO.mapsUrl}`
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2600)
    } catch {
      window.open(EVENTO.mapsUrl, '_blank', 'noopener')
    }
  }

  return (
    <section id="ubicacion" className="seccion scroll-mt-4 fondo-papel-sol text-center text-vino-oscuro" aria-label="Ubicación y vestimenta">
      <Reveal>
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-oscuro">
          CEREMONIA Y RECEPCIÓN · {EVENTO.horaTexto.toUpperCase()}
        </p>
        <h2 className="mt-2 font-cormorant text-[32px] font-semibold leading-tight text-vino">
          {EVENTO.lugar}
        </h2>
        <p className="mt-1.5 font-jakarta text-[13.5px] text-vino/80">
          {EVENTO.direccion} · <span className="italic">{EVENTO.referencia}</span>
        </p>
      </Reveal>

      {/* Foto completa del local (con fachada, pin VIRGO y carrito) en marco arqueado editorial */}
      <Reveal variante="zoom" retraso={100} className="mx-auto mt-7 max-w-[355px]">
        <a
          href={EVENTO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Toca para abrir la ubicación en Google Maps"
          className="group relative block overflow-hidden rounded-t-[175px] rounded-b-[24px] border-2 border-oro/70 bg-white shadow-[0_24px_48px_-18px_rgba(62,12,24,0.45)]"
        >
          <img
            src={MEDIA.ubicacion}
            alt="Fachada del Salón de Convenciones VIRGO en Av. Giraldez 1081, Huancayo"
            className="block w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="bg-gradient-to-r from-[#360A16] via-[#4D1221] to-[#360A16] px-4 py-3.5 text-center">
            <span className="inline-flex items-center gap-2 font-cinzel text-[10.5px] font-semibold tracking-[0.18em] text-oro-claro">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              TOCA PARA ABRIR UBICACIÓN EN GOOGLE MAPS
            </span>
          </div>
        </a>
      </Reveal>

      <div className="mx-auto mt-5 flex max-w-[340px] flex-col gap-2.5">
        <a href={EVENTO.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-vino w-full">
          CÓMO LLEGAR
        </a>
        <button type="button" onClick={copiarDireccion} className="btn-linea w-full">
          {copiado ? '✓ ¡DIRECCIÓN COPIADA!' : 'COPIAR DIRECCIÓN'}
        </button>
      </div>

      {/* Código de vestimenta + Paleta sugerida de gala */}
      <Reveal retraso={140} className="tarjeta-editorial mx-auto mt-10 max-w-[360px] px-6 py-8">
        <p className="font-cinzel text-[11px] tracking-[0.26em] text-oro-oscuro">CÓDIGO DE VESTIMENTA</p>
        <h3 className="mt-2 font-vibes text-[42px] leading-none text-vino">{EVENTO.vestimenta}</h3>
        <div className="filete !my-4" />

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl border border-oro/35 bg-[#FAF6EE]/80 px-3 py-3">
            <p className="font-cinzel text-[11px] font-semibold tracking-[0.14em] text-vino">DAMAS</p>
            <p className="mt-1 font-cormorant text-[18px] italic text-vino/85">{EVENTO.vestimentaDamas}</p>
          </div>
          <div className="rounded-xl border border-oro/35 bg-[#FAF6EE]/80 px-3 py-3">
            <p className="font-cinzel text-[11px] font-semibold tracking-[0.14em] text-vino">CABALLEROS</p>
            <p className="mt-1 font-cormorant text-[18px] italic text-vino/85">{EVENTO.vestimentaCaballeros}</p>
          </div>
        </div>

        <p className="mt-6 font-jakarta text-[11px] font-semibold tracking-[0.14em] text-oro-oscuro uppercase">
          Paleta sugerida de gala
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {PALETA_GALA.map((c) => (
            <div key={c.nombre} className="flex flex-col items-center">
              <span
                className="h-9 w-full rounded-lg border border-black/10 shadow-sm"
                style={{ backgroundColor: c.color }}
                aria-hidden="true"
              />
              <span className="mt-1.5 font-jakarta text-[10.5px] font-medium text-vino/80">{c.nombre}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
