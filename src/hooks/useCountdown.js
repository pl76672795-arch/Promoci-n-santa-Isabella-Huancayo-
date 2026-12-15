import { useEffect, useState } from 'react'

export default function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime()
  const calc = () => {
    const diff = Math.max(target - Date.now(), 0)
    return {
      done: diff === 0,
      dias: Math.floor(diff / 86400000),
      horas: Math.floor((diff / 3600000) % 24),
      minutos: Math.floor((diff / 60000) % 60),
      segundos: Math.floor((diff / 1000) % 60),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetISO])
  return t
}
