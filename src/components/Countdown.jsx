import { EVENTO, MEDIA } from '../data/config'
import useCountdown from '../hooks/useCountdown'
import Titulo from './Titulo'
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

function Caja({ valor, etiqueta, retraso = 0 }) {
  return (
    <Reveal variante="zoom" retraso={retraso} className="flex flex-col items-center rounded-sm border border-oro/70 bg-vino-oscuro/60 py-3">
      <span className="font-cinzel text-[28px] font-semibold tabular-nums leading-none oro-texto">{String(valor).padStart(2, '0')}</span>
      <span className="mt-1.5 font-jakarta text-[10px] font-medium tracking-wider text-perla/80">{etiqueta}</span>
    </Reveal>
  )
}

export default function Countdown() {
  const t = useCountdown(EVENTO.fechaISO)
  return (
    <section className="seccion fondo-vino text-center text-perla" aria-label="Cuenta regresiva">
      <Titulo tono="claro">Falta poco</Titulo>
      <p className="font-cormorant text-[20px] italic text-perla/85">{EVENTO.fechaTexto} · {EVENTO.horaTexto}</p>

      {t.done ? (
        <p className="mt-8 font-vibes text-4xl text-oro-claro">¡Hoy es el gran día!</p>
      ) : (
        <div className="mt-7 grid grid-cols-4 gap-2.5" role="timer" aria-live="off">
          <Caja valor={t.dias} etiqueta="Días" />
          <Caja valor={t.horas} etiqueta="Horas" retraso={90} />
          <Caja valor={t.minutos} etiqueta="Min" retraso={180} />
          <Caja valor={t.segundos} etiqueta="Seg" retraso={270} />
        </div>
      )}

      {/* Espacio del calendario animado encerrando el 22 */}
      <Reveal variante="zoom" className="marco-doble mx-auto mt-9 overflow-hidden rounded-sm shadow-[0_16px_34px_-10px_rgba(0,0,0,0.65)]">
        <video src={MEDIA.videoCalendario} className="block w-full" autoPlay loop muted playsInline preload="auto" aria-label="Calendario de diciembre 2026 con el día 22 marcado" />
      </Reveal>

      <a href={gcal()} target="_blank" rel="noopener noreferrer" className="btn-oro mt-7">GUARDAR EN GOOGLE CALENDAR</a>
    </section>
  )
}
