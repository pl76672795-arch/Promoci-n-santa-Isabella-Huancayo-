import { CANCION } from '../data/config'
import Titulo from './Titulo'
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
    <section className="seccion papel-marfil pb-12 pt-14" aria-label="Nuestra canción">
      <Titulo tono="oscuro">Nuestra Canción</Titulo>
      <div className="tarjeta mx-auto mt-6 flex max-w-[340px] items-center gap-4 p-4">
        <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-oro disco ${playing ? 'animar-giro' : ''}`}>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-perla"><span className="h-2 w-2 rounded-full bg-vino-oscuro" /></span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-cormorant text-[19px] font-semibold leading-tight text-vino">{CANCION.titulo}</p>
          <p className="truncate font-jakarta text-[12px] text-vino/70">{CANCION.artista}</p>
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[340px]">
        <div
          role="slider" tabIndex={0} aria-label="Progreso de la canción"
          aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(time)}
          onClick={onBar} onKeyDown={onKey}
          className="group relative h-6 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-vino"
        >
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-vino/15" />
          <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full oro-fondo" style={{ width: `${pct}%` }} />
          <div className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-perla bg-vino shadow" style={{ left: `${pct}%` }} />
        </div>
        <div className="mt-1 flex justify-between font-jakarta text-[11px] tabular-nums text-vino/70">
          <span>{fmt(time)}</span><span>{fmt(duration)}</span>
        </div>
      </div>

      <div className="mx-auto mt-5 grid max-w-[280px] grid-cols-3 items-center justify-items-center">
        <button onClick={restart} aria-label="Reiniciar canción" className="grid h-12 w-12 place-items-center rounded-full border border-oro text-vino transition active:scale-90">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zM9.500 12l8.500 6V6z" /></svg>
        </button>
        <button onClick={toggle} aria-label={playing ? 'Pausar' : 'Reproducir'} className="grid h-[68px] w-[68px] place-items-center rounded-full oro-fondo text-vino-oscuro shadow-[0_10px_22px_-6px_rgba(138,106,30,0.9)] transition active:scale-95">
          {playing
            ? <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            : <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}
        </button>
        <button onClick={() => skip(10)} aria-label="Adelantar 10 segundos" className="grid h-12 w-12 place-items-center rounded-full border border-oro font-jakarta text-[12px] font-bold text-vino transition active:scale-90">+10s</button>
      </div>
    </section>
  )
}
