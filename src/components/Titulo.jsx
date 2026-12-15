import Ornamento from './Ornamento'
import Reveal from './Reveal'

export default function Titulo({ children, tono = 'oscuro' }) {
  const color = tono === 'claro' ? 'text-oro-claro' : 'text-vino'
  return (
    <Reveal className="mb-2 text-center">
      <Ornamento />
      <h2 className={`mt-4 font-cinzel text-[27px] font-semibold leading-tight tracking-[0.12em] [text-wrap:balance] ${color}`}>{children}</h2>
    </Reveal>
  )
}
