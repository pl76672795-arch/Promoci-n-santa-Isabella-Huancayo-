import { useState } from 'react'
import { CANCION } from './data/config'
import useAudio from './hooks/useAudio'
import EnvelopeGate from './components/EnvelopeGate'
import Confetti from './components/Confetti'
import Hero from './components/Hero'
import QuickAccess from './components/QuickAccess'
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
import ScrollProgress from './components/ScrollProgress'
import { ListoContext } from './components/Reveal'

export default function App() {
  const audio = useAudio(CANCION.src)
  const [abierta, setAbierta] = useState(false)

  return (
    <ListoContext.Provider value={abierta}>
    <div className="shell">
      <main>
        <Hero />
        <QuickAccess />
        <MusicPlayer audio={audio} />
        <Countdown />
        <Equipo />
        <Ubicacion />
        <Programa />
        <Galeria />
        <Integrantes />
        <Rsvp />
      </main>
      <Footer />

      {abierta && <FloatingMusic playing={audio.playing} onToggle={audio.toggle} />}
      {abierta && <Confetti />}
      {abierta && <ScrollProgress />}
      <EnvelopeGate onOpen={audio.play} onDone={() => setAbierta(true)} />
    </div>
    </ListoContext.Provider>
  )
}
