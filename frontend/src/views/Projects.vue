
<script setup>
import { ref, computed } from 'vue'

import GurtModal from '../components/projects/GurtModal.vue'
import BeatBuddyModal from '../components/projects/BeatBuddyModal.vue'
import RevMetrixModal from '../components/projects/RevMetrixModal.vue'
import DotNETBotNetModal from '../components/projects/DotNETBotNetModal.vue'
import PCOMMModal from '../components/projects/PCOMMModal.vue'

const selectedProject = ref(null)

const projects = [
  { name: 'Gurt - Programming Language', image: '/images/gurt.png', id: 'gurt' },
  { name: 'BeatBuddy - Music Bot', image: '/images/BB.png', id: 'beatbuddy' },
  { name: 'RevMetrix', image: '/images/rm.png', id: 'revmetrix' },
  { name: '.NETBotNet', image: '/images/dnbn.png', id: 'dotnetbotnet' },
  { name: 'YCP Personalized Commencement Ceremony', image: '/images/YCP.png', id: 'pcomm' }
]

const modalComponents = {
  gurt: GurtModal,
  beatbuddy: BeatBuddyModal,
  revmetrix: RevMetrixModal,
  dotnetbotnet: DotNETBotNetModal,
  pcomm: PCOMMModal
}

const activeModal = computed(() =>
    selectedProject.value
        ? modalComponents[selectedProject.value.id]
        : null
)

function openProject(project) {
  selectedProject.value = project
}
</script>

<template>
  <div class="projects-page">
    <div class="projects-grid">
      <button
          v-for="project in projects"
          :key="project.id"
          type="button"
          class="project-card"
          @click="openProject(project)"
      >
        <div class="project-image">
          <img :src="project.image" :alt="project.name">
        </div>

        <h3>{{ project.name }}</h3>
      </button>
    </div>

    <!-- Project Modal -->
    <component
        :is="activeModal"
        v-if="activeModal"
        @close="selectedProject = null"
    />
  </div>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.project-card {
  overflow: hidden;
  padding: 0;
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  text-align: left;
  cursor: pointer;
  transition: transform var(--transition-speed) ease,
  border-color var(--transition-speed) ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.project-image {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 220px;
  padding: 1.5rem;
  background: var(--bg-secondary);
}

.project-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.project-card h3 {
  margin: 0;
  padding: 1.25rem;
  font-size: 1.1rem;
}
</style>
