
<template>
  <div class="home-page">
    <div class="home-intro">
      <h1>Welcome to my portfolio!</h1>

      <div class="heading-accent"></div>

      <p>
        This portfolio is intended to be used as a resource to supply any desired information about myself to the visitor. There are four different sections of the page, each of which I highly recommend checking out if you are interested in learning more about some of my projects, or even just learning more about me.
      </p>

      <p>
        Use the navigation sidebar to explore the different sections of my portfolio, including information about me, my experience, projects, and contact information.
      </p>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.home-intro {
  max-width: 950px;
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
</style>
