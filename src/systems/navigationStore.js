import { useSyncExternalStore } from 'react'
import { NAV_ITEMS } from '../config/navigation.js'

/** Tiny external store: { selected, active }.
 *  selected = the keyboard destination cursor, active = the section on screen. */
const initialHash = typeof window === 'undefined' ? '' : window.location.hash.slice(1)
const initialSection = NAV_ITEMS.some(({ id }) => id === initialHash) ? initialHash : 'home'
let state = { selected: initialSection, active: initialSection }
const listeners = new Set()
const set = (patch) => {
  const next = { ...state, ...patch }
  if (next.selected === state.selected && next.active === state.active) return
  state = next
  listeners.forEach((l) => l())
}
const subscribe = (l) => (listeners.add(l), () => listeners.delete(l))

export const useNavigation = () => useSyncExternalStore(subscribe, () => state, () => state)
export const getNavigation = () => state

export const select = (id) => set({ selected: id })
/** Called by the scroll observer; the destination cursor remains independent. */
export const setActive = (id) => set({ active: id })

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Open the selected page or scroll to its section. */
export function openSelected() {
  const item = NAV_ITEMS.find(({ id }) => id === state.selected)
  if (item?.href) {
    window.location.assign(item.href)
    return
  }

  const el = document.getElementById(state.selected)
  if (!el) return
  el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${state.selected}`)
}
