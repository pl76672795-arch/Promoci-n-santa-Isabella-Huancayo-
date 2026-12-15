import { AUTORIDADES, JUNTA_PADRES, JUNTA_ALUMNOS } from '../data/config'
import Ornamento from './Ornamento'

function Grupo({ titulo, lista, destacado = false }) {
  return (
    <div className={`tarjeta px-5 py-6 text-center ${destacado ? 'bg-marfil' : ''}`}>
      <h3 className="font-cinzel text-[15px] font-semibold tracking-[0.14em] text-vino">{titulo}</h3>
      <div className="filete !my-3" />
      <dl className="space-y-3.5">
        {lista.map((p) => (
          <div key={p.cargo}>
            <dt className="font-jakarta text-[11px] font-semibold tracking-wide text-oro-oscuro">{p.cargo}</dt>
            <dd className="font-cormorant text-[20px] font-semibold leading-tight text-vino-oscuro">{p.nombre}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function Equipo() {
  return (
    <section className="seccion bg-perla" aria-label="Autoridades y juntas directivas">
      <h2 className="titulo text-vino">Quienes nos acompañan</h2>
      <Ornamento className="my-4" />
      <div className="space-y-5">
        <Grupo titulo="Autoridades y Padrino" lista={AUTORIDADES} destacado />
        <Grupo titulo="Junta Directiva · Padres" lista={JUNTA_PADRES} />
        <Grupo titulo="Junta Directiva · Alumnos" lista={JUNTA_ALUMNOS} />
      </div>
    </section>
  )
}
