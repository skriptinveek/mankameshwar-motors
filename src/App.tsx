import { MotionConfig } from 'motion/react'
import { Feed } from './components/Feed'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Process } from './components/Process'
import { Visit } from './components/Visit'
import { Why } from './components/Why'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <Hero />
          <Marquee />
          <Why />
          <Feed />
          <Process />
          <Visit />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
