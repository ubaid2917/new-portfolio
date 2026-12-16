/*
  App
  Puts the page together, top to bottom. Each section lives in its own file
  under components/sections, and all text comes from data/content.js.
*/
import { useCallback, useState } from 'react'
import Cursor from './components/effects/Cursor.jsx'
import Preloader from './components/effects/Preloader.jsx'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Experience from './components/sections/Experience.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import Websites from './components/sections/Websites.jsx'
import useSmoothScroll from './hooks/useSmoothScroll.js'

export default function App() {
  const [ready, setReady] = useState(false)
  const handleLoaded = useCallback(() => setReady(true), [])
  useSmoothScroll()

  return (
    <>
      <Preloader onDone={handleLoaded} />
      <Cursor />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Websites />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
