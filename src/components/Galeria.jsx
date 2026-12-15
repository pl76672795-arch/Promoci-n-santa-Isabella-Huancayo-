import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GALERIA } from '../data/config'
import Reveal from './Reveal'

const ZoomBadge = () => (
  <span className="pointer-events-none absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-[#2a0711]/75 text-oro-claro backdrop-blur-sm">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35M11 8v6M8 11h6" /></svg>
  </span>
)

export default function Galeria() {
  const [abierta, setAbierta] = useState(null)
  const touchStartX = useRef(null)

  const cerrar = useCallback(() => setAbierta(null), [])
  const mover = useCallback((d) => setAbierta((i) => (i === null ? i : (i + d + GALERIA.length) % GALERIA.length)), [])

  useEffect(() => {
    if (abierta === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') cerrar()
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [abierta, cerrar, mover])

  const onTouchStart = (e) => { touchStartX.current = e.touches[0]?.clientX ?? null }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1)
  }

  return (
    <>
    <section id="galeria" className="seccion scroll-mt-4 fondo-terciopelo text-center text-perla" aria-label="Galería de recuerdos">
      <div className="pointer-events-none absolute inset-3.5 z-[1] rounded-2xl border border-oro/25" aria-hidden="true" />

      <Reveal>
        <p className="font-cinzel text-[10.5px] tracking-[0.3em] text-oro-claro">MOMENTOS QUE QUEDAN PARA SIEMPRE</p>
        <h2 className="mt-1 font-vibes text-[50px] leading-none oro-brillo">Nuestros Recuerdos</h2>
        <p className="mt-2 font-cormorant text-[18px] italic text-perla/80">
          Toca cualquier fotografía para verla a pantalla completa
        </p>
      </Reveal>

      {/* Cuadrícula Polaroid editorial con las 5 fotos reales */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        {/* Foto 1: Salón completo (destacada ancha) */}
        <Reveal variante="zoom" className="col-span-2">
          <button
            type="button"
            onClick={() => setAbierta(0)}
            className="polaroid relative block w-full text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-oro"
            aria-label={`Ampliar: ${GALERIA[0].alt}`}
          >
            <div className="relative overflow-hidden rounded-[6px]">
              <img src={GALERIA[0].src} alt={GALERIA[0].alt} width={GALERIA[0].w} height={GALERIA[0].h} loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_25%]" />
              <ZoomBadge />
            </div>
            <p className="mt-2.5 font-vibes text-[26px] leading-none text-vino">{GALERIA[0].caption}</p>
          </button>
        </Reveal>

        {/* Foto 2: Pirámide Santa Isabel */}
        <Reveal retraso={70}>
          <button
            type="button"
            onClick={() => setAbierta(1)}
            className="polaroid relative block w-full -rotate-[1.2deg] text-center hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-oro"
            aria-label={`Ampliar: ${GALERIA[1].alt}`}
          >
            <div className="relative overflow-hidden rounded-[6px]">
              <img src={GALERIA[1].src} alt={GALERIA[1].alt} width={GALERIA[1].w} height={GALERIA[1].h} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
              <ZoomBadge />
            </div>
            <p className="mt-2.5 font-vibes text-[22px] leading-none text-vino">{GALERIA[1].caption}</p>
          </button>
        </Reveal>

        {/* Foto 3: Compañeros con uniforme */}
        <Reveal retraso={140}>
          <button
            type="button"
            onClick={() => setAbierta(2)}
            className="polaroid relative block w-full rotate-[1.2deg] text-center hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-oro"
            aria-label={`Ampliar: ${GALERIA[2].alt}`}
          >
            <div className="relative overflow-hidden rounded-[6px]">
              <img src={GALERIA[2].src} alt={GALERIA[2].alt} width={GALERIA[2].w} height={GALERIA[2].h} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
              <ZoomBadge />
            </div>
            <p className="mt-2.5 font-vibes text-[22px] leading-none text-vino">{GALERIA[2].caption}</p>
          </button>
        </Reveal>

        {/* Foto 4: Grupo en el parque */}
        <Reveal variante="zoom" retraso={180} className="col-span-2">
          <button
            type="button"
            onClick={() => setAbierta(3)}
            className="polaroid relative block w-full text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-oro"
            aria-label={`Ampliar: ${GALERIA[3].alt}`}
          >
            <div className="relative overflow-hidden rounded-[6px]">
              <img src={GALERIA[3].src} alt={GALERIA[3].alt} width={GALERIA[3].w} height={GALERIA[3].h} loading="lazy" className="aspect-[16/11] w-full object-cover object-[50%_35%]" />
              <ZoomBadge />
            </div>
            <p className="mt-2.5 font-vibes text-[26px] leading-none text-vino">{GALERIA[3].caption}</p>
          </button>
        </Reveal>

        {/* Foto 5: Alumnos y padres de noche (panorámica completa) */}
        <Reveal variante="zoom" retraso={220} className="col-span-2">
          <button
            type="button"
            onClick={() => setAbierta(4)}
            className="polaroid relative block w-full text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-oro"
            aria-label={`Ampliar: ${GALERIA[4].alt}`}
          >
            <div className="relative overflow-hidden rounded-[6px]">
              <img src={GALERIA[4].src} alt={GALERIA[4].alt} width={GALERIA[4].w} height={GALERIA[4].h} loading="lazy" className="aspect-[16/9] w-full object-cover object-center" />
              <ZoomBadge />
            </div>
            <p className="mt-2.5 font-vibes text-[26px] leading-none text-vino">{GALERIA[4].caption}</p>
          </button>
        </Reveal>
      </div>
    </section>
    {/* Lightbox con swipe táctil */}
      {abierta !== null && (
        createPortal(<div
          className="fixed inset-0 z-[999] flex flex-col bg-[#1b040a]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={cerrar}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <span className="font-jakarta text-[12px] tracking-widest text-oro-claro">
              {abierta + 1} / {GALERIA.length}
            </span>
            <button
              type="button"
              onClick={cerrar}
              aria-label="Cerrar"
              className="grid h-10 w-10 place-items-center rounded-full border border-oro/70 text-perla"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-3" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALERIA[abierta].src}
              alt={GALERIA[abierta].alt}
              className="max-h-[72vh] max-w-full rounded-lg border border-oro/80 object-contain shadow-2xl"
            />
            <p className="mt-3 font-cormorant text-[20px] italic text-oro-claro">
              {GALERIA[abierta].caption}
            </p>
          </div>
          <div className="flex items-center justify-center gap-8 p-5" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-oro text-xl text-oro-claro active:scale-90">‹</button>
            <span className="font-jakarta text-[11px] tracking-wider text-perla/65">Desliza para ver más</span>
            <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className="grid h-11 w-11 place-items-center rounded-full border border-oro text-xl text-oro-claro active:scale-90">›</button>
          </div>
        </div>, document.body)
      )}
    </>
  )
}
