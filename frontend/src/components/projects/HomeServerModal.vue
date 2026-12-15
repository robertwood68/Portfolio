
<script setup>
import ProjectModal from './ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Personal Home Server"
      logo="/images/server.png"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About the Project</h2>

      <p>
        <!-- Add your project description here. -->
      </p>
    </section>

    <section class="project-section">
      <h2>Technologies</h2>

      <p>
        <!-- Add technologies here. -->
      </p>
    </section>
  </ProjectModal>
</template>
