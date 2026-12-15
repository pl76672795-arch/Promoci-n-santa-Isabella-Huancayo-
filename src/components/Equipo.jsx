import { AUTORIDADES, JUNTA_PADRES, JUNTA_ALUMNOS } from '../data/config'
import Reveal from './Reveal'

function Grupo({ titulo, lista, retraso = 0 }) {
  return (
    <Reveal retraso={retraso} className="tarjeta-editorial px-6 py-8 text-center">
      <h3 className="font-cinzel text-[13.5px] font-semibold tracking-[0.22em] text-vino uppercase [text-wrap:balance]">
        {titulo}
      </h3>
      <div className="filete !my-3.5" />
      <dl className="space-y-4">
        {lista.map((p) => (
          <div key={p.cargo}>
            <dt className="font-cormorant text-[17.5px] italic text-oro-oscuro">{p.cargo}</dt>
            <dd className="mt-0.5 font-cinzel text-[15px] font-semibold leading-snug tracking-wide text-vino-oscuro">
              {p.nombre}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}

export default function Equipo() {
  return (
    <section className="seccion fondo-laureles" aria-label="Autoridades y juntas directivas">
      <Reveal className="text-center">
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-oscuro">CON GRATITUD Y ORGULLO</p>
        <h2 className="mt-1 font-vibes text-[48px] leading-none text-vino">Quienes nos acompañan</h2>
      </Reveal>

      <div className="mt-7 space-y-5">
        <Grupo titulo="Autoridades y Padrino" lista={AUTORIDADES} />
        <Grupo titulo="Junta Directiva · Padres" lista={JUNTA_PADRES} retraso={80} />
        <Grupo titulo="Junta Directiva · Alumnos" lista={JUNTA_ALUMNOS} retraso={140} />
      </div>
    </section>
  )
}
