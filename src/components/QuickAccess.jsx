import Reveal from './Reveal'

const Ico = ({ children }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

const ITEMS = [
  { id: 'ubicacion', titulo: 'Ubicación', detalle: 'Salón VIRGO', icono: <Ico><path d="M12 21s-7-6.200-7-11.500A7 7 0 0119 9.500C19 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></Ico> },
  { id: 'programa', titulo: 'Programa', detalle: '7 momentos', icono: <Ico><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h4M8 17h7" /></Ico> },
  { id: 'integrantes', titulo: '29 Alumnos', detalle: 'Nuestra promoción', icono: <Ico><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1" /><path d="M16 5.200a3 3 0 010 5.600M18 14.300A5 5 0 0121 19v1" /></Ico> },
  { id: 'confirmar', titulo: 'Confirmar', detalle: 'Tu asistencia', icono: <Ico><circle cx="12" cy="12" r="9" /><path d="M8 12.500l2.800 2.800L16.500 9.500" /></Ico> },
]

export default function QuickAccess() {
  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <section className="papel px-6 pb-14 pt-14" aria-label="Accesos rápidos">
      <Reveal className="text-center">
        <p className="font-vibes text-[36px] leading-none text-oro-oscuro">Todo lo que necesitas</p>
        <p className="mt-2 font-cormorant text-[19px] italic text-vino/75">Toca para ir directo a cada sección</p>
      </Reveal>
      <ul className="mt-8 grid grid-cols-2 gap-4">
        {ITEMS.map((it, i) => (
          <Reveal as="li" variante="zoom" retraso={i * 90} key={it.id}>
            <button onClick={() => ir(it.id)} className="tarjeta group flex w-full flex-col items-center px-3 pb-6 pt-7 text-center transition active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vino">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-oro bg-gradient-to-br from-vino to-vino-oscuro text-oro-claro shadow-[0_8px_16px_-6px_rgba(90,20,36,0.7),inset_0_0_0_3px_rgba(230,200,120,0.25)]">
                {it.icono}
              </span>
              <span className="mt-4 font-cinzel text-[16px] font-semibold tracking-[0.08em] text-vino">{it.titulo}</span>
              <span className="mt-0.5 font-cormorant text-[17px] italic text-oro-oscuro">{it.detalle}</span>
            </button>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
