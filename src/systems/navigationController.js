import { subscribe } from './inputController.js'
import { NAV_ITEMS } from '../config/navigation.js'
import { getNavigation, openSelected, select } from './navigationStore.js'

const SECTION_IDS = NAV_ITEMS.filter(({ href }) => !href).map(({ id }) => id)

const moveSelection = (currentSelection, offset) => {
  const index = SECTION_IDS.indexOf(currentSelection)
  if (index < 0) return
  const nextIndex = Math.max(0, Math.min(SECTION_IDS.length - 1, index + offset))
  if (nextIndex !== index) select(SECTION_IDS[nextIndex])
}

/** Maps directional input to the destination cursor; Space activates it. */
export function initNavigationController(getCurrentSelection = () => getNavigation().selected) {
  return subscribe(({ action }) => {
    const navigation = getNavigation()
    if (navigation.active === 'about' && (action === 'W' || action === 'S')) return

    const selection = navigation.selected || getCurrentSelection() || navigation.active
    if (action === 'W' || action === 'A') {
      moveSelection(selection, -1)
    } else if (action === 'S' || action === 'D') {
      moveSelection(selection, 1)
    } else if (action === 'SPACE') {
      openSelected()
    }
  })
}
