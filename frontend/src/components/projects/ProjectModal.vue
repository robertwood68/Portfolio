<template>
  <div class="project-modal-backdrop" @click.self="$emit('close')">
    <div class="project-modal" role="dialog" aria-modal="true" :aria-label="title">
      <button
          class="modal-close"
          type="button"
          aria-label="Close"
          @click="$emit('close')"
      >
        &times;
      </button>

      <div class="project-detail">
        <section class="project-header">
          <h1>{{ title }}</h1>

          <a
              v-if="logoLink"
              :class="['project-logo', logoClass]"
              :href="logoLink"
              target="_blank"
              rel="noopener noreferrer"
          >
            <img :src="logo" :alt="`${title} logo`" />
          </a>

          <div v-else :class="['project-logo', logoClass]">
            <img :src="logo" :alt="`${title} logo`" />
          </div>
        </section>

        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  title: { type: String, required: true },
  logo: { type: String, required: true },
  logoLink: { type: String, default: null },
  logoClass: { type: String, default: null }
})

defineEmits(['close'])

let previousBodyOverflow = ''
let previousBodyPaddingRight = ''

onMounted(() => {
  previousBodyOverflow = document.body.style.overflow
  previousBodyPaddingRight = document.body.style.paddingRight

  const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

  document.body.style.overflow = 'hidden'

  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`
  }
})

onUnmounted(() => {
  document.body.style.overflow = previousBodyOverflow
  document.body.style.paddingRight = previousBodyPaddingRight
})
</script>

<style scoped>
/* Modal layout */
.project-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.7);
  overscroll-behavior: contain;
}

.project-modal {
  position: relative;
  width: 100%;
  max-width: 1000px;
  max-height: 90dvh;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2.5rem;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

/* Close Button */
.modal-close {
  position: sticky;
  top: 0;
  float: right;
  z-index: 10;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;
  margin: -1rem -1rem 0 0;

  color: var(--text-secondary);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 50%;

  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
}

.modal-close:hover {
  color: var(--accent);
}

/* Shared project layout */
.project-detail {
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
}

.project-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.project-header h1 {
  color: var(--text-primary);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 700;
}

.project-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  transition: transform var(--transition-speed) ease;
}

.project-logo:hover {
  transform: translateY(-4px);
}

.project-logo img {
  display: block;
  width: 180px;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 20px;
}

/* Shared project sections */
.project-detail :deep(.project-section) {
  margin-bottom: 1.5rem;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.project-detail :deep(.project-section h2) {
  margin-bottom: 1rem;
  color: var(--text-primary);
  font-size: 1.5rem;
  font-weight: 600;
}

.project-detail :deep(.project-section p) {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.8;
}

.project-detail :deep(.project-section p + p) {
  margin-top: 1rem;
}

.project-detail :deep(.project-section a) {
  color: var(--accent);
  text-decoration: none;
}

.project-detail :deep(.project-section a:hover) {
  color: var(--accent-hover);
  text-decoration: underline;
}

/* Project logo backgrounds */
.project-logo.light-bg-project-image {
  background: #fff;
  border-radius: 28px;
  overflow: hidden;
}

.project-logo.darker-bg-project-image {
  background: #ccc;
  border-radius: 28px;
  overflow: hidden;
}

.project-logo.net-bg-project-image {
  background: none;
  border: none;
  overflow: hidden;
  box-shadow: none;
}

/* Responsive layout */
@media (max-width: 768px) {
  .project-modal-backdrop {
    padding: 0.75rem;
  }

  .project-modal {
    max-height: 95dvh;
    padding: 1.5rem;
  }
}

@media (max-width: 576px) {
  .project-detail :deep(.project-section) {
    padding: 1.25rem;
  }

  .project-logo img {
    width: 140px;
  }
}
</style>
