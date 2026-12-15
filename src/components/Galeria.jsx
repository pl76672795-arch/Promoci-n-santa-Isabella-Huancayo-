import { useCallback, useEffect, useState } from 'react'
import { GALERIA } from '../data/config'
import Titulo from './Titulo'
import Reveal from './Reveal'

export default function Galeria() {
  const [abierta, setAbierta] = useState(null)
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

  return (
    <section className="seccion papel-marfil" aria-label="Galería">
      <Titulo tono="oscuro">Nuestros recuerdos</Titulo>

      <div className="mt-7 grid grid-cols-2 gap-3.5">
        <Reveal variante="zoom" className="col-span-2">
          <button onClick={() => setAbierta(0)} className="marco-doble block w-full overflow-hidden rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-vino" aria-label="Ampliar: salón completo con la tutora">
            <img src={GALERIA[0].src} alt={GALERIA[0].alt} width={GALERIA[0].w} height={GALERIA[0].h} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </button>
        </Reveal>
        <Reveal retraso={80}>
          <button onClick={() => setAbierta(1)} className="marco-doble block w-full overflow-hidden rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-vino" aria-label="Ampliar: grupo con casacas">
            <img src={GALERIA[1].src} alt={GALERIA[1].alt} width={GALERIA[1].w} height={GALERIA[1].h} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </button>
        </Reveal>
        <Reveal retraso={180}>
          <button onClick={() => setAbierta(2)} className="marco-doble block w-full overflow-hidden rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-vino" aria-label="Ampliar: compañeros con uniforme">
            <img src={GALERIA[2].src} alt={GALERIA[2].alt} width={GALERIA[2].w} height={GALERIA[2].h} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
          </button>
        </Reveal>
      </div>

      {abierta !== null && (
        <div className="fixed inset-y-0 left-1/2 z-[60] flex w-full max-w-[480px] -translate-x-1/2 flex-col bg-vino-oscuro/95 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={cerrar}>
          <div className="flex justify-end p-4">
            <button onClick={cerrar} aria-label="Cerrar" className="grid h-10 w-10 place-items-center rounded-full border border-oro/70 text-perla">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-3" onClick={(e) => e.stopPropagation()}>
            <img src={GALERIA[abierta].src} alt={GALERIA[abierta].alt} className="max-h-full max-w-full rounded-sm border border-oro object-contain" />
          </div>
          <div className="flex items-center justify-center gap-8 p-5" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => mover(-1)} aria-label="Foto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-oro text-oro-claro">‹</button>
            <span className="font-jakarta text-[13px] text-perla/80">{abierta + 1} / {GALERIA.length}</span>
            <button onClick={() => mover(1)} aria-label="Foto siguiente" className="grid h-11 w-11 place-items-center rounded-full border border-oro text-oro-claro">›</button>
          </div>
        </div>
      )}
    </section>
  )
}
