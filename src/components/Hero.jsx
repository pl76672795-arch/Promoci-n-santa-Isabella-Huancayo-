import { useContext } from 'react'
import { CANCION, EVENTO, GALERIA } from '../data/config'
import { ListoContext } from './Reveal'
import Emblema from './Emblema'

const d = (ms) => ({ '--d': `${ms}ms` })

const fmt = (s) => {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  const r = Math.floor(s % 60)
  return `${m}:${r.toString().padStart(2, '0')}`
}

const Ico = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const ACCESOS = [
  { id: 'ubicacion', label: 'UBICACIÓN MAPS', icono: <Ico><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Ico> },
  { id: 'programa', label: 'PROGRAMA GALA', icono: <Ico><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h4M8 17h7" /></Ico> },
  { id: 'galeria', label: 'GALERÍA FOTOS', icono: <Ico><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10.5" r="1.5" /><path d="M21 16l-5-5-6 6-3-3-4 4" /></Ico> },
  { id: 'confirmar', label: 'CONFIRMAR ASISTENCIA', icono: <Ico><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.8-5.2" /></Ico> },
]

export default function Hero({ audio }) {
  const listo = useContext(ListoContext)
  const { playing, time, duration, toggle, seek } = audio
  const pct = duration ? (time / duration) * 100 : 0

  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const onBar = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    seek((e.clientX - r.left) / r.width)
  }

  return (
    <header className={`relative bg-[#FAF6EE] pb-10 text-center text-vino-oscuro ${listo ? 'hero-on' : ''}`}>
      {/* Portada fotográfica a sangre con desvanecimiento seda marfil */}
      <div className="relative h-[430px] w-full overflow-hidden">
        <img
          src={GALERIA[0].src}
          alt={GALERIA[0].alt}
          width={GALERIA[0].w}
          height={GALERIA[0].h}
          className="h-full w-full object-cover object-[50%_26%]"
        />
        {/* Gradiente superior sutil para legibilidad de la etiqueta */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#23060d]/70 via-[#23060d]/25 to-transparent" />
        {/* Desvanecimiento inferior orgánico hacia el papel marfil */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/80 to-transparent" />

        <div className="hero-item absolute inset-x-0 top-5 px-4" style={d(80)}>
          <span className="inline-block rounded-full border border-oro-claro/45 bg-[#26070f]/50 px-4 py-1 font-cinzel text-[10px] tracking-[0.26em] text-perla backdrop-blur-sm">
            {EVENTO.nombreEvento.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Medallón emblema sobrepuesto al borde suave */}
      <div className="relative z-10 -mt-16 px-6">
        <div
          className="hero-item mx-auto grid h-[88px] w-[88px] place-items-center rounded-full border-2 border-oro/80 bg-[#FAF6EE] p-1.5 shadow-[0_12px_28px_-10px_rgba(90,20,36,0.4)]"
          style={d(200)}
        >
          <Emblema className="h-full w-full" />
        </div>

        <p className="hero-item mt-4 font-vibes text-[52px] leading-[0.98] oro-brillo" style={d(320)}>
          Promoción {EVENTO.promocion}
        </p>

        <h1
          className="hero-item mt-1 font-cinzel text-[32px] font-semibold leading-tight tracking-[0.14em] text-vino"
          style={d(460)}
        >
          {EVENTO.siglas}
        </h1>

        <p
          className="hero-item mt-2.5 font-cinzel text-[11.5px] font-semibold tracking-[0.24em] text-oro-oscuro"
          style={d(580)}
        >
          {EVENTO.fechaCorta} · {EVENTO.horaTexto.toUpperCase()}
        </p>

        <p
          className="hero-item mx-auto mt-1.5 max-w-[330px] font-cormorant text-[18px] italic leading-snug text-vino/80"
          style={d(680)}
        >
          {EVENTO.institucionCorta}
        </p>

        {/* Barra compacta de música estilo editorial (Alex & Diana) */}
        <div
          className="hero-item mx-auto mt-6 rounded-2xl border border-oro/45 bg-gradient-to-r from-[#3A0C18] via-[#4D1221] to-[#340914] px-4 py-3.5 text-left text-perla shadow-[0_18px_36px_-16px_rgba(58,12,24,0.75)]"
          style={d(820)}
        >
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pausar canción' : 'Reproducir canción'}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full oro-fondo text-vino-oscuro shadow-md transition active:scale-95"
            >
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>

            <div className="min-w-0 flex-1">
              <p className="font-jakarta text-[9.5px] font-semibold tracking-[0.22em] text-oro-claro uppercase">
                Nuestra Canción
              </p>
              <p className="truncate font-cormorant text-[18px] italic leading-tight text-perla">
                {CANCION.titulo} — <span className="text-perla/80">{CANCION.artista}</span>
              </p>
            </div>

            {playing && (
              <div className="flex h-4 items-end gap-[2.5px] pr-1" aria-hidden="true">
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-oro-claro" style={{ animationDelay: '0ms' }} />
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-oro-claro" style={{ animationDelay: '180ms' }} />
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-oro-claro" style={{ animationDelay: '340ms' }} />
              </div>
            )}
          </div>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Progreso de la canción"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            onClick={onBar}
            className="mt-3 flex cursor-pointer items-center gap-2.5"
          >
            <span className="w-8 font-jakarta text-[10px] tabular-nums text-perla/75">{fmt(time)}</span>
            <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
              <div className="h-full rounded-full oro-fondo" style={{ width: `${pct}%` }} />
            </div>
            <span className="w-8 text-right font-jakarta text-[10px] tabular-nums text-perla/75">{fmt(duration)}</span>
          </div>
        </div>

        {/* 4 accesos rápidos circulares limpios */}
        <nav className="hero-item mt-7 grid grid-cols-4 gap-2" style={d(960)} aria-label="Accesos rápidos">
          {ACCESOS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => ir(a.id)}
              className="group flex flex-col items-center gap-2 focus-visible:outline-none"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-oro/55 bg-white/90 text-vino shadow-[0_8px_18px_-10px_rgba(90,20,36,0.35)] transition group-active:scale-95 group-hover:border-vino">
                {a.icono}
              </span>
              <span className="font-jakarta text-[9.5px] font-semibold leading-tight tracking-[0.08em] text-vino/85">
                {a.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
