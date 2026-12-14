
<script setup>
import Sidebar from './components/layout/Sidebar.vue'
import Home from './views/Home.vue'
import About from './views/About.vue'
import Experience from './views/Experience.vue'
import Contact from './views/Contact.vue'
import Projects from './views/Projects.vue'
</script>

<template>
  <div class="app-layout">
    <Sidebar />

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

<style scoped>
.portfolio-section {
  min-height: 100vh;
  scroll-margin-top: 2rem;
  padding: 3rem 4rem;
}

@media (max-width: 768px) {
  .portfolio-section {
    padding: 2rem 1.25rem;
  }
}
</style>
