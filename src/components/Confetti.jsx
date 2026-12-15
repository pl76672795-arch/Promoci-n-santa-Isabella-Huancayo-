import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const ORO = ['#C59B38', '#E6C878', '#F3DD9E', '#8A6A1E', '#FFF4D0']
const FIESTA = [...ORO, ...ORO, '#8B1E3A', '#2F7A62', '#FFFFFF']
const azar = (a, b) => a + Math.random() * (b - a)

const Confetti = forwardRef(function Confetti(_, ref) {
  const canvasRef = useRef(null)
  const piezas = useRef([])
  const raf = useRef(0)
  const dims = useRef({ w: 0, h: 0 })
  const correr = useRef(() => {})

  useEffect(() => {
    const c = canvasRef.current
    const ctx = c.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      const w = c.offsetWidth, h = c.offsetHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dims.current = { w, h }
    }
    resize()
    window.addEventListener('resize', resize)

    const loop = () => {
      const { w, h } = dims.current
      ctx.clearRect(0, 0, w, h)
      const ps = piezas.current
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        p.vx *= 0.992
        p.vy = p.vy * 0.992 + p.g
        p.x += p.vx + Math.sin(p.fase) * p.vaiven
        p.y += p.vy
        p.rot += p.vr
        p.fase += 0.08
        p.flip += 0.18
        p.vida -= 1
        if (p.vida <= 0 || p.y > h + 24) { ps.splice(i, 1); continue }
        ctx.globalAlpha = Math.min(1, p.vida / 40)
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.scale(1, Math.cos(p.flip))
        ctx.fillStyle = p.color
        if (p.forma === 0) ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
        else if (p.forma === 1) { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.5, 0, Math.PI * 2); ctx.fill() }
        else ctx.fillRect(-p.r * 1.4, -1, p.r * 2.8, 2)
        ctx.restore()
      }
      ctx.globalAlpha = 1
      raf.current = ps.length ? requestAnimationFrame(loop) : 0
    }
    correr.current = () => { if (!raf.current) raf.current = requestAnimationFrame(loop) }

    return () => { cancelAnimationFrame(raf.current); raf.current = 0; window.removeEventListener('resize', resize) }
  }, [])

  const base = (o) => ({
    r: azar(3, 6.5), rot: azar(0, 6.28), vr: azar(-0.14, 0.14), flip: azar(0, 6.28),
    fase: azar(0, 6.28), forma: (Math.random() * 3) | 0, ...o,
  })

  useImperativeHandle(ref, () => ({
    lluvia() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const { w } = dims.current
      for (let i = 0; i < 150; i++) {
        piezas.current.push(base({
          x: azar(0, w), y: azar(-260, -10), vx: azar(-0.8, 0.8), vy: azar(1.2, 3.4),
          g: 0.025, vaiven: azar(0.2, 0.9), vida: 330, color: ORO[(Math.random() * ORO.length) | 0],
        }))
      }
      correr.current()
    },
    explosion(clientX, clientY, n = 110) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const r = canvasRef.current.getBoundingClientRect()
      const x = clientX - r.left, y = clientY - r.top
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + azar(-1, 1) * Math.PI * 0.62
        const v = azar(5, 15)
        piezas.current.push(base({
          x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, g: 0.22, vaiven: azar(0, 0.5),
          vida: azar(110, 190), color: FIESTA[(Math.random() * FIESTA.length) | 0],
        }))
      }
      correr.current()
    },
  }))

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-y-0 left-1/2 z-40 h-full w-full max-w-[480px] -translate-x-1/2" aria-hidden="true" />
})

export default Confetti
