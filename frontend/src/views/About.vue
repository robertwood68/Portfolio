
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

<template>
  <div class="about-page">
    <div class="section-heading">
      <h2>About Me</h2>
      <div class="heading-accent"></div>
    </div>

    <div class="about-content">
      <div class="about-photo">
        <img src="/images/Liz&Rob.jpg" alt="Robert Wood">
      </div>

      <div class="about-information">
        <h3>Hello! I'm Robert Wood.</h3>

        <p>
          I'm a computer science graduate from York College of Pennsylvania.
          As a software engineer, I specialize in fullstack development, and I have a strong interest in server maintenance and security.
        </p>
      </div>
    </div>

    <div class="about-confetti">
      <p>
        Same as before, click the button to throw some confetti up here.
        Always a good time.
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
</template>

<style scoped>
.about-page {
  max-width: 1200px;
  margin: 0 auto;
}

.section-heading {
  margin-bottom: 3rem;
}

.section-heading h2 {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  margin-bottom: 1rem;
}

.heading-accent {
  width: 65px;
  height: 4px;
  background: var(--accent);
  border-radius: 4px;
}

.about-content {
  display: grid;
  grid-template-columns: minmax(250px, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 3rem;
  margin-bottom: 3rem;
}

.about-photo {
  overflow: hidden;
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
}

.about-photo img {
  display: block;
  width: 100%;
  height: auto;
}

.about-information h3 {
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
}

.about-information p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.9;
}

.about-confetti {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 2rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

.about-confetti p {
  margin: 0;
  color: var(--text-secondary);
}

.about-confetti button {
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .about-photo {
    max-width: 400px;
  }

  .about-confetti {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
