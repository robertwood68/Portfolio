
<template>
  <div class="about-page">
    <div class="about-content">
      <div class="section-heading">
        <h2>About Me</h2>

        <div class="social-links">
          <i class="bi bi-buildings"></i>
          <span class="location">Lexington Park, PA 20653</span>
          <a href="mailto:l.robertwood@gmail.com">
            <i class="bi bi-envelope-fill"></i>
            <span>l.robertwood@gmail.com</span>
          </a>

          <a
              href="https://www.linkedin.com/in/robert-wood-23448a174/"
              target="_blank"
              rel="noopener noreferrer"
          >
            <i class="bi bi-linkedin"></i>
            <span>LinkedIn</span>
          </a>

          <a
              href="https://github.com/robertwood68"
              target="_blank"
              rel="noopener noreferrer"
          >
            <i class="bi bi-github"></i>
            <span>GitHub</span>
          </a>
        </div>

        <div class="heading-accent"></div>
      </div>

      <div class="about-information">
        <p>
          Welcome to my portfolio! I'm a software engineer and computer
          science graduate from York College of Pennsylvania. This site
          highlights my professional experience, technical skills, and
          projects that reflect my interests and work.
        </p>

        <p>
          I specialize in full-stack development and enjoy building
          applications from the ground up. I'm also passionate about
          self-hosting, server administration, and infrastructure security,
          which allow me to explore the systems and technologies behind
          the software I build.
        </p>

        <p>
          Feel free to explore my portfolio to learn more about my background,
          experience, and projects. You can also use the links above to
          connect with me.
        </p>
      </div>
    </div>
  </div>
</template>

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

.section-heading h2 {
  font-size: clamp(2.5rem, 4vw, 3.25rem);
  font-weight: 700;
  margin-bottom: 1.25rem;
}

.social-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.75rem;
  margin-bottom: 1.25rem;
}

.social-links a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.location {
  margin-left: -18px;
}

.social-links span {
  display: inline-flex;
  align-items: center;
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.social-links a i {
  font-size: 1rem;
}

.social-links i {
  font-size: 1rem;
}

.social-links a:hover {
  color: var(--accent);
}

.heading-accent {
  width: 65px;
  height: 4px;
  background: var(--accent);
  border-radius: 4px;
}

.about-information p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  line-height: 1.9;
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .about-page {
    min-height: auto;
    padding: 2rem 0;
  }

  .social-links {
    gap: 1.25rem;
  }
}
</style>
