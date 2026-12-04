import { useEffect, useRef } from 'react'

/**
 * Tracks the pointer and exposes NORMALISED coordinates in a ref (-1..1).
 * Using a ref (not state) means pointer moves never trigger React re-renders.
 *   x: -1 = left edge,  +1 = right edge
 *   y: -1 = top edge,   +1 = bottom edge
 */
export default function useMouseTarget(onMove) {
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1
      onMove?.()
    }
    const handleLeave = () => {
      target.current.x = 0
      target.current.y = 0
      onMove?.()
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    window.addEventListener('blur', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
      window.removeEventListener('blur', handleLeave)
    }
  }, [onMove])

  return target
}
