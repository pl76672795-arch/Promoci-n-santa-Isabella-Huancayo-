import { EVENTO, MEDIA } from '../data/config'
import useCountdown from '../hooks/useCountdown'
import Reveal from './Reveal'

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

const descargarICS = () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CyP Invitaciones//Promocion SHANHET 2026//ES',
    'BEGIN:VEVENT',
    'DTSTART:20261222T170000Z',
    'DTEND:20261222T220000Z',
    `SUMMARY:Ceremonia y Fiesta de Promoción ${EVENTO.siglas} 2026`,
    `LOCATION:${EVENTO.lugar}, ${EVENTO.direccion}`,
    `DESCRIPTION:${EVENTO.institucion} - "${EVENTO.lema}". Vestimenta: ${EVENTO.vestimenta}. Mapa: ${EVENTO.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Promocion-SHANHET-2026.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function Caja({ valor, etiqueta, retraso = 0 }) {
  return (
    <Reveal
      variante="zoom"
      retraso={retraso}
      className="tarjeta-editorial flex flex-col items-center py-3.5"
    >
      <span className="font-cinzel text-[27px] font-semibold tabular-nums leading-none text-vino">
        {String(valor).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-jakarta text-[9.5px] font-semibold tracking-[0.14em] text-oro-oscuro uppercase">
        {etiqueta}
      </span>
    </Reveal>
  )
}

export default function Countdown() {
  const t = useCountdown(EVENTO.fechaISO)
  return (
    <section className="seccion fondo-papel-sol text-center text-vino-oscuro" aria-label="Reserva la fecha y cuenta regresiva">
      <Reveal>
        <p className="font-cinzel text-[11px] tracking-[0.28em] text-oro-oscuro">¡PREPÁRATE! SOLO FALTAN…</p>
        <h2 className="mt-1 font-vibes text-[50px] leading-none text-vino">Reserva la Fecha</h2>
      </Reveal>

      {/* Bloque tipográfico de fecha estilo editorial */}
      <Reveal retraso={80} className="mx-auto mt-5 max-w-[320px]">
        <p className="font-cinzel text-[12px] tracking-[0.34em] text-oro-oscuro">DICIEMBRE</p>
        <div className="mt-2 grid grid-cols-3 items-center">
          <span className="border-y border-oro/50 py-1.5 font-cinzel text-[11.5px] tracking-[0.16em] text-vino">MARTES</span>
          <span className="font-cormorant text-[52px] font-semibold leading-none text-vino">22</span>
          <span className="border-y border-oro/50 py-1.5 font-cinzel text-[11.5px] tracking-[0.12em] text-vino">12:00 M.</span>
        </div>
        <p className="mt-1 font-cinzel text-[13px] tracking-[0.34em] text-oro-oscuro">2026</p>
      </Reveal>

      {t.done ? (
        <p className="mt-7 font-vibes text-4xl text-vino">¡Hoy es el gran día!</p>
      ) : (
        <div className="mt-6 grid grid-cols-4 gap-2.5" role="timer" aria-live="off">
          <Caja valor={t.dias} etiqueta="Días" />
          <Caja valor={t.horas} etiqueta="Horas" retraso={80} />
          <Caja valor={t.minutos} etiqueta="Min" retraso={160} />
          <Caja valor={t.segundos} etiqueta="Seg" retraso={240} />
        </div>
      )}

      {/* Calendario animado encerrando el 22 */}
      <Reveal variante="zoom" retraso={140} className="mx-auto mt-8 max-w-[355px] overflow-hidden rounded-[22px] border border-oro/60 bg-white/75 p-2 shadow-[0_24px_48px_-18px_rgba(62,12,24,0.35)]">
        <video
          src={MEDIA.videoCalendario}
          className="block w-full rounded-[16px]"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Calendario de diciembre 2026 con el día 22 marcado"
        />
      </Reveal>

      <div className="mx-auto mt-7 flex max-w-[340px] flex-col gap-3">
        <a href={gcal()} target="_blank" rel="noopener noreferrer" className="btn-vino w-full">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
          GUARDAR EN GOOGLE CALENDAR
        </a>
        <button type="button" onClick={descargarICS} className="btn-linea w-full">
          DESCARGAR RECORDATORIO .ICS
        </button>
      </div>
    </section>
  )
}
