import { AUTORIDADES, JUNTA_PADRES, JUNTA_ALUMNOS } from '../data/config'
import Esquinas from './Esquinas'
import Titulo from './Titulo'
import Reveal from './Reveal'

function Grupo({ titulo, lista, destacado = false }) {
  return (
    <Reveal className={`tarjeta relative px-6 py-10 text-center ${destacado ? 'tarjeta-destacada' : ''}`}>
      <Esquinas />
      <h3 className="font-cinzel text-[17px] font-semibold tracking-[0.16em] text-vino [text-wrap:balance]">{titulo}</h3>
      <div className="filete !my-4" />
      <dl className="space-y-5">
        {lista.map((p) => (
          <div key={p.cargo}>
            <dt className="font-cormorant text-[18px] italic text-oro-oscuro">{p.cargo}</dt>
            <dd className="mt-0.5 font-cinzel text-[16.5px] font-semibold leading-snug tracking-wide text-vino-oscuro">{p.nombre}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}

export default function Equipo() {
  return (
    <section className="seccion papel" aria-label="Autoridades y juntas directivas">
      <Titulo>Quienes nos acompañan</Titulo>
      <div className="mt-7 space-y-6">
        <Grupo titulo="Autoridades y Padrino" lista={AUTORIDADES} destacado />
        <Grupo titulo="Junta Directiva · Padres" lista={JUNTA_PADRES} />
        <Grupo titulo="Junta Directiva · Alumnos" lista={JUNTA_ALUMNOS} />
      </div>
    </section>
  )
}
