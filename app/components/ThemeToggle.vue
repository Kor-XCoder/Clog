<template>
  <button
    @click="toggleTheme"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="theme-toggle"
    :class="{ dark: isDark }"
  >
    <i class="fa-solid" :class="isDark ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { toggleDarkMode, isDarkMode } from "../services/darkMode";

const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = toggleDarkMode();
};

onMounted(() => {
  // Initialize the component state based on current dark mode status
  isDark.value = isDarkMode();
});
</script>

<style scoped>
.theme-toggle {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: transparent;
  cursor: pointer;
  transition:all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-toggle:hover {
  background-color: rgba(0, 0, 0, 0.1);
  transform: scale(1.1);
  rotate: 360deg;
}

.theme-toggle.dark:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.theme-toggle i {
  font-size: 24px;
  color: #333;
  transition: color 0.3s ease;
}

.theme-toggle.dark i {
  color: #f0f0f0;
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
