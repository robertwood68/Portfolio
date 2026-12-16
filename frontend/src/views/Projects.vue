<template>
  <div class="projects-page">
    <div class="section-heading">
      <h2>Project Portfolio</h2>
      <div class="heading-accent"></div>
      <div class="section-intro">
        <h4>Below you'll find any of the solo or group projects that I have worked on since I began programming in 2020:</h4>
      </div>
    </div>

    <!-- Project Filters -->
    <div class="project-filters">
      <button
          type="button"
          :class="{ active: activeFilter === 'all' }"
          @click="activeFilter = 'all'"
      >
        All
      </button>

      <button
          type="button"
          :class="{ active: activeFilter === 'group' }"
          @click="activeFilter = 'group'"
      >
        Team Projects
      </button>

      <button
          type="button"
          :class="{ active: activeFilter === 'solo' }"
          @click="activeFilter = 'solo'"
      >
        Solo Projects
      </button>
    </div>

    <!-- Projects Grid -->
    <div class="projects-grid">
      <button
          v-for="project in filteredProjects"
          :key="project.id"
          type="button"
          class="project-card"
          @click="openProject(project)"
      >
        <div
            class="project-image"
            :class="{ 'light-bg-project-image': project.id === 'gurt' || project.id === 'temple' || project.id === 'pacman'},
            { '.net-bg-project-image': project.id === 'dotnetbotnet'},
            { 'darker-bg-project-image': project.id === 'jimmy' || project.id === 'pcomm' || project.id === 'beatbuddy' || project.id === 'revmetrix' || project.id === 'homeserver'}"
        >
          <img
              v-if="project.image"
              :src="project.image"
              :alt="project.name"
          >

          <i
              v-else
              :class="['project-placeholder-icon', project.icon]"
          ></i>
        </div>

        <h3>{{ project.name }}</h3>
        <span>{{ project.type === 'group' ? 'Team Project' : 'Solo Project' }}</span>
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

<script setup>
import { ref, computed } from 'vue'

import GurtModal from '../components/modal/projects/GurtModal.vue'
import BeatBuddyModal from '../components/modal/projects/BeatBuddyModal.vue'
import RevMetrixModal from '../components/modal/projects/RevMetrixModal.vue'
import DotNETBotNetModal from '../components/modal/projects/DotNETBotNetModal.vue'
import PCOMMModal from '../components/modal/projects/PCOMMModal.vue'
import TempleModal from "../components/modal/projects/TempleModal.vue";
import HomeServerModal from "../components/modal/projects/HomeServerModal.vue";
import HomemadeAlexaModal from "../components/modal/projects/HomemadeAlexaModal.vue";
import PacManModal from '../components/modal/projects/PacManModal.vue'
import JimmysPizzaModal from "../components/modal/projects/JimmysPizzaModal.vue";

const selectedProject = ref(null)
const activeFilter = ref('all')

const projects = [
  { name: 'Gurt - Programming Language', image: '/images/gurt.png', id: 'gurt', type: 'solo' },
  { name: 'BeatBuddy - Music Bot', image: '/images/BB.png', id: 'beatbuddy', type: 'solo' },
  { name: 'RevMetrix', image: '/images/rm.png', id: 'revmetrix', type: 'group' },
  { name: '.NETBotNet', image: '/images/dnbn.png', id: 'dotnetbotnet', type: 'group' },
  { name: 'YCP Personalized Commencement Ceremony', image: '/images/YCP.png', id: 'pcomm', type: 'group' },
  { name: 'Temple: Cookbook & Workout Tracker', id: 'temple', image: '/images/temple.png', type: 'solo',
    description: 'A multi-user cookbook and workout tracking application built with Kotlin, Vue.js, and Docker.',
    links: [
      { label: 'Live Website', url: 'https://temple.bobgurt.net' },
      { label: 'GitHub Repository', url: 'https://github.com/robertwood68/roommate-recipes' }
    ]
  },
  { name: 'Personal Homelab', id: 'homeserver', image: '/images/server.png', type: 'solo',
    description: 'An Ubuntu-based home server consisting of self-hosted applications, a media server, and personal modal with GitHub Actions CI/CD.'
  },
  { name: 'Homemade Alexa', id: 'homemadealexa', image: '/images/raspPi.jpg', type: 'solo',
    description: 'A Raspberry Pi 5-based Home Assistant voice assistant with locally hosted voice commands and responses.'
  },
  { name: '3D Top-Down Pac-Man', id: 'pacman', image: '/images/pacman.png', type: 'solo',
    description: 'A 3D recreation of Pac-Man built in Unreal Engine 5.8 using Blueprints, featuring player movement, grid-based maze logic, and AI-controlled ghosts.',
  },
  { name: "Jimmy's Pizzeria", id: 'jimmy', image: '/images/jimmy.png', type: 'solo'}
]

