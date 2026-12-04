import React from 'react'

const STAGGER = 0.035

export function TextRoll({ children, center = true, className = '' }) {
  const chars = children.split('')

  return (
    <span className={`text-roll ${className}`}>
      <span className="text-roll-layer" aria-hidden="true">
        {chars.map((char, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (chars.length - 1) / 2)
            : STAGGER * i
          return (
            <span
              key={i}
              className="text-roll-char"
              style={{ '--delay': `${delay}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          )
        })}
      </span>

      <span className="text-roll-layer text-roll-clone" aria-hidden="true">
        {chars.map((char, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (chars.length - 1) / 2)
            : STAGGER * i
          return (
            <span
              key={i}
              className="text-roll-char"
              style={{ '--delay': `${delay}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          )
        })}
      </span>
    </span>
  )
}