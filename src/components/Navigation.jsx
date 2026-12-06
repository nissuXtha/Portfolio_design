import { useEffect } from 'react'
import { NAV_ITEMS } from '../config/navigation.js'
import { useNavigation, select, setActive, openSelected } from '../systems/navigationStore.js'

export default function Navigation() {
  const { active: activeSection, selected } = useNavigation()

  // the section on screen becomes the active item
  useEffect(() => {
    const els = NAV_ITEMS
      .filter((item) => !item.href)
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        setActive(e.target.id)
        select(e.target.id)
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav desktop-top-nav" data-section={activeSection}>
      <a
        className="nav__monogram nav__item"
        href="#home"
        aria-label="Nissu Xtha home"
        onClick={(e) => { e.preventDefault(); select('home'); openSelected() }}
      >
        <svg viewBox="0 0 30 24" aria-hidden="true">
          <path d="M3 21V3l9 14V3M18 3l9 18M27 3l-9 18" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      <nav className="nav__center" aria-label="Primary">
        {NAV_ITEMS.map((l) => (
          <a
            key={l.id}
            href={l.href || `#${l.id}`}
            className={`nav__item nav__link${activeSection === l.id ? ' is-active' : ''}${selected === l.id ? ' is-selected' : ''}`}
            aria-current={activeSection === l.id ? 'page' : undefined}
            onClick={l.href ? undefined : (e) => { e.preventDefault(); select(l.id); openSelected() }}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a
        className="nav__item nav-resume"
        href="/Resume/NishanShresthaResume.pdf"
        download
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download resume"
      >
        Resume
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 3v10m0 0 4-4m-4 4-4-4M4 16h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </header>
  )
}
