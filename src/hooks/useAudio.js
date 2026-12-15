import { useCallback, useEffect, useRef, useState } from 'react'

export default function useAudio(src) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const a = new Audio(src)
    a.loop = true
    a.preload = 'auto'
    ref.current = a
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onTime = () => setTime(a.currentTime)
    const onMeta = () => setDuration(a.duration || 0)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('durationchange', onMeta)
    return () => {
      a.pause()
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('durationchange', onMeta)
      ref.current = null
    }
  }, [src])

  const play = useCallback(() => ref.current?.play().catch(() => {}), [])
  const pause = useCallback(() => ref.current?.pause(), [])
  const toggle = useCallback(() => {
    const a = ref.current
    if (!a) return
    a.paused ? a.play().catch(() => {}) : a.pause()
  }, [])
  const restart = useCallback(() => {
    const a = ref.current
    if (!a) return
    a.currentTime = 0
    a.play().catch(() => {})
  }, [])
  const seek = useCallback((ratio) => {
    const a = ref.current
    if (!a || !a.duration) return
    a.currentTime = Math.min(Math.max(ratio, 0), 1) * a.duration
  }, [])
  const skip = useCallback((seg) => {
    const a = ref.current
    if (!a || !a.duration) return
    a.currentTime = Math.min(Math.max(a.currentTime + seg, 0), a.duration - 0.1)
  }, [])

  return { playing, time, duration, play, pause, toggle, restart, seek, skip }
}
