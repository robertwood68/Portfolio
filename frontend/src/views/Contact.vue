<template>
  <div class="contact-page">
    <div class="section-heading">
      <h2>Contact Me</h2>
      <div class="heading-accent"></div>
      <div class="section-intro">
        <h4>Please don't hesitate to get in touch with me if you want any more information!</h4>
      </div>
    </div>

    <div class="contact-links">
      <a href="mailto:l.robertwood@gmail.com" class="contact-card">
        <i class="bi bi-envelope"></i>
        <div>
          <h3>Email</h3>
          <p>l.robertwood@gmail.com</p>
        </div>
      </a>

      <a
          href="https://www.linkedin.com/in/robert-wood-23448a174/"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-card"
      >
        <i class="bi bi-linkedin"></i>
        <div>
          <h3>LinkedIn</h3>
          <p>Connect with me on LinkedIn</p>
        </div>
      </a>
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
.contact-page {
  max-width: 1400px;
  margin: 0 auto;
}

.section-heading {
  margin-bottom: 3rem;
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

.contact-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.75rem;
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.contact-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.contact-card > i {
  font-size: 2rem;
  color: var(--accent);
}

.contact-card h3 {
  margin: 0 0 0.4rem;
  font-size: 1.2rem;
  font-weight: 700;
}

.contact-card p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.about-confetti {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 5rem;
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
  .contact-links {
    grid-template-columns: 1fr;
  }
  .about-confetti {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>