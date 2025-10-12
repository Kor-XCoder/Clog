import { watch } from 'vue'
import { COLOR_MODE_STORAGE_KEY, type ColorMode } from '~/constants/color-mode'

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

  const applyColorMode = (mode: ColorMode) => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }

  const readStoredMode = (): ColorMode | null => {
    try {
      const stored = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY)
      if (stored === 'dark' || stored === 'light') {
        return stored
      }
    } catch (error) {
      console.warn('[color-mode] Failed to read stored preference', error)
    }
    return null
  }

  const detectPreferredMode = (): ColorMode => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  }

  const initial = readStoredMode() ?? detectPreferredMode()
  colorMode.value = initial
  applyColorMode(initial)

  watch(
    colorMode,
    (mode) => {
      applyColorMode(mode)
      try {
        window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode)
      } catch (error) {
        console.warn('[color-mode] Failed to persist preference', error)
      }
    },
    { flush: 'post' }
  )

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const handleMediaChange = (event: MediaQueryListEvent) => {
    if (readStoredMode() === null) {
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
    colorMode.value = colorMode.value === 'dark' ? 'light' : 'dark'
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
