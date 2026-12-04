import Scene3D from './Scene3D.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* decorative layer (behind the canvas) */}
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__floor-shadow" aria-hidden="true" />

      {/* the three little "motion" dashes beside the head */}
      <svg className="hero__dashes" viewBox="0 0 40 60" aria-hidden="true">
        <g stroke="#ffe27a" strokeWidth="6" strokeLinecap="round">
          <line x1="8" y1="8" x2="26" y2="18" transform="rotate(-8 17 13)" />
          <line x1="4" y1="28" x2="20" y2="31" />
          <line x1="8" y1="48" x2="24" y2="42" />
        </g>
      </svg>

      <Scene3D />

      <div className="hero-intro-overlay responsive-shell">
        <span className="hero-eyebrow">NISHAN SHRESTHA · NISSU XTHA</span>
        <p className="hero-pitch">
          Creative developer building interactive web, 3D &amp; full-stack products.
        </p>
        <a href="#projects" className="hero-cta-btn">
          SEE MY WORK ↓
        </a>
      </div>

      <h1 className="sr-only">Nissu Xtha</h1>
    </section>
  )
}
