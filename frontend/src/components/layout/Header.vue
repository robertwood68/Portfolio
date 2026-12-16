<template>
  <header class="app-header">
    <button
        type="button"
        class="menu-toggle"
        aria-label="Open navigation menu"
        @click="$emit('menu-toggle')"
    >
      <i class="bi bi-list"></i>
    </button>

    <h1>Robert Wood</h1>

    <ThemeToggle />
  </header>
</template>

<script setup>
import ThemeToggle from '../common/ThemeToggle.vue'

defineEmits(['menu-toggle'])
</script>

<style scoped>
.app-header {
  display: none;
}

@media (max-width: 768px) {
  .app-header {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1040;

    display: flex;
    align-items: center;
    justify-content: space-between;

    width: 100%;
    height: var(--header-height);
    padding: 0 1.25rem;

    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color);
  }

  .app-header h1 {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
  }

  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 42px;
    height: 42px;

    color: var(--text-primary);
    background: transparent;
    border: none;
    font-size: 1.6rem;
  }
}
</style>
