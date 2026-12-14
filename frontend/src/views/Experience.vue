
<template>
  <div class="experience-page">
    <div class="section-heading">
      <h2>Experience</h2>
      <div class="heading-accent"></div>
    </div>

    <!-- Resume -->
    <section class="resume-section">
      <h3>Official Resume</h3>

      <div class="resume-viewer">
        <iframe
            src="/pdfs/Resume%20-%20November%2017,%202026.pdf"
            title="Official Resume"
        ></iframe>
      </div>

      <a
          class="resume-link"
          href="/pdfs/Resume%20-%20November%2017,%202026.pdf"
          target="_blank"
          rel="noopener noreferrer"
      >
        Open Resume in New Tab
        <i class="bi bi-box-arrow-up-right"></i>
      </a>
    </section>

    <!-- Awards -->
    <section class="awards-section">
      <h3>Awards</h3>

      <div class="timeline">
        <div class="timeline-item">
          <h4>Summa Cum Laude | Fall 2024</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Spring 2024</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Fall 2023</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Spring 2023</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Fall 2022</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Spring 2022</h4>
        </div>
        <div class="timeline-item">
          <h4>Dean's List | Fall 2021</h4>
        </div>
      </div>
    </section>

    <!-- Programming Experience -->
    <section id="skills" class="skills-section">
      <h3>Programming Experience</h3>

      <div class="skills-grid">
        <article class="skill-category">
          <h4>Backend Development</h4>
          <ul>
            <li>Java (4 years)</li>
            <li>Python (4 years)</li>
            <li>Kotlin (3 years)</li>
            <li>JSON (3 years)</li>
            <li>C (2 years)</li>
            <li>C++ (2 years)</li>
            <li>C# (1 year)</li>
            <li>Swift (1 year)</li>
            <li>Arduino (1 year)</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Frontend Development</h4>
          <ul>
            <li>JavaScript (4 years)</li>
            <li>TypeScript (4 years)</li>
            <li>HTML (4 years)</li>
            <li>CSS (4 years)</li>
            <li>AJAX (1 year)</li>
            <li>PHP (1 year)</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Frameworks</h4>
          <ul>
            <li>Vue.js (3 years)</li>
            <li>Node.js (3 years)</li>
            <li>Java Server Pages (3 years)</li>
            <li>Angular.js (2 years)</li>
            <li>Express.js (2 years)</li>
            <li>JavaFX (2 years)</li>
            <li>.NET Core (1 year)</li>
            <li>.NET MAUI (1 year)</li>
            <li>ASP.NET (1 year)</li>
            <li>HUGO (1 year)</li>
            <li>React.js (1 year)</li>
            <li>Swagger (1 year)</li>
            <li>xUnit (1 year)</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Tools</h4>
          <ul>
            <li>Apache Tomcat</li>
            <li>Bootstrap</li>
            <li>Digital Ocean</li>
            <li>Docker</li>
            <li>Docker Compose</li>
            <li>Draw.io</li>
            <li>GitHub</li>
            <li>GitHub Actions</li>
            <li>GoDaddy</li>
            <li>GraphQL</li>
            <li>NGINX Proxy Manager</li>
            <li>NuGet Package Manager</li>
            <li>Office 365</li>
            <li>Oracle VirtualBox</li>
            <li>Spring Boot</li>
            <li>VMWare</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Database Management</h4>
          <ul>
            <li>MySQL (3+ years)</li>
            <li>SQL Server (1 year)</li>
            <li>SSMS (1 year)</li>
            <li>Apache Derby (&lt;1 year)</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Assembly</h4>
          <ul>
            <li>MIPS (3 years)</li>
            <li>RISC-V (1 year)</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>Operating Systems</h4>
          <ul>
            <li>Windows 11</li>
            <li>Windows 10</li>
            <li>Windows 7</li>
            <li>Windows XP</li>
            <li>Linux Ubuntu 20.04</li>
            <li>Linux Ubuntu 24.04</li>
            <li>Linux Ubuntu Live Server 20.04</li>
            <li>Mac OS</li>
          </ul>
        </article>

        <article class="skill-category">
          <h4>IDE's</h4>
          <ul>
            <li>Arduino IDE</li>
            <li>CLion</li>
            <li>Eclipse</li>
            <li>IntelliJ IDEA Ultimate</li>
            <li>MARS Simulator</li>
            <li>PyCharm</li>
            <li>Rider</li>
            <li>Visual Studio</li>
            <li>Visual Studio Code</li>
            <li>Webstorm</li>
          </ul>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.experience-page {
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

.resume-section,
.awards-section,
.skills-section {
  margin-bottom: 4rem;
}

.resume-section h3,
.awards-section h3,
.skills-section h3 {
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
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
  font-weight: 600;
}

.timeline {
  border-left: 2px solid var(--accent);
  margin-left: 0.5rem;
  padding-left: 2rem;
}

.timeline-item {
  position: relative;
  margin-bottom: 1.5rem;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -2.42rem;
  top: 0.35rem;
  width: 12px;
  height: 12px;
  background: var(--accent);
  border-radius: 50%;
}

.timeline-item h4 {
  font-size: 1rem;
  font-weight: 500;
  margin: 0;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.skill-category {
  padding: 1.75rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

.skill-category h4 {
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--accent);
}

.skill-category ul {
  padding-left: 1.25rem;
  margin: 0;
  color: var(--text-secondary);
}

.skill-category li {
  padding: 0.25rem 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }

  .resume-viewer {
    height: 550px;
  }
}
</style>
