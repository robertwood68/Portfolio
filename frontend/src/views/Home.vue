
<template>
  <div class="home-page">
    <div class="home-intro">
      <h1>Welcome to my portfolio!</h1>

      <div class="heading-accent"></div>

      <p>
        This portfolio is intended to be used as a resource to supply any desired information about myself to the visitor. There are four different sections of the page, each of which I highly recommend checking out if you are interested in learning more about some of my projects, or even just learning more about me.
      </p>

      <p>
        The navigation bar at the top of the screen can be used to jump between tabs quickly while browsing the site. Just click on the name of the desired location to visit that page.
      </p>
    </div>

    <div class="home-cards">
      <a href="#about" class="home-card">
        <i class="bi bi-person-circle"></i>
        <h3>About Me</h3>
        <p>Here you can find more information about my personal life and what I do in my free time</p>
        <span>Learn More <i class="bi bi-arrow-right"></i></span>
      </a>

      <a href="#experience" class="home-card">
        <i class="bi bi-code-slash"></i>
        <h3>Experience</h3>
        <p>Here is where you'll find information about my programming experience such as which languages, DBMS, and IDE's I use</p>
        <span>View Experience <i class="bi bi-arrow-right"></i></span>
      </a>

      <a href="#contact" class="home-card">
        <i class="bi bi-envelope"></i>
        <h3>Contact</h3>
        <p>If you would like to get in touch with me, all of my contact info can be found here</p>
        <span>Contact Me <i class="bi bi-arrow-right"></i></span>
      </a>

      <a href="#projects" class="home-card">
        <i class="bi bi-folder2-open"></i>
        <h3>Projects</h3>
        <p>A list of projects that I have developed or contributed to the development of can be found here with links to each of them</p>
        <span>View Projects <i class="bi bi-arrow-right"></i></span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.home-intro {
  max-width: 950px;
  margin-bottom: 3.5rem;
}

.home-intro h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 700;
  margin-bottom: 1rem;
}

.heading-accent {
  width: 65px;
  height: 4px;
  background: var(--accent);
  border-radius: 4px;
  margin-bottom: 2rem;
}

.home-intro p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.9;
  margin-bottom: 1.25rem;
}

.home-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.home-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 230px;
  padding: 2rem;

  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);

  text-decoration: none;

  transition:
      transform var(--transition-speed) ease,
      border-color var(--transition-speed) ease,
      background-color var(--transition-speed) ease;
}

.home-card:hover {
  color: var(--text-primary);
  transform: translateY(-4px);
  border-color: var(--accent);
}

.home-card > i {
  color: var(--accent);
  font-size: 1.8rem;
  margin-bottom: 1.25rem;
}

.home-card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.home-card p {
  flex-grow: 1;
  color: var(--text-secondary);
  line-height: 1.7;
}

.home-card span {
  color: var(--accent);
  font-weight: 600;
}

@media (max-width: 768px) {
  .home-cards {
    grid-template-columns: 1fr;
  }

  .home-card {
    min-height: 200px;
  }
}
</style>
