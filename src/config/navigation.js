/**
 * Single source of truth for navigation.
 *  - NAV_ITEMS: every destination id matches a <section id="...">.
 *
 * W/A select the previous destination; S/D select the next.
 * Space activates the selected destination.
 */
export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
