import { EVENTO } from '../data/config'

const MENSAJE = 'Hola CyP Invitaciones, vi la invitación de la Promoción S.H.A.N.H.E.T. 2026 y me encantó. Quiero una invitación digital para mi evento. ¿Me pueden dar información?'
const WA = `${EVENTO.disenoUrl}?text=${encodeURIComponent(MENSAJE)}`

export default function Footer() {
  return (
    <footer className="bg-[#1b040a] px-6 pb-24 pt-9 text-center">
      <div className="filete !mt-0" />
      <p className="font-jakarta text-[11px] tracking-wide text-perla/55">
        ¿Quieres una invitación digital como esta?
      </p>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block font-cinzel text-[12.5px] tracking-[0.2em] text-oro-claro underline-offset-4 transition hover:underline"
      >
        Diseñado por CyP Invitaciones
      </a>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-oro/60 bg-oro/10 px-4 py-2 font-jakarta text-[11.5px] font-medium text-oro-claro transition active:scale-95"
        >
          Quiero una igual
        </a>
        <a
          href={EVENTO.catalogoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-oro/40 px-4 py-2 font-jakarta text-[11.5px] font-medium text-perla/80 transition active:scale-95"
        >
          Ver catálogo
        </a>
      </div>
    </footer>
  )
}
