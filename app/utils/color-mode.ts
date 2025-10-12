import { COLOR_MODE_STORAGE_KEY, type ColorMode } from '~/constants/color-mode'

export const applyDocumentColorMode = (mode: ColorMode) => {
  if (!import.meta.client) {
    return
  }

  document.documentElement.classList.toggle('dark', mode === 'dark')
}

export const persistColorMode = (mode: ColorMode) => {
  if (!import.meta.client) {
    return
  }

  try {
    window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode)
  } catch (error) {
    console.warn('[color-mode] Failed to persist preference', error)
  }
}

export const readStoredColorMode = (): ColorMode | null => {
  if (!import.meta.client) {
    return null
  }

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

export const detectPreferredColorMode = (): ColorMode => {
  if (import.meta.client && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

export const toggleColorModeValue = (mode: ColorMode): ColorMode => (mode === 'dark' ? 'light' : 'dark')

export const synchronizeColorModeEffects = (mode: ColorMode) => {
  applyDocumentColorMode(mode)
  persistColorMode(mode)
}
