import { useEffect, useRef, useState } from 'react'
import { MEDIA } from '../data/config'

// etapas: portada -> video -> (fade suave antes del final) -> fin
export default function EnvelopeGate({ onOpen, onDone }) {
  const [etapa, setEtapa] = useState('portada')
  const [saliendo, setSaliendo] = useState(false)
  const [fin, setFin] = useState(false)
  const videoRef = useRef(null)
  const terminado = useRef(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const abrir = () => {
    if (etapa !== 'portada') return
    onOpen() // inicia la música dentro del gesto del usuario
    setEtapa('video')
  }

  useEffect(() => {
    if (etapa === 'video') videoRef.current?.play().catch(() => terminar())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa])

  const terminar = () => {
    if (terminado.current) return
    terminado.current = true
    setSaliendo(true)
    onDone()
    setTimeout(() => {
      document.body.style.overflow = ''
      setFin(true)
    }, 1150)
  }

  const onTimeUpdate = (e) => {
    const v = e.currentTarget
    // Inicia el fade-out 0.65 s antes del final para fundir en el destello dorado
    if (v.duration && v.duration - v.currentTime <= 0.65) {
      terminar()
    }
  }

  if (fin) return null

  return (
    <div
      className={`fixed inset-y-0 left-1/2 z-50 w-full max-w-[480px] -translate-x-1/2 overflow-hidden bg-[#22050c] transition-opacity duration-[1100ms] ease-out ${saliendo ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <img
        src={MEDIA.portada}
        alt="Sobre de invitación Promoción 2026 S.H.A.N.H.E.T."
        className="absolute inset-0 h-full w-full object-cover"
      />

      {etapa === 'portada' && (
        <div
          onClick={abrir}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && abrir()}
          aria-label="Tocar para abrir el sobre de la invitación"
          className="absolute inset-0 flex cursor-pointer flex-col justify-end"
        >
          <div className="flex flex-col items-center gap-3.5 bg-gradient-to-t from-[#1f040b]/80 via-[#2a0710]/30 to-transparent px-6 pb-[max(2.6rem,env(safe-area-inset-bottom))] pt-28">
            <p className="font-vibes text-[34px] text-oro-claro drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
              Tienes una invitación
            </p>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); abrir() }}
              className="btn-oro animar-pulso px-11 py-4 text-[13.5px]"
            >
              ABRIR SOBRE
            </button>
            <p className="font-jakarta text-[11px] tracking-[0.2em] text-perla/75 uppercase">
              Toca el sobre para comenzar
            </p>
          </div>
        </div>
      )}

      {etapa === 'video' && (
        <>
          <video
            ref={videoRef}
            src={MEDIA.videoApertura}
            className="absolute inset-0 h-full w-full object-cover"
            playsInline
            muted={MEDIA.videoAperturaSilenciado}
            preload="auto"
            onTimeUpdate={onTimeUpdate}
            onEnded={terminar}
            onError={terminar}
          />
          <button
            type="button"
            onClick={terminar}
            className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full border border-oro/70 bg-[#22050c]/60 px-4 py-1.5 font-jakarta text-[12.5px] font-medium tracking-wide text-perla backdrop-blur-md transition active:scale-95"
          >
            Saltar →
          </button>
        </>
      )}
    </div>
  )
}
