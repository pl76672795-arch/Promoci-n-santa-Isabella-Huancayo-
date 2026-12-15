import { useEffect, useRef, useState } from 'react'
import { MEDIA } from '../data/config'

// etapas: portada -> video -> (fade) -> fin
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
    setSaliendo(true)          // la invitación ya está debajo; el telón se desvanece
    onDone()
    setTimeout(() => { document.body.style.overflow = ''; setFin(true) }, 1200)
  }

  if (fin) return null

  return (
    <div
      className={`fixed inset-y-0 left-1/2 z-50 w-full max-w-[480px] -translate-x-1/2 overflow-hidden bg-vino-oscuro transition-opacity duration-[1100ms] ease-out ${saliendo ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <img src={MEDIA.portada} alt="Sobre de invitación Promoción 2026 S.H.A.N.H.E.T." className="absolute inset-0 h-full w-full object-cover" />

      {etapa === 'portada' && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-vino-oscuro/70 via-vino-oscuro/25 to-transparent px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24">
          <p className="font-vibes text-3xl text-oro-claro drop-shadow">Tienes una invitación</p>
          <button onClick={abrir} className="btn-oro animar-pulso px-10 py-4 text-[14px]">ABRIR SOBRE</button>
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
            onEnded={terminar}
            onError={terminar}
          />
          <button
            onClick={terminar}
            className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full border border-oro/70 bg-vino-oscuro/55 px-4 py-1.5 font-jakarta text-[13px] font-medium tracking-wide text-perla backdrop-blur-sm"
          >
            Saltar ›
          </button>
        </>
      )}
    </div>
  )
}
