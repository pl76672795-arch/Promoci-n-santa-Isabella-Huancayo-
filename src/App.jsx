import { useRef, useState } from 'react'
import { CANCION } from './data/config'
import useAudio from './hooks/useAudio'
import EnvelopeGate from './components/EnvelopeGate'
import Confetti from './components/Confetti'
import Hero from './components/Hero'
import Historia from './components/Historia'
import MusicPlayer from './components/MusicPlayer'
import FloatingMusic from './components/FloatingMusic'
import Countdown from './components/Countdown'
import Equipo from './components/Equipo'
import Ubicacion from './components/Ubicacion'
import Programa from './components/Programa'
import Galeria from './components/Galeria'
import Integrantes from './components/Integrantes'
import Rsvp from './components/Rsvp'
import Footer from './components/Footer'
import Cierre from './components/Cierre'
import ScrollProgress from './components/ScrollProgress'
import { ListoContext } from './components/Reveal'

export default function App() {
  const audio = useAudio(CANCION.src)
  const [abierta, setAbierta] = useState(false)
  const confeti = useRef(null)

  const alAbrir = () => {
    setAbierta(true)
    setTimeout(() => confeti.current?.lluvia(), 200)
  }
  const celebrar = (el) => {
    const r = el.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    confeti.current?.explosion(x, y, 120)
    setTimeout(() => confeti.current?.explosion(x - 70, y + 10, 70), 160)
    setTimeout(() => confeti.current?.explosion(x + 70, y + 10, 70), 300)
    navigator.vibrate?.(30)
  }

  return (
    <ListoContext.Provider value={abierta}>
      <div className="shell">
        <main>
          <Hero audio={audio} />
          <Historia />
          <Countdown />
          <MusicPlayer audio={audio} />
          <Equipo />
          <Ubicacion />
          <Programa />
          <Galeria />
          <Integrantes />
          <Rsvp />
          <Cierre onCelebrar={celebrar} />
        </main>
        <Footer />

        {abierta && <FloatingMusic playing={audio.playing} onToggle={audio.toggle} />}
        <Confetti ref={confeti} />
        {abierta && <ScrollProgress />}
        <EnvelopeGate onOpen={audio.play} onDone={alAbrir} />
      </div>
    </ListoContext.Provider>
  )
}
