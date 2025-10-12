<template>
  <button
    type="button"
    @click="toggleTheme"
    :title="toggleLabel"
    :aria-label="toggleLabel"
    :aria-pressed="isDark ? 'true' : 'false'"
    class="theme-toggle"
    :class="{ dark: isDark }"
  >
    <i class="fa-solid" :class="isDark ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>

<script setup lang="ts">
import { computed, onMounted, type Ref } from 'vue'
import { COLOR_MODE_STORAGE_KEY, type ColorMode } from '~/constants/color-mode'

const props = defineProps({
  lightLabel: {
    type: String,
    default: 'Switch to light mode',
  },
  darkLabel: {
    type: String,
    default: 'Switch to dark mode',
  },
})

const nuxtApp = useNuxtApp()

const providedColorMode = (nuxtApp as { $colorMode?: Ref<ColorMode> }).$colorMode
const colorMode = providedColorMode ?? useState<ColorMode>('color-mode', () => 'light')
const isDark = computed(() => colorMode.value === 'dark')
const toggleLabel = computed(() => (isDark.value ? props.lightLabel : props.darkLabel))

const providedSetColorMode = (nuxtApp as { $setColorMode?: (mode: ColorMode) => void }).$setColorMode
const setColorMode = providedSetColorMode ?? ((mode: ColorMode) => {
  colorMode.value = mode
})

onMounted(() => {
  if (!import.meta.client) {
    return
  }

  try {
    const storedMode = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY)
    if (storedMode === 'dark' || storedMode === 'light') {
      setColorMode(storedMode)
      return
    }
  } catch (error) {
    console.warn('[ThemeToggle] Failed to read stored color mode', error)
  }

  const isDocumentDark = document.documentElement.classList.contains('dark')
  setColorMode(isDocumentDark ? 'dark' : 'light')
})

onMounted(() => {
  if (import.meta.client) {
    const isDocumentDark = document.documentElement.classList.contains('dark')
    colorMode.value = isDocumentDark ? 'dark' : 'light'
  }
})

const toggleTheme = () => {
  if (typeof nuxtApp.$toggleColorMode === 'function') {
    nuxtApp.$toggleColorMode()
  } else {
    setColorMode(isDark.value ? 'light' : 'dark')
  }
}
</script>

<style scoped>
.theme-toggle {
  position: relative;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: transparent !important;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-toggle:hover {
  background-color: rgba(255, 255, 255, 0.95);
  transform: scale(1.1);
  rotate: 360deg;
}

.theme-toggle.dark:hover {
  background-color: rgba(30, 41, 59, 0.6);
}

.theme-toggle i {
  font-size: 20px;
  color: #333;
  transition: color 0.3s ease;
}

.theme-toggle.dark i {
  color: #f0f0f0;
}

.theme-toggle:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Dark mode animation */
.theme-toggle i {
  transition:
    transform 0.3s ease,
    opacity 0.2s ease;
}

.theme-toggle:active i {
  transform: scale(0.8);
  opacity: 0.7;
}
</style>