const modalComponents = {
  gurt: GurtModal,
  beatbuddy: BeatBuddyModal,
  revmetrix: RevMetrixModal,
  dotnetbotnet: DotNETBotNetModal,
  pcomm: PCOMMModal,
  temple: TempleModal,
  homeserver: HomeServerModal,
  homemadealexa: HomemadeAlexaModal,
  pacman: PacManModal,
  jimmy: JimmysPizzaModal
}

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return projects
  }

  return projects.filter(project => project.type === activeFilter.value)
})

const activeModal = computed(() =>
    selectedProject.value
        ? modalComponents[selectedProject.value.id]
        : null
)

function openProject(project) {
  selectedProject.value = project
}
</script>

<style scoped>
.projects-page {
  max-width: 1400px;
  margin: 0 auto;
}

.section-heading {
  margin-bottom: 2rem;
}

.section-heading h2 {
  font-size: clamp(2.5rem, 4vw, 3.25rem);
  font-weight: 700;
  margin-bottom: 1rem;
}

.heading-accent {
  width: 65px;
  height: 4px;
  background: var(--accent);
  border-radius: 4px;
  margin-bottom: 1rem;
}

.section-intro h4 {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1.15rem;
  font-weight: 500;
}

/* Project Filters */
.project-filters {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 75%;
  max-width: 975px;
  margin: 0 auto 3.5rem;
  border: 1px solid var(--border-color);
  border-radius: 50px;
  overflow: hidden;
}

.project-filters button {
  padding: 0.65rem 1rem;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  transition: all var(--transition-speed) ease;
}

.project-filters button:last-child {
  border-right: none;
}

.project-filters button:hover {
  color: var(--accent);
}

.project-filters button.active {
  color: var(--accent);
  font-weight: 700;
  outline: 1px solid var(--accent);
  outline-offset: -1px;
  border-radius: 50px;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3rem 2rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 0;
  color: var(--text-primary);
  background: transparent;
  border: none;
  text-align: center;
  cursor: pointer;
}

.project-image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 135px;
  height: 135px;
  margin-bottom: 0.75rem;
  transition: transform var(--transition-speed) ease;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 28px;
}

.light-bg-project-image {
  background: #fff;
  border-radius: 28px;
  overflow: hidden;
}

.darker-bg-project-image {
  background: #ccc;
  border-radius: 28px;
  overflow: hidden;
}

.net-bg-project-image {
  background: none;
  border: none;
  overflow: hidden;
  box-shadow: none;
}

.project-card:hover .project-image {
  transform: translateY(-5px);
}

.project-card h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.4;
}

.project-card span {
  margin-top: 0.3rem;
  color: var(--text-secondary);
  font-size: 1rem;
}

@media (max-width: 992px) {
  .projects-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-filters {
    width: 100%;
  }

  .project-image {
    width: 110px;
    height: 110px;
  }
}

@media (max-width: 480px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 1rem;
  }

  .project-image {
    width: 110px;
    height: 110px;
  }
}
</style>
