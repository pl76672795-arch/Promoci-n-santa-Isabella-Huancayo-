import { EVENTO } from '../data/config'

export default function Footer() {
  return (
    <footer className="bg-vino-oscuro px-6 pb-24 pt-10 text-center">
      <p className="font-vibes text-[30px] text-oro-claro">Siempre hermanos</p>
      <p className="mt-1 font-cinzel text-[11px] tracking-[0.3em] text-perla/70">{EVENTO.siglas} · 2026</p>
      <a href={EVENTO.disenoUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block font-jakarta text-[11px] text-perla/45 underline-offset-4 hover:text-perla/70 hover:underline">
        Diseñado por CyP Invitaciones
      </a>
    </footer>
  )
}
