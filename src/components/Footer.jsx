import { EVENTO } from '../data/config'

const MENSAJE = 'Hola CyP Invitaciones 👋 Vi la invitación de la Promoción S.H.A.N.H.E.T. 2026 y me encantó. Quiero una invitación digital para mi evento. ¿Me pueden dar información?'
const WA = `${EVENTO.disenoUrl}?text=${encodeURIComponent(MENSAJE)}`

export default function Footer() {
  return (
    <footer className="bg-vino-oscuro px-6 pb-28 pt-9 text-center">
      <div className="filete !mt-0" />
      <a href={EVENTO.catalogoUrl} target="_blank" rel="noopener noreferrer" className="font-cinzel text-[12px] tracking-[0.18em] text-perla/70 underline-offset-4 transition hover:text-oro-claro hover:underline">
        Diseñado por CyP Invitaciones
      </a>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <a href={EVENTO.catalogoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-oro/50 px-4 py-2 font-jakarta text-[12px] font-medium text-oro-claro transition active:scale-95">
          Ver catálogo
        </a>
        <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-full border border-oro/50 px-4 py-2 font-jakarta text-[12px] font-medium text-oro-claro transition active:scale-95">
          Quiero una igual
        </a>
      </div>
    </footer>
  )
}
