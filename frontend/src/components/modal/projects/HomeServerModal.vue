
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Personal Homelab"
      logo="/images/server.png"
      logo-class="darker-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About Personal Homelab</h2>

      <p>
        My personal homelab runs on a Dell OptiPlex 7020 Mini Tower that I
        received from a friend at the beginning of 2024. Having no previous
        server administration experience outside of working with small cloud
        server instances for school projects, I decided to use the machine
        as an opportunity to learn how to build and manage my own home server.
      </p>

      <p>
        Originally, the project started as a way to host my own cloud storage
        provider as part of my efforts to de-Google. However, it quickly became
        my go-to machine for experimenting with self-hosted applications and
        other infrastructure projects. The server has been running 24/7 since
        April 2024 and has received several hardware upgrades, including
        additional cooling for external drives, an upgraded boot drive,
        additional DDR3 memory, a dedicated backup UPS, and expanded long-term
        storage.
      </p>

      <p>
        I currently use the server to host a variety of applications and
        services for myself and my household, including:
      </p>

      <ul>
        <li>
          <a href="https://nextcloud.com/" target="_blank" rel="noopener noreferrer">
            Nextcloud
          </a>
          <ul>
            <li>
              A self-hosted cloud storage solution that I use to keep files
              accessible within my own infrastructure rather than relying
              on Google or Apple as my primary storage provider.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://joplinapp.org/" target="_blank" rel="noopener noreferrer">
            Joplin
          </a>
          <ul>
            <li>
              A self-hosted note-taking application that keeps my notes
              organized and accessible in one place.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://librespeed.org/" target="_blank" rel="noopener noreferrer">
            LibreSpeed
          </a>
          <ul>
            <li>
              An in-house internet speed testing application that allows
              devices on my network to run speed tests through a locally
              hosted interface.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://github.com/dani-garcia/vaultwarden" target="_blank" rel="noopener noreferrer">
            Vaultwarden
          </a>
          <ul>
            <li>
              An unofficial, self-hosted alternative server implementation
              compatible with Bitwarden clients. I use it as my personal
              password manager to keep control of my password vault and
              its hosting environment.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://uptimekuma.org/" target="_blank" rel="noopener noreferrer">
            Uptime Kuma
          </a>
          <ul>
            <li>
              An uptime monitoring application that tracks the availability
              of services running on my server and other infrastructure,
              making it easy to identify when something goes offline.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://www.ispyconnect.com/" target="_blank" rel="noopener noreferrer">
            Agent DVR
          </a>
          <ul>
            <li>
              I originally hosted Agent DVR to monitor a cheap security
              camera that I purchased when my partner and I first got our dog.
              Because of security concerns with cheap connected cameras,
              I isolated the camera from the internet and restricted it to
              communication within my home network.
            </li>
            <li>
              To monitor our dog while working upstairs, I repurposed an old
              Raspberry Pi 3B+ with a touchscreen as a dedicated monitor.
              Agent DVR runs on the server and pulls in the camera's live feed,
              allowing me to view it from the touchscreen or remotely through
              a VPN connection to my home network.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://about.gitea.com/" target="_blank" rel="noopener noreferrer">
            Gitea
          </a>
          <ul>
            <li>
              My primary self-hosted version control platform, allowing me
              to maintain repositories for personal and in-house projects
              on my own infrastructure. I currently use it for smaller
              projects, including the iOS application for
              <a href="https://github.com/robertwood68/roommate-recipes" target="_blank" rel="noopener noreferrer">
                Temple
              </a>.
            </li>
            <li>
              I also configured Git LFS to allow my roommate to store and
              manage larger source files for a 2D Metroidvania game he is
              developing.
            </li>
          </ul>
        </li>

        <li>
          <a href="https://komo.do/" target="_blank" rel="noopener noreferrer">
            Komodo
          </a>
          <ul>
            <li>
              I use Komodo to manage and monitor the Docker containers
              running on the server, as well as oversee deployments for
              several custom projects delivered through GitHub Actions.
            </li>
            <li>
              It also provides visibility into hardware and system
              resources, including available storage, CPU usage, and
              memory consumption. I have configured Discord webhook
              notifications to alert me when issues occur with monitored
              services or hardware components.
            </li>
          </ul>
        </li>
      </ul>

      <p>
        In addition to these services, I host several personal projects
        directly on the server. These include web application and other tools that I develop and maintain myself.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        The homelab is built around Ubuntu Server and uses Docker to run
        and isolate the various applications hosted on the machine.
        Each application is managed through its own Docker Compose
        configuration, allowing services to be independently maintained,
        updated, and restarted without affecting the rest of the environment.
      </p>

      <p>
        I use Nginx Proxy Manager to handle reverse proxy configuration
        and route incoming requests to the appropriate services running
        on the server. This allows applications to run on their own
        internal ports while remaining accessible through their
        respective domain names.
      </p>

      <p>
        Storage is another important part of the setup. The server uses
        multiple drives for different purposes, including application data,
        backups, and personal files. This allows me to manage storage independently
        across the services hosted on the machine.
      </p>

      <p>
        For application deployments, I have configured GitHub Actions
        CI/CD workflows that build and publish Docker images for my
        projects. Once a new image is available, the server handles
        redeployment of the corresponding containers through Komodo
        and custom scripts running on the machine. This allows me to
        push code changes and have my applications updated without
        manually rebuilding and deploying each container.
      </p>

      <p>
        Building and maintaining this environment has given me
        hands-on experience with Linux server administration, Docker,
        container orchestration through Docker Compose, reverse proxies,
        networking, storage management, monitoring, and CI/CD
        automation. It also serves as the foundation for hosting and
        maintaining several of my other personal projects.
      </p>
    </section>
  </ProjectModal>
</template>

<style scoped>
ul {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.75;
}

ul ul {
  margin-top: 0.5rem;
  margin-bottom: 0.75rem;
}
</style>
