import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setP(h > 0 ? Math.min(window.scrollY / h, 1) : 0)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex justify-center" aria-hidden="true">
      <div className="h-[3px] w-full max-w-[480px] bg-vino-oscuro/30">
        <div className="h-full origin-left oro-fondo" style={{ transform: `scaleX(${p})` }} />
      </div>
    </div>
  )
}
