
<template>
  <div class="skills-page">
    <div class="section-heading">
      <h2>Skill Set</h2>
      <div class="heading-accent"></div>
      <div class="section-intro">
        <h4>Below you'll find lists of technical skills and technologies I have experience working with:</h4>
      </div>
    </div>

    <div class="skills-content">
      <section
          v-for="category in skillCategories"
          :key="category.title"
          class="skill-category"
      >
        <h3>{{ category.title }}</h3>

        <div class="skill-grid">
          <div
              v-for="skill in category.skills"
              :key="skill.name"
              class="skill-item"
          >
            <div class="skill-icon">
              <i :class="skill.icon"></i>
            </div>

            <div class="skill-info">
              <h4>{{ skill.name }}</h4>

              <span
                  v-if="skill.experience"
                  class="skill-experience"
              >
                {{ skill.experience }}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: 'bi bi-filetype-js', experience: '4 years of experience' },
      { name: 'TypeScript', icon: 'bi bi-filetype-tsx', experience: '4 years of experience' },
      { name: 'Java', icon: 'bi bi-filetype-java', experience: '4 years of experience' },
      { name: 'Python', icon: 'bi bi-filetype-py', experience: '4 years of experience' },
      { name: 'HTML', icon: 'bi bi-filetype-html', experience: '4 years of experience' },
      { name: 'CSS', icon: 'bi bi-filetype-css', experience: '4 years of experience' },
      { name: 'Kotlin', icon: 'bi bi-code-slash', experience: '3 years of experience' },
      { name: 'SQL', icon: 'bi bi-database', experience: '3 years of experience' },
      { name: 'MIPS Assembly', icon: 'bi bi-cpu', experience: '2 years of experience' },
      { name: 'C++', icon: 'bi bi-code-slash', experience: '2 years of experience' },
      { name: 'C', icon: 'bi bi-code-slash', experience: '2 years of experience' },
      { name: 'C#', icon: 'bi bi-filetype-cs', experience: '1 year of experience' },
      { name: 'Swift', icon: 'bi bi-code-slash', experience: '1 year of experience' },
      { name: 'XML', icon: 'bi bi-filetype-xml', experience: '>1 year of experience' },

    ]
  },
  {
    title: 'Frameworks & Technologies',
    skills: [
      { name: 'Vue.js', icon: 'bi bi-filetype-js', experience: '3 years of experience' },
      { name: 'Node.js', icon: 'bi bi-node-plus', experience: '3 years of experience' },
      { name: 'Java Server Pages (JSP)', icon: 'bi bi-filetype-java', experience: '3 years of experience' },
      { name: 'Spring Boot', icon: 'bi bi-leaf', experience: '2 years of experience' },
      { name: 'Bootstrap', icon: 'bi bi-bootstrap', experience: '2 years of experience' },
      { name: 'GraphQL', icon: 'bi bi-diagram-3', experience: '2 years of experience' },
      { name: 'Godot', icon: 'bi bi-controller', experience: '>1 year of experience' },
      { name: 'Unity', icon: 'bi bi-controller', experience: '>1 year of experience' },
      { name: 'Unreal Engine', icon: 'bi bi-controller', experience: '>1 year of experience' }
    ]
  },
  {
    title: 'Databases & Infrastructure',
    skills: [
      { name: 'SQL Server', icon: 'bi bi-database' },
      { name: 'MySQL', icon: 'bi bi-database' },
      { name: 'Docker', icon: 'bi bi-box-seam' },
      { name: 'Linux', icon: 'bi bi-terminal' },
      { name: 'Ubuntu Server', icon: 'bi bi-ubuntu' },
      { name: 'Apache Tomcat', icon: 'bi bi-server' },
      { name: 'DigitalOcean', icon: 'bi bi-cloud' },
      { name: 'Google Cloud', icon: 'bi bi-cloud' }
    ]
  },
  {
    title: 'Tools & AI',
    skills: [
      { name: 'Git', icon: 'bi bi-git' },
      { name: 'GitHub Actions', icon: 'bi bi-github' },
      { name: 'GitLab', icon: 'bi bi-gitlab' },
      { name: 'Gitea', icon: 'bi bi-git' },
      { name: 'Linux CLI', icon: 'bi bi-terminal' },
      { name: 'Claude Code', icon: 'bi bi-claude' },
      { name: 'ChatGPT', icon: 'bi bi-openai' },
      { name: 'Prompt Engineering', icon: 'bi bi-braces' }
    ]
  }
]
</script>

<style scoped>
.skills-page {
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

.skills-list {
  display: flex;
  flex-direction: column;
}

.skill-category {
  margin-bottom: 3rem;
}

.skill-category h3 {
  font-size: 2rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 2rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
}

.skill-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  color: white;
  background: var(--accent);
  border-radius: 50%;
  font-size: 1.15rem;
}

.skill-info h4 {
  margin: 0 0 0.3rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.skill-info span {
  color: var(--text-secondary);
  font-size: 1rem;
}

@media (max-width: 768px) {
  .skill-grid {
    grid-template-columns: 1fr;
  }
}
</style>
