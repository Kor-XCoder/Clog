import { watch } from 'vue'
import { type ColorMode } from '~/constants/color-mode'
import {
  detectPreferredColorMode,
  readStoredColorMode,
  synchronizeColorModeEffects,
  toggleColorModeValue,
} from '~/utils/color-mode'

export default defineNuxtPlugin(() => {
  const colorMode = useState<ColorMode>('color-mode', () => 'light')

  if (!import.meta.client) {
    return {
      provide: {
        colorMode,
        toggleColorMode: () => {},
        setColorMode: (_mode: ColorMode) => {},
      },
    }
  }

  const initial = readStoredColorMode() ?? detectPreferredColorMode()
  colorMode.value = initial
  synchronizeColorModeEffects(initial)

  watch(
    colorMode,
    (mode) => {
      synchronizeColorModeEffects(mode)
    },
    { flush: 'post' }
  )

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const handleMediaChange = (event: MediaQueryListEvent) => {
    if (readStoredColorMode() === null) {
      colorMode.value = event.matches ? 'dark' : 'light'
    }
  }
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleMediaChange)
  } else {
    // @ts-expect-error addListener is deprecated but kept for compatibility
    mediaQuery.addListener(handleMediaChange)
  }

  const toggleColorMode = () => {
    colorMode.value = toggleColorModeValue(colorMode.value)
  }

  const setColorMode = (mode: ColorMode) => {
    colorMode.value = mode
  }

  return {
    provide: {
      colorMode,
      toggleColorMode,
      setColorMode,
    },
  }
})
