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