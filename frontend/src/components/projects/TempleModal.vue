
<script setup>
import ProjectModal from './ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Cookbook & Workout Tracker"
      logo="/images/temple.png"
      logo-link="https://github.com/robertwood68/roommate-recipes"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About the Project</h2>

      <p>
        <!-- Add the project description here. -->
      </p>
    </section>

    <section class="project-section">
      <h2>Technologies</h2>

      <p>
        Kotlin, Vue.js, and Docker.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>

      <p>
        <a href="https://temple.bobgurt.net" target="_blank" rel="noopener noreferrer">
          Visit the Application
        </a>
      </p>

      <p>
        <a href="https://github.com/robertwood68/roommate-recipes" target="_blank" rel="noopener noreferrer">
          GitHub Repository
        </a>
      </p>
    </section>
  </ProjectModal>
</template>
