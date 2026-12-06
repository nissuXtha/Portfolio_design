import React, { useState } from 'react'
import './contact.css'

const EMAIL_ADDRESS = 'reachnishanshrestha@gmail.com'

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    handle: '@nissu_xtha99',
    href: 'https://www.instagram.com/nissu_xtha99/',
    logoSrc: '/logos/removed_bg_instagram.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    handle: 'Nishan Shrestha',
    href: 'https://www.linkedin.com/in/nishan-shrestha-40ab4b386/',
    logoSrc: '/logos/removed_bg_linkedin.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="2" y="9" width="4" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="4" cy="4" r="2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WHATSAPP',
    handle: 'Chat on WhatsApp',
    href: 'https://wa.me/9779745665902',
    logoSrc: '/logos/removed_bg_whatsapp.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'EMAIL',
    handle: 'Copy email',
    href: `mailto:${EMAIL_ADDRESS}`,
    logoSrc: '/logos/removed_bg_gmail.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <rect x="2" y="4" width="20" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GITHUB',
    handle: '@nissuXtha',
    href: 'https://github.com/nissuXtha',
    logoSrc: '/logos/removed_bg_github.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 18c-4.51 2-5-2-7-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'FACEBOOK',
    handle: 'Nishan Shrestha',
    href: 'https://www.facebook.com/nishan.shrestha.65822/',
    logoSrc: '/logos/removed_bg_facebook.png',
    defaultIcon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-icon">
        <path d="M14 8h3V4h-3c-3.31 0-6 2.69-6 6v2H5v4h3v6h4v-6h3l1-4h-4v-2c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (e) => {
    e?.preventDefault()
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`
    }
  }

  return (
    <section id="contact" className="section ct-shell">
      <div className="ct-container responsive-shell">
        <div className="ct-hero-block">
          <span className="ct-kicker">GET IN TOUCH</span>
          <h2 className="ct-heading">
            WANNA WORK TOGETHER?
            <span className="ct-heading-sub">CONTACT ME.</span>
          </h2>
          <p className="ct-lead">
            Open for freelance builds, creative web &amp; 3D collaborations, or tech
            projects. Pick a channel below or copy my email directly.
          </p>

          <div className="ct-cta-row">
            <a
              href="/Resume/NishanShresthaResume.pdf"
              className="ct-primary-btn"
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
            <button type="button" className="ct-copy-btn" onClick={handleCopyEmail}>
              {copied ? 'COPIED TO CLIPBOARD ✓' : EMAIL_ADDRESS.toUpperCase()}
            </button>
          </div>
        </div>

        <div className="ct-links-grid" role="list" aria-label="Social and contact channels">
          {SOCIAL_LINKS.map((item) => {
            const isEmail = item.id === 'email'
            return (
              <a
                key={item.id}
                href={item.href}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                onClick={isEmail ? handleCopyEmail : undefined}
                className="ct-card"
                role="listitem"
              >
                <div className="ct-card-top">
                  <span className={`ct-icon-wrap${item.logoSrc ? ' has-color-logo' : ''}`} aria-hidden="true">
                    <span className="ct-icon-default">{item.defaultIcon}</span>
                    {item.logoSrc && (
                      <img
                        src={item.logoSrc}
                        alt=""
                        className="ct-icon-color-logo"
                        loading="eager"
                        decoding="async"
                      />
                    )}
                  </span>
                  <span className="ct-arrow">↗</span>
                </div>
                <div className="ct-card-bottom">
                  <span className="ct-card-label">{item.label}</span>
                  <span className={`ct-card-handle${isEmail ? ' ct-card-handle--email' : ''}`}>
                    {isEmail && copied ? 'Copied!' : item.handle}
                  </span>
                </div>
              </a>
            )
          })}
        </div>

        <footer className="ct-footer">
          <span>© 2026 NISHAN SHRESTHA (NISSU XTHA)</span>
          <span>LALITPUR, NEPAL</span>
        </footer>
      </div>
    </section>
  )
}
