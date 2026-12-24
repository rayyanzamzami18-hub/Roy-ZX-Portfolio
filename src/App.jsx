
import { useCallback, useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certificate from './components/Certificate'
import Projects from './components/Projects'
import Contact from './components/Contact'
import TerminalIntro from './components/TerminalIntro'
import SmoothScroll from './components/SmoothScroll'

import './App.css'
import './styles/Sections.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)

  const finishIntro = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <SmoothScroll>
      <>
        {showIntro && <TerminalIntro onComplete={finishIntro} />}

        <div
          className={`portfolio-app ${
            showIntro ? 'intro-active' : 'intro-finished'
          }`}
        >
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Certificate />
            <Projects />
            <Contact />
          </main>
        </div>
      </>
    </SmoothScroll>
  )
}

export default App
