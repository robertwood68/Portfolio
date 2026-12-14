<template>
  <div>
    <button
        v-if="mobileOpen"
        class="sidebar-backdrop"
        type="button"
        aria-label="Close navigation menu"
        @click="emit('close')"
    ></button>

    <aside
        class="app-sidebar"
        :class="{ 'mobile-open': mobileOpen }"
    >
      <div class="sidebar-profile">
        <div class="profile-image-container">
          <img
              src="/images/Liz&Rob.jpg"
              alt="Robert Wood"
              class="profile-image"
          />
        </div>

        <h2>Robert Wood</h2>
        <p>Software Engineer</p>
      </div>

      <nav class="sidebar-nav">
        <button
            v-for="item in navigation"
            :key="item.id"
            type="button"
            class="sidebar-link"
            :class="{ active: activeSection === item.id }"
            @click="navigateTo(item.id)"
        >
          <i class="bi" :class="item.icon"></i>
          <span>{{ item.label }}</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <ThemeToggle />
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  mobileOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const activeSection = ref('home')

const navigation = [
  { id: 'home', label: 'Home', icon: 'bi-house-door' },
  { id: 'about', label: 'About Me', icon: 'bi-person' },
  { id: 'experience', label: 'Experience', icon: 'bi-briefcase' },
  { id: 'skills', label: 'Skills', icon: 'bi-code-slash' },
  { id: 'projects', label: 'Projects', icon: 'bi-folder' },
  { id: 'contact', label: 'Contact', icon: 'bi-envelope' }
]

function navigateTo(id) {
  activeSection.value = id

  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })

  emit('close')
}
</script>

<style scoped>

/* Sidebar */
.app-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1030;

  display: flex;
  flex-direction: column;

  width: var(--sidebar-width);
  height: 100vh;
  height: 100dvh;

  padding: 2.5rem 1.5rem;

  background: var(--bg-secondary);
  border-right: 1px solid var(--border-color);

  transition:
      background-color var(--transition-speed) ease,
      border-color var(--transition-speed) ease;
}

/* Profile */
.sidebar-profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 3rem;
}

.profile-image-container {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 20px;
  border: 2px solid var(--accent);
  padding: 3px;
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(2.7) translateX(2%);
  object-position: center 38%;
}

.sidebar-profile h2 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
}

.sidebar-profile p {
  margin: 0.4rem 0 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* Navigation */
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 1rem;

  width: 100%;
  padding: 0.85rem 1rem;

  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: 8px;

  text-align: left;
  font-size: 0.95rem;

  transition:
      background-color var(--transition-speed) ease,
      color var(--transition-speed) ease;
}

.sidebar-link i {
  width: 22px;
  font-size: 1.1rem;
}

.sidebar-link:hover {
  color: var(--text-primary);
  background: var(--bg-card);
}

.sidebar-link.active {
  color: var(--accent);
  background: var(--bg-card);
  font-weight: 600;
}

/* Footer */
.sidebar-footer {
  margin-top: auto;
  display: flex;
  justify-content: center;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

/* Mobile */
@media (max-width: 768px) {
  .app-sidebar {
    top: var(--header-height);
    height: calc(100dvh - var(--header-height));
    width: 240px;
    transform: translateX(-100%);
    transition: transform var(--transition-speed) ease;
  }

  .app-sidebar.mobile-open {
    transform: translateX(0);
  }

  .sidebar-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1020;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    border: none;
  }

  .sidebar-footer {
    display: none;
  }
}
</style>