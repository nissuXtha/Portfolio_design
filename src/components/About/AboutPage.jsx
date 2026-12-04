import { useEffect, useState } from 'react'
import { TextRoll } from './TextRoll.jsx'
import { subscribe } from '../../systems/inputController.js'
import { getNavigation } from '../../systems/navigationStore.js'
import './about.css'

const ROLES = [
  {
    id: 'identity',
    name: 'NISHAN SHRESTHA',
    tagline: 'BSc CSIT Undergrad • Creative Developer • Builder',
    bio: 'CSIT student at Tribhuvan University in Nepal, building interactive web, 3D, security, and visual design projects.',
    tags: ['Nepal', 'BSc CSIT', 'Creative Tech', 'Full-Stack'],
  },
  {
    id: 'developer',
    name: 'DEVELOPER',
    tagline: 'Systems, Web Interfaces & Algorithmic Logic',
    bio: 'I create responsive React and Three.js interfaces, alongside modular backend and CLI tools in C, C++, Python, JavaScript, and SQL.',
    tags: ['React', 'Three.js', 'Python', 'C / C++', 'SQL'],
  },
  {
    id: 'designer',
    name: 'DESIGNER',
    tagline: 'Brand Identities, UI Systems & Apparel',
    bio: 'I craft visual identities, polished UI systems, sports kits, and expressive typography with Figma and After Effects.',
    tags: ['Figma', 'UI/UX', 'Brand Identity', 'Motion'],
  },
  {
    id: 'builder',
    name: 'BUILDER',
    tagline: 'Shipping Practical Products from Scratch',
    bio: 'I turn ideas into usable tools, from book discovery and ecommerce experiences to small automation projects.',
    tags: ['Product', 'Prototyping', 'Vite', 'Automation'],
  },
  {
    id: 'social-media-handler',
    name: 'SOCIAL MEDIA HANDLER',
    tagline: 'Content Strategy, Reels & Visual Storytelling',
    bio: 'I plan content, edit short-form videos, and shape launch campaigns that keep brands visually consistent.',
    tags: ['Content', 'After Effects', 'Campaigns', 'Growth'],
  },
  {
    id: 'artist',
    name: 'ARTIST',
    tagline: 'Illustration, Graffiti Lettering & Murals',
    bio: 'I combine illustration, graffiti lettering, and Nepali motifs in murals and digital artwork.',
    tags: ['Illustration', 'Typography', 'Murals', 'Digital Art'],
  },
  {
    id: 'photographer',
    name: 'LEARNING PHOTOGRAPHER',
    tagline: 'Framing, Lighting & Visual Composition',
    bio: 'I am developing my photography through street scenes, natural light, and minimal visual composition.',
    tags: ['Composition', 'Lighting', 'Color Grading'],
  },
  {
    id: 'cybersec',
    name: 'CYBERSECURITY ENTHUSIAST',
    tagline: 'Applied Cryptography, Linux & Defensive Tooling',
    bio: 'I explore defensive security, cryptography, and Linux while building Python tools for safer workflows.',
    tags: ['Python', 'Linux', 'Entropy', 'AppSec'],
  },
]

export default function AboutPage() {
  const [activeIndex, setActiveIndex] = useState(0)

  const activeRole = ROLES[activeIndex]

  useEffect(() => subscribe(({ action }) => {
    if (getNavigation().active !== 'about') return
    if (action === 'W') {
      setActiveIndex((index) => Math.max(0, index - 1))
    } else if (action === 'S') {
      setActiveIndex((index) => Math.min(ROLES.length - 1, index + 1))
    }
  }), [])

  return (
    <>
      <section id="about" className="section about-shell">
        <div className="about-split responsive-shell">
          {/* Centered Kinetic Role List */}
          <div className="about-left" aria-label="Roles and Disciplines">
            <ul className="role-list">
              {ROLES.map((item, idx) => {
                const isActive = activeIndex === idx
                return (
                  <li
                    key={item.id}
                    className={`role-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <button type="button" className="role-btn">
                      <TextRoll className="role-title">
                        {item.name}
                      </TextRoll>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right Column — Compact Dossier Card */}
          <aside className="about-right" aria-live="polite">
            <div className="about-card">
              <h2 className="about-card-heading">{activeRole.name}</h2>
              <p className="about-card-tagline">{activeRole.tagline}</p>

              <hr className="about-divider" />

              <p className="about-card-bio">{activeRole.bio}</p>

              <div className="about-tags">
                {activeRole.tags.map((tag) => (
                  <span key={tag} className="about-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

    </>
  )
}
