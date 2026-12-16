<template>
  <div class="app-layout">
    <Header @menu-toggle="mobileMenuOpen = !mobileMenuOpen" />

    <Sidebar
        :mobile-open="mobileMenuOpen"
        @close="mobileMenuOpen = false"
    />

    <main class="main-content">
      <section id="about" class="portfolio-section">
        <About />
      </section>

      <section id="education" class="portfolio-section">
        <Education />
      </section>

      <section id="achievements" class="portfolio-section">
        <Achievements />
      </section>

      <section id="experience" class="portfolio-section">
        <Experience />
      </section>

      <section id="skills" class="portfolio-section">
        <Skills />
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

import About from './views/About.vue'
import Experience from './views/Experience.vue'
import Contact from './views/Contact.vue'
import Projects from './views/Projects.vue'
import Skills from "./views/Skills.vue";
import Education from './views/Education.vue'
import Achievements from "./views/Achievements.vue";

const mobileMenuOpen = ref(false)
</script>

<style scoped>
.main-content {
  min-height: 100vh;
  margin-left: var(--sidebar-width);
}

.portfolio-section {
  min-height: 100vh;
  scroll-margin-top: 1rem;
  padding: 3.5rem clamp(1.5rem, 4vw, 5rem);
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    padding-top: var(--header-height);
  }

  .portfolio-section {
    scroll-margin-top: var(--header-height);
    padding: 2.0rem clamp(1.5rem, 4vw, 5rem);
  }
}
</style>
