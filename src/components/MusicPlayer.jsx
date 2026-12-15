import { CANCION, EVENTO } from '../data/config'
import Reveal from './Reveal'

const fmt = (s) => {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  const r = Math.floor(s % 60)
  return `${m}:${r.toString().padStart(2, '0')}`
}

export default function MusicPlayer({ audio }) {
  const { playing, time, duration, toggle, restart, seek, skip } = audio
  const pct = duration ? (time / duration) * 100 : 0

  const onBar = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    seek((e.clientX - r.left) / r.width)
  }
  const onKey = (e) => {
    if (!duration) return
    if (e.key === 'ArrowRight') seek((time + 5) / duration)
    if (e.key === 'ArrowLeft') seek((time - 5) / duration)
  }

  return (
    <section className="seccion fondo-laureles text-center" aria-label="Nuestra canción">
      <Reveal>
        <h2 className="font-vibes text-[48px] leading-none text-vino">Nuestra canción</h2>
        <p className="mt-2 font-cormorant text-[19px] italic text-vino/75">
          Dale play y déjate llevar por el ritmo de nuestra promo
        </p>
      </Reveal>

      {/* Tarjeta tocadiscos de lujo en terciopelo borgoña */}
      <Reveal variante="zoom" retraso={120} className="fondo-terciopelo mx-auto mt-7 max-w-[355px] overflow-hidden rounded-[26px] border border-oro/60 px-6 pb-7 pt-8 text-perla shadow-[0_26px_54px_-18px_rgba(45,8,18,0.75)]">
        <div className="pointer-events-none absolute inset-2.5 z-[1] rounded-[20px] border border-oro/25" aria-hidden="true" />

        {/* Vinilo giratorio + brazo dorado animado */}
        <div className="relative mx-auto flex h-[196px] w-[228px] items-center justify-center">
          <div
            className={`vinilo relative grid h-[178px] w-[178px] place-items-center rounded-full ${playing ? 'animar-giro' : ''}`}
          >
            {/* Etiqueta central dorada */}
            <div className="grid h-[64px] w-[64px] place-items-center rounded-full border-2 border-[#3E0C18] oro-fondo text-center shadow-inner">
              <span className="font-cinzel text-[8px] font-bold leading-tight tracking-[0.08em] text-vino-oscuro">
                {EVENTO.siglas}
                <br />
                {EVENTO.promocion}
              </span>
            </div>
            <span className="absolute h-2.5 w-2.5 rounded-full bg-[#24060e] ring-1 ring-oro/60" />
          </div>

          {/* Brazo del tocadiscos dorado */}
          <svg
            width="64"
            height="136"
            viewBox="0 0 64 136"
            className={`pointer-events-none absolute right-0 top-1 origin-[46px_22px] transition-transform duration-700 ease-out ${playing ? 'rotate-[22deg]' : 'rotate-0'}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brazoOro" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5E1A4" />
                <stop offset="55%" stopColor="#C59B38" />
                <stop offset="100%" stopColor="#8A6A1E" />
              </linearGradient>
            </defs>
            <circle cx="46" cy="22" r="13" fill="url(#brazoOro)" stroke="#2a0812" strokeWidth="2" />
            <circle cx="46" cy="22" r="5" fill="#3E0C18" />
            <path d="M46 32 L46 78 L24 114" fill="none" stroke="url(#brazoOro)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="16" y="109" width="12" height="18" rx="3" transform="rotate(30 22 118)" fill="url(#brazoOro)" stroke="#2a0812" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Título y artista corregidos */}
        <div className="mt-5">
          <p className="font-cormorant text-[24px] font-semibold leading-tight text-perla">
            {CANCION.titulo}
          </p>
          <p className="mt-0.5 font-jakarta text-[12px] tracking-wide text-oro-claro/90">
            {CANCION.artista}
          </p>
        </div>

        {/* Barra de progreso */}
        <div className="mt-5">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Progreso de la canción"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            onClick={onBar}
            onKeyDown={onKey}
            className="group relative h-6 cursor-pointer focus-visible:outline-none"
          >
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/15" />
            <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full oro-fondo" style={{ width: `${pct}%` }} />
            <div
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#2a0812] bg-oro-claro shadow"
              style={{ left: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between font-jakarta text-[11px] tabular-nums text-perla/70">
            <span>{fmt(time)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>

        {/* Controles */}
        <div className="mx-auto mt-4 grid max-w-[230px] grid-cols-3 items-center justify-items-center">
          <button
            type="button"
            onClick={restart}
            aria-label="Reiniciar canción"
            className="grid h-11 w-11 place-items-center rounded-full border border-oro/55 text-oro-claro transition active:scale-90"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zM9.5 12l8.5 6V6z" /></svg>
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pausar' : 'Reproducir'}
            className="grid h-16 w-16 place-items-center rounded-full oro-fondo text-vino-oscuro shadow-[0_12px_26px_-6px_rgba(230,200,120,0.65)] transition active:scale-95"
          >
            {playing ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => skip(10)}
            aria-label="Adelantar 10 segundos"
            className="grid h-11 w-11 place-items-center rounded-full border border-oro/55 font-jakarta text-[11px] font-bold text-oro-claro transition active:scale-90"
          >
            +10s
          </button>
        </div>
      </Reveal>
    </section>
  )
}
