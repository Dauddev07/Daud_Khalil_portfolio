import { useEffect } from 'react'
import { Preloader, Grain, Cursor, Nav } from './components/Chrome'
import { Hero, Marquee } from './components/Hero'
import { About, Experience, Skills } from './components/Sections'
import { Work } from './components/Work'
import { Contact } from './components/Contact'
import { initAnimations } from './animations'

export default function App() {
  useEffect(() => initAnimations(), [])

  return (
    <>
      <Preloader />
      <Grain />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
