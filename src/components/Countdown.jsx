import { EVENTO, MEDIA } from '../data/config'
import useCountdown from '../hooks/useCountdown'

// 12:00 m. Perú (UTC-5) = 17:00 UTC. Fin estimado: 22:00 UTC (5 h).
const gcal = () => {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Ceremonia y Fiesta de Promoción ${EVENTO.siglas} 2026`,
    dates: '20261222T170000Z/20261222T220000Z',
    details: `${EVENTO.institucion}\n"${EVENTO.lema}"\nVestimenta: ${EVENTO.vestimenta}\nMapa: ${EVENTO.mapsUrl}`,
    location: `${EVENTO.lugar}, ${EVENTO.direccion}`,
    ctz: 'America/Lima',
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

function Caja({ valor, etiqueta }) {
  return (
    <div className="flex flex-col items-center rounded-sm border border-oro/70 bg-vino-oscuro/60 py-3">
      <span className="font-cinzel text-[28px] font-semibold tabular-nums leading-none oro-texto">{String(valor).padStart(2, '0')}</span>
      <span className="mt-1.5 font-jakarta text-[10px] font-medium tracking-wider text-perla/80">{etiqueta}</span>
    </div>
  )
}

export default function Countdown() {
  const t = useCountdown(EVENTO.fechaISO)
  return (
    <section className="seccion bg-vino text-center text-perla" aria-label="Cuenta regresiva">
      <h2 className="titulo text-oro-claro">Falta poco</h2>
      <div className="filete" />
      <p className="font-cormorant text-[18px] italic text-perla/85">{EVENTO.fechaTexto} · {EVENTO.horaTexto}</p>

      {t.done ? (
        <p className="mt-8 font-vibes text-4xl text-oro-claro">¡Hoy es el gran día!</p>
      ) : (
        <div className="mt-7 grid grid-cols-4 gap-2.5" role="timer" aria-live="off">
          <Caja valor={t.dias} etiqueta="Días" />
          <Caja valor={t.horas} etiqueta="Horas" />
          <Caja valor={t.minutos} etiqueta="Min" />
          <Caja valor={t.segundos} etiqueta="Seg" />
        </div>
      )}

      {/* Espacio del calendario animado encerrando el 22 */}
      <div className="mx-auto mt-8 overflow-hidden rounded-sm border-2 border-oro shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)]">
        <video src={MEDIA.videoCalendario} className="block w-full" autoPlay loop muted playsInline preload="auto" aria-label="Calendario de diciembre 2026 con el día 22 marcado" />
      </div>

      <a href={gcal()} target="_blank" rel="noopener noreferrer" className="btn-oro mt-7">GUARDAR EN GOOGLE CALENDAR</a>
    </section>
  )
}
