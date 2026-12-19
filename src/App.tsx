import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Particles from './components/Particles'
import BackToTop from './components/BackToTop'
import NotFound from './components/NotFound'

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  const isNotFound = hash.startsWith('#/')

  return (
    <div className="relative min-h-screen">
      <Preloader />
      <CustomCursor />
      <Particles />

      {isNotFound ? (
        <NotFound />
      ) : (
        <>
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Services />
            <Contact />
          </main>
          <Footer />
        </>
      )}
      <BackToTop />
    </div>
  )
}
