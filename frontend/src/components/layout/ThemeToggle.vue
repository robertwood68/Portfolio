<template>
  <button
    class="theme-toggle"
    type="button"
    @click="toggleTheme"
    :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'}`"
  >
    <i :class="theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars'" />
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const theme = ref('dark')

// apply theme to the document
const applyTheme = (value) => {
  document.documentElement.setAttribute('data-bs-theme', value)
  localStorage.setItem('portfolio-theme', value)
}

// toggle between light and dark
const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  applyTheme(theme.value)
}

// load saved theme preference
onMounted(() => {
  const savedTheme = localStorage.getItem('portfolio-theme')

  theme.value = savedTheme || 'dark'
  applyTheme(theme.value)
})
</script>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--border-color);
  border-radius: 50%;
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-size: 1.1rem;
  cursor: pointer;
  transition:
      background-color var(--transition-speed) ease,
      color var(--transition-speed) ease,
      border-color var(--transition-speed) ease;
}

.theme-toggle:hover {
  background-color: var(--bg-secondary);
  color: var(--accent);
}

.theme-toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
</style>