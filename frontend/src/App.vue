<template>
  <div class="app-layout">
    <Header @menu-toggle="mobileMenuOpen = !mobileMenuOpen" />

    <Sidebar
        :mobile-open="mobileMenuOpen"
        @close="mobileMenuOpen = false"
    />

    <main class="main-content">
      <section id="home" class="portfolio-section">
        <Home />
      </section>

      <section id="about" class="portfolio-section">
        <About />
      </section>

      <section id="experience" class="portfolio-section">
        <Experience />
      </section>

      <section id="projects" class="portfolio-section">
        <Projects />
      </section>

      <section id="contact" class="portfolio-section">
        <Contact />
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import Header from './components/layout/Header.vue'
import Sidebar from './components/layout/Sidebar.vue'

import Home from './views/Home.vue'
import About from './views/About.vue'
import Experience from './views/Experience.vue'
import Contact from './views/Contact.vue'
import Projects from './views/Projects.vue'

const mobileMenuOpen = ref(false)
</script>

<style scoped>
.main-content {
  min-height: 100vh;
  margin-left: var(--sidebar-width);
}

.portfolio-section {
  min-height: 100vh;
  scroll-margin-top: var(--header-height);
  padding: 3rem 4rem;
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    padding-top: var(--header-height);
  }

  .portfolio-section {
    padding: 2rem 1.25rem;
  }
}
</style>
