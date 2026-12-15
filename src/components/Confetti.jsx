import { useEffect, useRef } from 'react'

const COLORES = ['#C59B38', '#E6C878', '#F3DD9E', '#8A6A1E', '#FFF4D0']

export default function Confetti({ duracion = 5500 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const piezas = Array.from({ length: 130 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.8,
      r: 3 + Math.random() * 5,
      vx: -0.6 + Math.random() * 1.2,
      vy: 1.4 + Math.random() * 2.4,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
      color: COLORES[(Math.random() * COLORES.length) | 0],
      forma: Math.random() > 0.5 ? 'rect' : 'circ',
    }))

    const inicio = performance.now()
    const loop = (now) => {
      const t = now - inicio
      ctx.clearRect(0, 0, w, h)
      const fade = t > duracion - 1200 ? Math.max((duracion - t) / 1200, 0) : 1
      ctx.globalAlpha = fade
      piezas.forEach((p) => {
        p.x += p.vx + Math.sin((p.y + p.r) / 40) * 0.5
        p.y += p.vy
        p.rot += p.vr
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.forma === 'rect') ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
        else { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.6, 0, Math.PI * 2); ctx.fill() }
        ctx.restore()
      })
      if (t < duracion) raf = requestAnimationFrame(loop)
      else ctx.clearRect(0, 0, w, h)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [duracion])

  return <canvas ref={ref} className="pointer-events-none fixed inset-y-0 left-1/2 z-40 h-full w-full max-w-[480px] -translate-x-1/2" aria-hidden="true" />
}
