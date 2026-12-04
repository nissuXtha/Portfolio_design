import { useEffect, useRef } from 'react'
import { attachPhysicalKeyboard } from '../systems/inputController.js'
import { initNavigationController } from '../systems/navigationController.js'
import { getNavigation, useNavigation } from '../systems/navigationStore.js'

export function useKeyboardNavigation() {
  const { active, selected } = useNavigation()
  const currentSection = useRef(selected || active)
  currentSection.current = selected || active

  useEffect(() => {
    const detachKeyboard = attachPhysicalKeyboard()
    const detachNavigation = initNavigationController(() => {
      const navigation = getNavigation()
      currentSection.current = navigation.selected || navigation.active
      return currentSection.current
    })
    return () => {
      detachKeyboard()
      detachNavigation()
    }
  }, [])
}
