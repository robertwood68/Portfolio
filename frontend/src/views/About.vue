<template>
  <div class="about-page">
    <div class="about-content">
      <div class="section-heading">
        <h2>About Me</h2>
        <div class="heading-accent"></div>
      </div>

      <div class="about-information">
        <p>
          Welcome to my portfolio! This website is intended to serve as a resource
          for anyone interested in learning more about me, my experience, and my
          projects.
        </p>

        <p>
          I'm a computer science graduate from York College of Pennsylvania.
          As a software engineer, I specialize in fullstack development, and I
          have a strong interest in server maintenance and security.
        </p>

        <p>
          Use the navigation sidebar to explore the different sections of my
          portfolio, including my education, experience, skills, projects,
          and contact information.
        </p>
      </div>

      <div class="about-confetti">
        <p>
          It isn't much, but I don't have the heart to get rid of the confetti.
          Click the button for a good time.
        </p>

        <button
            type="button"
            class="btn btn-primary"
            @click="toggleConfetti"
        >
          {{ confettiActive ? 'Deactivate' : 'Activate' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const confettiActive = ref(false)

function toggleConfetti() {
  if (confettiActive.value) {
    window.confetti.stop()
    confettiActive.value = false
  } else {
    window.confetti.start()
    confettiActive.value = true
  }
}
</script>

<style scoped>
.about-page {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 6rem);
  max-width: 1400px;
  margin: 0 auto;
}

.about-content {
  width: 100%;
  max-width: 1150px;
  margin: 0 auto;
}

.section-heading {
  margin-bottom: 2rem;
}

.heading-accent {
  width: 65px;
  height: 4px;
  background: var(--accent);
  border-radius: 4px;
}

.section-heading h2 {
  font-size: clamp(2.5rem, 4vw, 3.25rem);
  font-weight: 700;
  margin-bottom: 1rem;
}

.about-information p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  line-height: 1.9;
  margin-bottom: 1.5rem;
}

.about-confetti {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 2rem;
  padding: 1.5rem 2rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

.about-confetti p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1rem;
}

.about-confetti button {
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .about-page {
    min-height: auto;
    padding: 2rem 0;
  }

  .about-confetti {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
