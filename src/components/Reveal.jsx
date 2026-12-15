import { createContext, useContext, useEffect, useRef, useState } from 'react'

// true cuando el sobre ya se abrió: las entradas esperan a ese momento.
export const ListoContext = createContext(false)

export default function Reveal({ as: Tag = 'div', variante = 'subir', retraso = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const listo = useContext(ListoContext)
  const [visto, setVisto] = useState(false)

  useEffect(() => {
    if (!listo || visto) return
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setVisto(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect() } },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [listo, visto])

  return (
    <Tag ref={ref} style={{ transitionDelay: `${retraso}ms` }} className={`rv rv-${variante} ${visto ? 'rv-on' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
