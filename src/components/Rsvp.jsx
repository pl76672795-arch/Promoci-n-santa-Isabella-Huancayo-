import { useState } from 'react'
import { EVENTO } from '../data/config'
import Titulo from './Titulo'
import Reveal from './Reveal'

export default function Rsvp() {
  const [nombre, setNombre] = useState('')
  const [asiste, setAsiste] = useState('si')
  const [cantidad, setCantidad] = useState(1)
  const [saludo, setSaludo] = useState('')
  const [error, setError] = useState('')

  const enviar = (e) => {
    e.preventDefault()
    if (!nombre.trim()) { setError('Escribe tu nombre para confirmar.'); return }
    setError('')
    const base = `Ceremonia y Fiesta de Promoción ${EVENTO.siglas} 2026 (${EVENTO.fechaTexto}, ${EVENTO.horaTexto})`
    let msg = asiste === 'si'
      ? `Hola, soy ${nombre.trim()}. ✅ Confirmo mi asistencia a la ${base}.\nAsistentes: ${cantidad}`
      : `Hola, soy ${nombre.trim()}. ❌ Lamentablemente no podré asistir a la ${base}.`
    if (saludo.trim()) msg += `\nSaludo: ${saludo.trim()}`
    window.open(`https://wa.me/${EVENTO.whatsappRSVP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  const opcion = (valor, texto) => (
    <label className={`flex-1 cursor-pointer rounded-sm border px-3 py-3 text-center font-cinzel text-[13px] font-semibold tracking-[0.12em] transition ${asiste === valor ? 'border-oro bg-oro text-vino-oscuro' : 'border-oro/50 text-perla'}`}>
      <input type="radio" name="asiste" value={valor} checked={asiste === valor} onChange={() => setAsiste(valor)} className="sr-only" />
      {texto}
    </label>
  )

  return (
    <section id="confirmar" className="seccion scroll-mt-4 fondo-vino text-perla" aria-label="Confirmar asistencia">
      <Titulo tono="claro">Confirmar asistencia</Titulo>
      <p className="text-center font-cormorant text-[21px] italic text-perla/85">Tu presencia hará inolvidable este día</p>

      <form onSubmit={enviar} className="mt-7 space-y-5" noValidate>
        <div>
          <label htmlFor="nombre" className="mb-1.5 block font-jakarta text-[12px] font-semibold text-oro-claro">Tu nombre completo</label>
          <input id="nombre" className="campo" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. María Pérez" autoComplete="name" aria-invalid={!!error} aria-describedby={error ? 'err-nombre' : undefined} />
          {error && <p id="err-nombre" className="mt-1.5 font-jakarta text-[12px] text-oro-claro">{error}</p>}
        </div>

        <fieldset>
          <legend className="mb-1.5 font-jakarta text-[12px] font-semibold text-oro-claro">¿Asistirás?</legend>
          <div className="flex gap-3">{opcion('si', 'SÍ ASISTIRÉ')}{opcion('no', 'NO PODRÉ')}</div>
        </fieldset>

        {asiste === 'si' && (
          <div>
            <label htmlFor="cantidad" className="mb-1.5 block font-jakarta text-[12px] font-semibold text-oro-claro">Cantidad de asistentes</label>
            <select id="cantidad" className="campo" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>)}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="saludo" className="mb-1.5 block font-jakarta text-[12px] font-semibold text-oro-claro">Saludo para la promoción (opcional)</label>
          <textarea id="saludo" rows={3} className="campo resize-none" value={saludo} onChange={(e) => setSaludo(e.target.value)} placeholder="Escribe unas palabras…" />
        </div>

        <button type="submit" className="btn-oro w-full py-4">ENVIAR POR WHATSAPP</button>
      </form>
    </section>
  )
}
