import { useState } from 'react'
import './projects.css'

const PROJECTS = [
  {
    id: 'gunaso',
    code: '# 01',
    title: 'GUNASO',
    category: 'CIVIC TECH',
    tagline: 'A clearer way to organize community feedback.',
    description:
      'Structured civic feedback and issue-routing platform designed to organize community reports cleanly.',
    tags: ['CIVIC TECH', 'COMMUNITY', 'ISSUE ROUTING'],
    src: '/images/projects/Gemini_Generated_Image_w99hhcw99hhcw99h.jpeg',
    alt: 'Gunaso civic feedback platform',
  },
  {
    id: 'bookverse',
    code: '# 02',
    title: 'BOOKVERSE',
    category: 'READING & DISCOVERY',
    tagline: 'A connected space for books, discovery, and notes.',
    description:
      'Interconnected reading space and book discovery flow built for clean visual browsing and notes.',
    tags: ['BOOKS', 'DISCOVERY', 'READING'],
    src: '/images/projects/772cfba6-1635-4d3e-a695-0d287c5136de.webp',
    alt: 'Bookverse reading platform',
  },
  {
    id: 'promptgram',
    code: '# 03',
    title: 'PROMPTGRAM',
    category: 'AI WORKFLOWS',
    tagline: 'Reusable prompt blocks, organized into clear workflows.',
    description:
      'Modular prompt blocks and execution pipelines crafted for repeatable AI workflows.',
    tags: ['PROMPT DESIGN', 'AI WORKFLOWS', 'CREATION'],
    src: '/images/projects/Promptgram_ Explore, Create, Inspire.png',
    alt: 'Promptgram AI workflow builder',
  },
  {
    id: 'notesup',
    code: '# 04',
    title: 'NotesUp',
    category: 'CODE & FLOWS',
    tagline: 'A focused workspace for notes, tasks, and ideas.',
    description:
      'Practical developer tools, algorithmic utilities, and clean systems built from scratch.',
    tags: ['NOTES', 'PRODUCTIVITY', 'WORKSPACE'],
    src: '/images/projects/NotesUp Neon Workspace-1.png',
    alt: 'NotesUp notes and task workspace',
  },
]

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = PROJECTS[activeIndex]

  return (
    <section id="projects" className="section proj-frame-section">
      <div className="proj-stage-wrap responsive-shell">
        <div className="proj-dark-frame">
          <span className="proj-accent-tl" aria-hidden="true" />

          <div className="proj-showcase">
            <div className="proj-skiper-strip" role="tablist" aria-label="Projects">
              {PROJECTS.map((item, idx) => {
                const isExpanded = activeIndex === idx
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isExpanded}
                    aria-label={`${item.title}, ${item.code}`}
                    className={`proj-skiper-card${isExpanded ? ' is-expanded' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="proj-skiper-img"
                      loading="lazy"
                      draggable={false}
                    />
                    <span className="proj-skiper-label">
                      {isExpanded ? item.category : `PROJECT ${item.code}`}
                    </span>
                    {isExpanded && (
                      <span className="proj-skiper-code">{item.code}</span>
                    )}
                  </button>
                )
              })}
            </div>

            <aside className="proj-details" aria-live="polite">
              <p className="proj-eyebrow">FEATURED PROJECT</p>
              <h2 className="proj-title">{current.title}</h2>
              <p className="proj-tagline">{current.tagline}</p>

              <ul className="proj-tags" aria-label="Project highlights">
                {current.tags.map((tag) => (
                  <li key={tag} className="proj-tag">{tag}</li>
                ))}
              </ul>

              <div className="proj-actions">
                <button
                  type="button"
                  className="proj-action proj-action-primary"
                  disabled
                  aria-label="Live demo link not available yet"
                >
                  LIVE DEMO <span aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  className="proj-action"
                  disabled
                  aria-label="GitHub repository link not available yet"
                >
                  GITHUB <span aria-hidden="true">↗</span>
                </button>
              </div>
            </aside>
          </div>

          <p key={`desc-${current.id}`} className="proj-desc-sweep">
            {current.description}
          </p>
        </div>
      </div>
    </section>
  )
}
