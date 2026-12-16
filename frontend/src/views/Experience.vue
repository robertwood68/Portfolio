
<template>
  <div class="experience-page">
    <div class="section-heading">
      <h2>Professional Experience</h2>
      <div class="heading-accent"></div>
      <div class="section-intro">
        <h4>The following is a look into my work experience so far. If you'd like more information, feel free to
          <a
            href="/pdfs/Wood%20-%20Resume%20-%20November%2017,%202026.pdf"
            class="resume-download"
            target="_blank"
          >view my resume
            <i class="bi bi-download"></i>
          </a>
        </h4>
      </div>
    </div>

    <div class="experience-timeline">
      <!-- Dataforma -->
      <article class="experience-item">
        <div class="timeline-icon">
          <i class="bi bi-code-slash"></i>
        </div>

        <div class="experience-content">
          <div class="experience-header">
            <div>
              <h3>Software Engineer</h3>
              <h4>Dataforma, Inc.</h4>
            </div>
            <span class="experience-date">June 2024 – November 2026</span>
          </div>
          <span>
            I began working at Dataforma, Inc. as an intern during my senior year of college, and was brought on
            full time after graduating from York College in December of 2024. My work while there consisted of the
            following tasks:
          </span>

          <ul class="experience-details">
            <li>Plan and lead legacy module rebuilds, new feature development, and Agile project boards.</li>
            <li>Modernize legacy JSP applications into Kotlin, GraphQL, and Vue.js modules, including migrating database interactions into Kotlin contracts.</li>
            <li>Resolve production issues, implement enhancements, and standardize code to minimize redundancy.</li>
            <li>Mentor interns, oversee project development, and assist with technical implementation.</li>
            <li>Develop Claude Code skills and utilize AI-assisted workflows to streamline development.</li>
          </ul>

          <div class="experience-tags">
            <span>Kotlin</span>
            <span>Java</span>
            <span>GraphQL</span>
            <span>REST API</span>
            <span>Vue.js</span>
            <span>JSP</span>
            <span>SQL</span>
            <span>Claude Code</span>
          </div>
        </div>
      </article>

      <!-- Multi-Dimensional Integration -->
      <article class="experience-item">
        <div class="timeline-icon">
          <i class="bi bi-cpu"></i>
        </div>

        <div class="experience-content">
          <div class="experience-header">
            <div>
              <h3>Software Engineer Intern</h3>
              <h4>Multi-Dimensional Integration</h4>
            </div>
            <span class="experience-date">May 2023 – July 2023</span>
          </div>
          <span>
            I interned at Multi-Dimensional Integration as a software/controls engineer during the summer of 2023.
            My work while there consisted of the following tasks:
          </span>

          <ul class="experience-details">
            <li>Develop PLC-based SCADA applications using Ignition.</li>
            <li>Design control panels in AutoCAD.</li>
            <li>Convert legacy ladder logic to Siemens and Allen-Bradley standards.</li>
          </ul>

          <div class="experience-tags">
            <span>PLC</span>
            <span>SCADA</span>
            <span>Ignition</span>
            <span>AutoCAD</span>
            <span>Siemens</span>
            <span>Allen-Bradley</span>
          </div>
        </div>
      </article>

      <!-- New Living Transition Services -->
      <article class="experience-item">
        <div class="timeline-icon">
          <i class="bi bi-truck"></i>
        </div>

        <div class="experience-content">
          <div class="experience-header">
            <div>
              <h3>Relocation and Disposal Crew</h3>
              <h4>New Living Transition Services LLC.</h4>
            </div>
            <span class="experience-date">May 2016 – December 2024</span>
          </div>
          <span>
            I began working for New Living Transition Services LLC. when I was 15 years old. A family friend owns the
            business and one of my brothers recommended me to fill in one day. From there, I continued to work for them
            through December of 2024. The tasks of the job were as follows:
          </span>

          <ul class="experience-details">
            <li>Assist clients with relocation, disposal of property and hazardous materials, and clear-out of unoccupied homes.</li>
          </ul>

          <div class="experience-tags">
            <span>Relocation</span>
            <span>Property Disposal</span>
            <span>Hazardous Materials</span>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.experience-page {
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

/* Experience Timeline */

.experience-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  margin-bottom: 5rem;
}

.experience-timeline::before {
  content: '';
  position: absolute;
  top: 2.5rem;
  bottom: 2.5rem;
  left: 2.5rem;
  width: 3px;
  background: var(--border-color);
}

.experience-item {
  position: relative;
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: 1.75rem;
}

.timeline-icon {
  position: relative;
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

.experience-content {
  min-width: 0;
  padding-top: 0.35rem;
}

.experience-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.experience-header h3 {
  margin: 0 0 0.35rem;
  color: var(--text-primary);
  font-size: 1.5rem;
  font-weight: 700;
}

.experience-header h4 {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1.15rem;
  font-weight: 500;
}

.experience-date {
  flex-shrink: 0;
  padding: 0.4rem 0.75rem;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
}

.experience-details {
  padding-left: 1.25rem;
  margin: 1.25rem 0;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.8;
}

.experience-details li {
  padding-left: 0.25rem;
  margin-bottom: 0.4rem;
}

.experience-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.experience-tags span {
  padding: 0.35rem 0.7rem;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
}

/* Resume */

.resume-section {
  margin-top: 4rem;
}

.resume-section h3 {
  margin-bottom: 1.5rem;
  font-size: 2rem;
  font-weight: 700;
}

.resume-viewer {
  width: 100%;
  height: 750px;
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

.resume-viewer iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.resume-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  color: var(--accent);
  font-size: 1rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .experience-timeline {
    gap: 2.5rem;
  }

  .experience-timeline::before {
    left: 1.5rem;
  }

  .experience-item {
    grid-template-columns: 3rem minmax(0, 1fr);
    gap: 1rem;
  }

  .timeline-icon {
    width: 3rem;
    height: 3rem;
    font-size: 1.2rem;
  }

  .experience-header {
    flex-direction: column;
    gap: 0.75rem;
  }

  .experience-header h3 {
    font-size: 1.3rem;
  }

  .experience-header h4 {
    font-size: 1.05rem;
  }

  .resume-viewer {
    height: 550px;
  }
}
</style>
<script setup lang="ts">
</script>