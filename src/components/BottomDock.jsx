import { NAV_ITEMS } from '../config/navigation.js'
import { useNavigation, select, openSelected } from '../systems/navigationStore.js'

export default function BottomDock() {
  const { active: activeSection } = useNavigation()

  return (
    <nav className="mobile-bottom-dock" aria-label="Primary mobile navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={isActive ? 'is-active' : undefined}
            aria-current={isActive ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              select(item.id)
              openSelected()
            }}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
