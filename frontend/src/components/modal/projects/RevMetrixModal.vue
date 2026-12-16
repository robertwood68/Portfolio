
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="RevMetrix"
      logo="/images/rm.png"
      logo-link="https://github.com/YCP-Rev-Metrix"
      logo-class="darker-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About RevMetrix</h2>

      <p>
        RevMetrix pioneers a fully integrated system for bowling analytics,
        introducing the groundbreaking SmartDot module and Ciclopes program,
        developed by Professor Hake and Dr. Babcock respectively. The SmartDot
        module provides internal monitoring of the bowling ball while the
        Ciclopes program provides an external view as it travels down the lane.
        Unlike existing solutions relying on cameras and mobile applications,
        RevMetrix stands out by combining the unique capabilities of the
        SmartDot module with sophisticated analytical tools. One key innovation
        is the integration of a SmartDot and visual simulation, designed to
        provide users with a clear visualization of the data and emulate the
        provided metrics. This offers bowlers, particularly professionals,
        aspiring professionals and coaches, a comprehensive tool for skill
        enhancement and data-driven insights. RevMetrix is a cutting-edge
        system tailored for bowling enthusiasts and coaches, encompassing the
        Smart Dot Sensor — a sophisticated device embedded within a bowling
        ball that communicates with a companion mobile application. This
        comprehensive solution will record critical rotational and positional
        metrics throughout a bowling ball's trajectory, delivering real-time
        insights to the user. The integrated Unity visualizer will serve the
        purpose of giving users a clear and intuitive representation of the
        data collected, while the SmartDot simulation will allow them to
        emulate and analyze different scenarios. The mobile application
        seamlessly interfaces with a cloud-hosted backend, facilitating
        in-depth analysis and permanent data storage. Beyond a tool for skill
        enhancement, RevMetrix will contribute to the bowling analytics
        landscape, making it an invaluable resource for researchers in the
        field of bowling or just anyone who enjoys bowling.
      </p>

      <p>
        If you are interested in learning more about the project and keeping
        track of future progress, I strongly suggest checking out the
        project's
        <a href="https://docs.revmetrix.io" target="_blank" rel="noopener noreferrer">
          Wiki
        </a>
        seen below and reading further on this page for other resources.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        RevMetrix has been introduced as the newest Capstone project in the
        computer science department at
        <a href="https://ycp.edu" target="_blank" rel="noopener noreferrer">
          York College of Pennsylvania
        </a>
        as of the Fall 2023 semester. The project will consist of a mobile
        application and a hardware module that are combined to record the
        statistics of a bowler's throws and provide feedback to the bowler.
        The mobile application will implement a newer version of Dr. David
        Babcock's "Ciclopes" program, and the hardware module is going to be
        an updated and improved version of Professor Donald Hake II's
        SmartDot Module. More on these two main components can be seen below:
      </p>

      <h3>Ciclopes</h3>
      <ul>
        <li>
          A software that tracks the path of a shot and visualizes the path
          for post-session analysis
        </li>
        <li>
          Calculates and returns statistics of a shot and the ball information
          for a frame
        </li>
      </ul>

      <h3>SmartDot Module</h3>
      <ul>
        <li>
          A small device that can be placed under the finger insert of a
          bowling ball
        </li>
        <li>
          Has a 3-axis accelerometer and an ambient light sensor to record
          data about the rotation of the ball as it travels down the lane
        </li>
        <li>
          Professor Hake's Master’s
          <a
              href="https://ycpcs.github.io/cs400-fall2023/projects/RevMetrix-Project/Hake-MEngESci-Masters-Thesis.pdf"
              target="_blank"
              rel="noopener noreferrer"
          >
            thesis
          </a>
          and
          <a
              href="https://ycpcs.github.io/cs400-fall2023/projects/RevMetrix-Project/Hake-MEngESci-Masters-Defense-Presentation.pdf"
              target="_blank"
              rel="noopener noreferrer"
          >
            presentation
          </a>
        </li>
      </ul>

      <p>
        Our project team has been tasked with designing a new application that
        combines the two separate projects of Professor Hake and Dr. Babcock.
        Those two projects are Professor Hake’s internal SmartDot sensor module
        and Dr. Babcock’s external video Ciclopes application. The end goal is
        an application that uses the combined technologies to create an
        application that every bowler can use to track their shot & record its
        metrics. The application will preserve the original features found in
        SmartDot and Ciclopes while adding additional features that Dr. Babcock
        and Professor Hake deem necessary.
      </p>

      <p>
        The general goal of this project is to create an application that
        bowlers can use to assess, analyze, and improve the mechanics of their
        approach, release, and accuracy, as well as collect, archive, and
        review their execution metrics from prior performances.
      </p>
    </section>

    <section class="project-section">
      <h2>RevMetrix Wiki</h2>

      <a
          class="project-resource-image"
          href="https://docs.revmetrix.io"
          target="_blank"
          rel="noopener noreferrer"
      >
        <img src="/images/wiki.png" alt="RevMetrix Wiki" />
      </a>
    </section>

    <section class="project-section">
      <h2>Project Resources and Links</h2>

      <ul>
        <li>
          <a href="https://docs.revmetrix.io" target="_blank" rel="noopener noreferrer">
            <i class="bi bi-window-desktop"></i>
            Visit the Documentation Wiki
          </a>
        </li>
        <li>
          <a
              href="https://ycpcs.github.io/cs400-fall2023/projects/RevMetrix-Project/index.html"
              target="_blank"
              rel="noopener noreferrer"
          >
            <i class="bi bi-book"></i>
            Fall 2023 Course Project Description
          </a>
        </li>
        <li>
          <a href="https://github.com/YCP-Rev-Metrix" target="_blank" rel="noopener noreferrer">
            <i class="bi bi-github"></i>
            GitHub Organization
          </a>
        </li>
        <li>
          <a
            href="https://drive.google.com/drive/folders/1Z_TtR7IVxIza5YR7sO4sxDVqkagdBix5?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="bi bi-google"></i>
            RevMetrix Google Drive
          </a>
        </li>
      </ul>
    </section>
  </ProjectModal>
</template>

<style scoped>
.project-resource-image {
  display: block;
  width: 100%;
  text-align: center;
}

.project-resource-image img {
  display: block;
  width: 100%;
  max-width: 700px;
  height: auto;
  margin: 0 auto;
  border-radius: var(--border-radius);
}
</style>
