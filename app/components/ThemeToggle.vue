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
import { computed, onBeforeUnmount, onMounted, type Ref } from 'vue'
import { type ColorMode } from '~/constants/color-mode'
import { synchronizeColorModeEffects, toggleColorModeValue } from '~/utils/color-mode'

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
  synchronizeColorModeEffects(mode)
})

let mutationObserver: MutationObserver | null = null

onMounted(() => {
  if (!import.meta.client) {
    return
  }

  const syncFromDocument = () => {
    const documentIsDark = document.documentElement.classList.contains('dark')
    const stateIsDark = colorMode.value === 'dark'

    if (documentIsDark !== stateIsDark) {
      setColorMode(documentIsDark ? 'dark' : 'light')
    }
  }

  syncFromDocument()

  mutationObserver = new MutationObserver(syncFromDocument)
  mutationObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})

onBeforeUnmount(() => {
  mutationObserver?.disconnect()
})

const toggleTheme = () => {
  if (typeof nuxtApp.$toggleColorMode === 'function') {
    nuxtApp.$toggleColorMode()
  } else {
    setColorMode(toggleColorModeValue(colorMode.value))
  }
}
</script>

<style scoped>
.theme-toggle {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.15);
  background-color: rgba(255, 255, 255, 0.7);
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

.theme-toggle.dark {
  background-color: rgba(30, 41, 59, 0.4);
  border-color: rgba(148, 163, 184, 0.4);
}

.theme-toggle i {
  font-size: 24px;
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
