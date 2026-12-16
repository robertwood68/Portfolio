
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])

const screenshots = [
  { title: 'Landing Page', image: '/images/botnet/welcome.png' },
  { title: 'Login Modal', image: '/images/botnet/login.png' },
  { title: 'Home Page', image: '/images/botnet/home.png' },
  { title: 'Zoomed Map', image: '/images/botnet/zoomed.png' },
  { title: 'Tasks Modal', image: '/images/botnet/addtasks.png' },
  { title: 'Completed/Queued tasks', image: '/images/botnet/tasks.png' },
  { title: 'Worker Profile', image: '/images/botnet/botprofile.png' }
]
</script>

<template>
  <ProjectModal
      title=".NETBotNet"
      logo="/images/dnbn.png"
      logo-link="https://github.com/YCPHacks2023-Botnet"
      logo-class="net-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About .NETBotNet</h2>

      <p>
        <a href="https://github.com/YCPHacks2023-Botnet" target="_blank" rel="noopener noreferrer">
          .NETBotNet
        </a>
        is a botnet that was created for a Hackathon competition in the Fall of
        2023. The project consists of three pieces: a C2 control server, a bot
        program (referred to as workers), and a web hosted user interface. The
        C2 server was developed using the .NET Core framework, along with the
        use of the ASP.NET framework for the development of the API, and it
        handles all requests made from the user interface and distributes them
        to the desired workers. The bot program was developed in C++, has
        functionality for both Windows and Linux based machines, and performs
        all tasks received from the C2 server. Finally, the web hosted user
        interface was developed using the Vue.js framework and is where all
        requests are made to the C2 server. As of now, the botnet can solely
        send out DDOS attacks to specified machines, or all machines that are
        connected to the server through their worker, and the team behind
        .NETBotNet have no plans to continue any further development of the
        project. Below, you can find some screenshots of the user interface to
        get a better idea of how the botnet is managed:
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        .NETBotNet was originally developed in the Fall of 2023 during the
        <a href="https://ycphacks.io" target="_blank" rel="noopener noreferrer">
          YCP Hacks
        </a>
        Hackathon event at
        <a href="https://ycp.edu" target="_blank" rel="noopener noreferrer">
          York College of Pennsylvania
        </a>.
        I and a few friends,
        <a href="https://www.linkedin.com/in/braden-fleming-2b8000234/" target="_blank" rel="noopener noreferrer">
          Braden Fleming
        </a>,
        <a href="https://www.linkedin.com/in/elizabeth-mains-440269224/" target="_blank" rel="noopener noreferrer">
          Liz Mains
        </a>, and
        <a href="https://www.linkedin.com/in/brandon-simmons-145b88223/" target="_blank" rel="noopener noreferrer">
          Brandon Simmons
        </a>,
        formed a team for the competition and wanted to create a very basic
        botnet that could send out Distributed Denial of Service (DDOS) attacks
        to workers running on different machines that we had control over.
        Within the two days that the event was held over, my team and I were
        able to create a functional
        <a href="https://github.com/YCPHacks2023-Botnet/C2Server" target="_blank" rel="noopener noreferrer">
          C2 control server
        </a>
        accompanied by an API with endpoints for managing and controlling
        workers, or bots, along with creating the actual
        <a href="https://github.com/YCPHacks2023-Botnet/BotProgram" target="_blank" rel="noopener noreferrer">
          bot program
        </a>
        that runs on the machines and performs the requested tasks that were
        sent to them from the C2 server. Finally, my team and I created a
        <a href="https://github.com/YCPHacks2023-Botnet/visual-ui" target="_blank" rel="noopener noreferrer">
          Visual User Interface
        </a>,
        where all tasks could be monitored and assigned from, along with the
        location of the worker, the specs of the machine it is running on, and
        its live terminal output. At the end of the event, my team and I ended
        up winning Second Place in the Best of Show category out of 26 teams.
      </p>

      <p>
        Following the event, two of my team members spoke with their professor,
        which at the time I also had but for a different course, and he stated
        that they could build upon the project and submit it as their final
        project for the Ethics course at York College. After finding this out,
        they asked if I would like to continue development of the botnet with
        them throughout the semester, to which I said yes, and we soon
        continued development of the project. Over the next few weeks, we added
        a few small features to the project, such as a map that shows the
        location of each worker and a secure login that only allows one user to
        actually view and control the botnet through the user interface. Our
        Professor agreed that if I came to the final period of the class and
        presented the project with my two team members, he would count that as
        my final for when I take the class in the Fall of 2024. So, I did just
        that, and our project was voted first place out of all the projects
        from the Ethics course that semester.
      </p>
    </section>

    <section class="project-section">
      <h2>User Interface Screenshots</h2>

      <div class="screenshot-gallery">
        <div
            v-for="screenshot in screenshots"
            :key="screenshot.image"
            class="screenshot-item"
        >
          <h3>{{ screenshot.title }}</h3>

          <a
              :href="screenshot.image"
              target="_blank"
              rel="noopener noreferrer"
          >
            <img :src="screenshot.image" :alt="screenshot.title" />
          </a>
        </div>
      </div>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>
      <p>
        <a
            href="https://github.com/YCPHacks2023-Botnet"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-github"></i>
          GitHub Organization
        </a>
      </p>
      <p>
        <a
            href="https://devpost.com/software/dotnetbotnet"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-window-desktop"></i>
          Devpost Project Page
        </a>
      </p>
    </section>
  </ProjectModal>
</template>

<style scoped>
.screenshot-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
}

.screenshot-item {
  min-width: 0;
}

.screenshot-item h3 {
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  font-size: 1.1rem;
  font-weight: 600;
}

.screenshot-item a {
  display: block;
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  transition: transform var(--transition-speed) ease;
}

.screenshot-item a:hover {
  transform: translateY(-3px);
}

.screenshot-item img {
  display: block;
  width: 100%;
  height: auto;
}

@media (max-width: 576px) {
  .screenshot-gallery {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
