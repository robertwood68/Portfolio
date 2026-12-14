<template>
  <header class="app-header">
    <!-- mobile menu button -->

    <!-- current page title -->
<!--    pageTitles[route.path] || 'Portfolio'-->
    DIS DA HEADA
    <!-- header actions -->
    <div class="header-actions">
      <ThemeToggle />
    </div>
  </header>
</template>

<script setup>
import { useRoute } from 'vue-router'
import ThemeToggle from "./ThemeToggle.vue"

const route = useRoute();

// map route paths to readable page titles
const pageTitles = {
  '/': 'Home',
  '/about': 'About',
  '/contact': 'Contact',
  '/experience': 'Experience'
}
</script>