
<template>
  <div class="achievements-page">
    <div class="section-heading">
      <h2>Achievements</h2>
      <div class="heading-accent"></div>
      <div class="section-intro">
        <h4>Throughout my education and life, I have given my best effort to tasks I've taken on. The following achievements
          are recognition of the work that I've put in to any tasks thrown at me:</h4>
      </div>
    </div>

    <div class="awards-heading">
      <h3>
        Awards
        <i class="bi bi-trophy-fill"></i>
      </h3>
      <div class="heading-accent"></div>
    </div>

    <div class="achievements-timeline">
      <article
          v-for="achievement in achievements"
          :key="achievement.title"
          class="achievement-item"
      >
        <div class="timeline-marker"></div>

        <div class="achievement-content">
          <h4>{{ achievement.title }}</h4>

          <div class="achievement-meta">
            <span>
              <i class="bi bi-calendar-event-fill"></i>
              {{ achievement.term }}
            </span>
            <span>
              <i class="bi bi-bank"></i>
              York College of Pennsylvania
            </span>
          </div>

          <p>{{ achievement.description }}</p>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
const achievements = [
  {
    title: 'Summa Cum Laude',
    term: 'December 2024',
    description:
        'Graduated Summa Cum Laude from York College of Pennsylvania with a 3.87 GPA.'
  },
  {
    title: "Hacker's Choice Category Winner - YCP Hacks 2024",
    term: 'November 2024',
    description:
        "Won the Hackers Choice category at York College's annual Hackathon, YCP Hacks, for the creation of Jimmy's Pizzeria."
  },
  {
    title: "Dean's List",
    term: 'Fall 2021 – Spring 2024',
    description:
        "Earned Dean's List recognition by maintaining a GPA above 3.5."
  },
  {
    title: 'Second Place Best of Show Winner - YCP Hacks 2023',
    term: 'November 2023',
    description:
        "Won Second Place in the Best of Show category at York College's annual Hackathon, YCP Hacks, for the development of DotNETBotNet with my teammates."
  },
]
</script>

<style scoped>
.achievements-page {
  max-width: 1400px;
  margin: 0 auto;
}

.section-heading {
  margin-bottom: 1.5rem;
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

.awards-heading {
  margin-bottom: 1.5rem;
}

.awards-heading h3 {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  font-size: 1.75rem;
  font-weight: 800;
  text-transform: uppercase;
}

.awards-heading h3 i {
  font-size: 1.8rem;
}

.achievements-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding-left: 3.25rem;
}

.achievements-timeline::before {
  content: '';
  position: absolute;
  top: 0.5rem;
  bottom: 0.5rem;
  left: 1.35rem;
  width: 3px;
  background: var(--border-color);
}

.achievement-item {
  position: relative;
}

.timeline-marker {
  position: absolute;
  top: 0.25rem;
  left: -2.35rem;
  width: 1.2rem;
  height: 1.2rem;
  background: var(--text-secondary);
  border: 4px solid var(--bg-primary);
  border-radius: 50%;
  box-sizing: content-box;
  z-index: 1;
}

.achievement-content h4 {
  margin: 0 0 0.75rem;
  color: var(--text-primary);
  font-size: 1.2rem;
  font-weight: 700;
}

.achievement-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.achievement-meta span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.5rem;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  border-radius: 5px;
  font-size: 0.85rem;
  font-weight: 600;
}

.achievement-content p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
}

@media (max-width: 768px) {
  .achievements-intro {
    font-size: 1.05rem;
  }

  .achievements-timeline {
    padding-left: 2.5rem;
  }

  .achievements-timeline::before {
    left: 1rem;
  }

  .timeline-marker {
    left: -2.1rem;
  }

  .achievement-content h4 {
    font-size: 1.1rem;
  }
}
</style>