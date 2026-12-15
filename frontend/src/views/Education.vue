
<template>
  <div class="education-page">
    <div class="section-heading">
      <h2>Educational Background</h2>
      <div class="heading-accent"></div>
    </div>

    <div class="education-timeline">
      <!-- York College of Pennsylvania -->
      <article class="education-item">
        <div class="timeline-icon">
          <i class="bi bi-mortarboard-fill"></i>
        </div>

        <div class="education-content">
          <div class="education-header">
            <div>
              <h3>B.S. Computer Science</h3>
              <h4>York College of Pennsylvania</h4>
            </div>
            <span class="education-date">December 2024</span>
          </div>

          <div class="education-details">
            <span>GPA: 3.87</span>
            <span>Summa Cum Laude</span>
          </div>
        </div>
      </article>

      <!-- School 2 -->
      <article class="education-item">
        <div class="timeline-icon">
          <i class="bi bi-mortarboard-fill"></i>
        </div>

        <div class="education-content">
          <div class="education-header">
            <div>
              <h3>Program / Degree</h3>
              <h4>School Name</h4>
            </div>
            <span class="education-date">Attendance Dates</span>
          </div>
        </div>
      </article>

      <!-- School 3 -->
      <article class="education-item">
        <div class="timeline-icon">
          <i class="bi bi-mortarboard-fill"></i>
        </div>

        <div class="education-content">
          <div class="education-header">
            <div>
              <h3>Program / Degree</h3>
              <h4>School Name</h4>
            </div>
            <span class="education-date">Attendance Dates</span>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.education-page {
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
}

.education-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.education-timeline::before {
  content: '';
  position: absolute;
  top: 2.5rem;
  bottom: 2.5rem;
  left: 2.5rem;
  width: 3px;
  background: var(--border-color);
}

.education-item {
  position: relative;
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: 1.75rem;
}

.timeline-icon {
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 5rem;
  height: 5rem;
  color: white;
  background: var(--accent);
  border: 4px solid var(--bg-primary);
  border-radius: 50%;
  font-size: 1.8rem;
}

.education-content {
  min-width: 0;
  padding-top: 0.35rem;
}

.education-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
}

.education-header h3 {
  margin: 0 0 0.35rem;
  color: var(--text-primary);
  font-size: 1.5rem;
  font-weight: 700;
}

.education-header h4 {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1.15rem;
  font-weight: 500;
}

.education-date {
  flex-shrink: 0;
  padding: 0.4rem 0.75rem;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
}

.education-details {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.education-details span {
  padding: 0.35rem 0.7rem;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .education-timeline::before {
    left: 1.5rem;
  }

  .education-item {
    grid-template-columns: 3rem minmax(0, 1fr);
    gap: 1rem;
  }

  .timeline-icon {
    width: 3rem;
    height: 3rem;
    font-size: 1.2rem;
  }

  .education-header {
    flex-direction: column;
    gap: 0.75rem;
  }

  .education-header h3 {
    font-size: 1.3rem;
  }

  .education-header h4 {
    font-size: 1.05rem;
  }
}
</style>
