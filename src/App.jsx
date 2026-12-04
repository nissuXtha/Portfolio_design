import { useEffect } from 'react'
import Navigation from './components/Navigation.jsx'
import BottomDock from './components/BottomDock.jsx'
import Hero from './components/Hero.jsx'
import AboutPage from './components/About/AboutPage.jsx'
import ProjectsSection from './components/Projects/ProjectsSection.jsx'
import ContactSection from './components/Contact/ContactSection.jsx'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation.js'

export default function App() {
  useKeyboardNavigation()

  // reveal sections as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.section').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navigation />
      <BottomDock />
      <main>
        <Hero />
        <AboutPage />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  )
}
