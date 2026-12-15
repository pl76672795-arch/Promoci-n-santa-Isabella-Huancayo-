import { useState } from 'react'
import { EVENTO } from '../data/config'
import Reveal from './Reveal'

export default function Rsvp() {
  const [nombre, setNombre] = useState('')
  const [asiste, setAsiste] = useState('si')
  const [cantidad, setCantidad] = useState(1)
  const [saludo, setSaludo] = useState('')
  const [error, setError] = useState('')
  const [estado, setEstado] = useState('')

  const construirMensaje = () => {
    const base = `Ceremonia y Fiesta de Promoción ${EVENTO.siglas} 2026 (${EVENTO.fechaTexto}, ${EVENTO.horaTexto})`
    let msg = asiste === 'si'
      ? `Hola, soy ${nombre.trim()}. Confirmo mi asistencia a la ${base}.\nAsistentes: ${cantidad}`
      : `Hola, soy ${nombre.trim()}. Lamentablemente no podré asistir a la ${base}.`
    if (saludo.trim()) msg += `\nSaludo: ${saludo.trim()}`
    return msg
  }

  const enviar = (e) => {
    e.preventDefault()
    if (!nombre.trim()) { setError('Escribe tu nombre para confirmar.'); return }
    setError('')
    const msg = construirMensaje()
    setEstado('Abriendo WhatsApp con tu confirmación…')
    setTimeout(() => setEstado(''), 3500)
    window.open(`https://wa.me/${EVENTO.whatsappRSVP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  const copiarMensaje = async () => {
    if (!nombre.trim()) { setError('Escribe tu nombre primero para copiar el mensaje.'); return }
    setError('')
    try {
      await navigator.clipboard.writeText(construirMensaje())
      setEstado('✓ Mensaje copiado. Puedes pegarlo directo en WhatsApp.')
      setTimeout(() => setEstado(''), 3200)
    } catch {
      setEstado('No se pudo copiar automáticamente; usa el botón de WhatsApp.')
    }
  }

  const opcion = (valor, texto) => (
    <label
      className={`flex-1 cursor-pointer rounded-xl border px-3 py-3 text-center font-jakarta text-[13px] font-semibold transition ${
        asiste === valor
          ? 'border-vino bg-vino text-perla shadow-md'
          : 'border-oro/50 bg-white/80 text-vino hover:border-vino/60'
      }`}
    >
      <input
        type="radio"
        name="asiste"
        value={valor}
        checked={asiste === valor}
        onChange={() => setAsiste(valor)}
        className="sr-only"
      />
      {texto}
    </label>
  )

  return (
    <section id="confirmar" className="seccion scroll-mt-4 fondo-laureles text-vino-oscuro" aria-label="Confirmar asistencia">
      <Reveal className="text-center">
        <p className="font-cinzel text-[10.5px] tracking-[0.28em] text-oro-oscuro">CONFIRMA TU ASISTENCIA</p>
        <h2 className="mt-1 font-vibes text-[50px] leading-none text-vino">Acompáñanos</h2>
        <p className="mt-2 font-cormorant text-[19px] italic text-vino/80">
          Tu presencia hará inolvidable este día tan especial
        </p>
      </Reveal>

      <Reveal retraso={100} className="tarjeta-editorial mx-auto mt-7 max-w-[380px] p-6">
        <form onSubmit={enviar} className="space-y-4" noValidate>
          <div>
            <label htmlFor="nombre" className="mb-1.5 block font-jakarta text-[11px] font-semibold tracking-[0.12em] text-oro-oscuro uppercase">
              Nombre y apellido
            </label>
            <input
              id="nombre"
              className="campo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Familia Pérez Mendoza"
              autoComplete="name"
              aria-invalid={!!error}
              aria-describedby={error ? 'err-nombre' : undefined}
            />
            {error && <p id="err-nombre" className="mt-1.5 font-jakarta text-[12px] text-vino">{error}</p>}
          </div>

          <fieldset>
            <legend className="mb-1.5 font-jakarta text-[11px] font-semibold tracking-[0.12em] text-oro-oscuro uppercase">
              ¿Asistirás?
            </legend>
            <div className="flex gap-2.5">
              {opcion('si', 'Sí, asistiré')}
              {opcion('no', 'No podré')}
            </div>
          </fieldset>

          {asiste === 'si' && (
            <div>
              <label htmlFor="cantidad" className="mb-1.5 block font-jakarta text-[11px] font-semibold tracking-[0.12em] text-oro-oscuro uppercase">
                N.° de personas
              </label>
              <select
                id="cantidad"
                className="campo"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="saludo" className="mb-1.5 block font-jakarta text-[11px] font-semibold tracking-[0.12em] text-oro-oscuro uppercase">
              Saludo para la promoción (opcional)
            </label>
            <textarea
              id="saludo"
              rows={3}
              className="campo resize-none"
              value={saludo}
              onChange={(e) => setSaludo(e.target.value)}
              placeholder="Escribe unas palabras de cariño…"
            />
          </div>

          <button type="submit" className="btn-vino w-full py-4">
            ENVIAR CONFIRMACIÓN POR WHATSAPP
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={copiarMensaje}
              className="font-jakarta text-[12px] font-medium text-vino/75 underline decoration-oro/70 underline-offset-4 transition hover:text-vino"
            >
              Copiar mensaje
            </button>
          </div>

          {estado && (
            <p className="rounded-lg bg-vino/10 px-3 py-2 text-center font-jakarta text-[12px] font-medium text-vino" role="status">
              {estado}
            </p>
          )}
        </form>
      </Reveal>
    </section>
  )
}
