
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Temple: Cookbook & Workout Tracker"
      logo="/images/temple.png"
      logo-link="https://github.com/robertwood68/roommate-recipes"
      logo-class="light-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About Temple</h2>

      <p>
        Temple began as a personal project during the summer of 2026. My partner and I
        regularly bulk-prepared meals, and over time, we started exchanging recipes
        with our roommates. However, those recipes were scattered across text
        messages, handwritten notes, and various websites, making them difficult
        to organize and access.
      </p>

      <p>
        I originally created Temple as a shared, in-house cookbook where my roommates
        and I could contribute recipes, automatically calculate nutritional
        information based on ingredients, and keep everything organized in one
        central location. The application was initially developed using
        <a href="https://kotlinlang.org/" target="_blank" rel="noopener noreferrer">Kotlin</a>
        and
        <a href="https://vuejs.org/" target="_blank" rel="noopener noreferrer">Vue.js</a>.
      </p>

      <p>
        As the project evolved, I decided to expand it beyond cooking by introducing
        a workout tracker. This addition was designed to allow my roommate Michael
        and me to record sets, repetitions, and weights for our exercises while
        working out during weekday mornings.
      </p>

      <p>
        After using the workout tracker for approximately a month, I realized that
        having it available as a native iOS application would be more practical.
        I subsequently began developing an iOS version using
        <a href="https://www.swift.org/" target="_blank" rel="noopener noreferrer">Swift</a>.
      </p>

      <p>
        The iOS application now has a working foundation for both the cookbook and
        workout tracker. I have successfully deployed it to my iPhone using
        <a href="https://github.com/xtool-org/xtool" target="_blank" rel="noopener noreferrer">xtool</a>.
        For now, it remains a personal project rather than a publicly distributed
        App Store application.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        Temple is a full-stack application built with Kotlin, Vue.js, and Docker.
        Its backend handles application logic, data management, and communication
        with the database, while the Vue.js frontend provides an interface for
        managing recipes, ingredients, nutritional information, and workout records.
      </p>

      <p>
        The cookbook allows multiple users to contribute and maintain shared recipes.
        Nutritional information is calculated using the ingredients associated
        with each recipe, helping users keep track of the meals they prepare.
      </p>

      <p>
        The workout tracker provides functionality for recording exercises, sets,
        repetitions, and weights. It was designed around quick, straightforward
        data entry so that workout information could be recorded without
        interrupting a training session.
      </p>

      <p>
        The application is containerized with Docker and hosted on my personal
        home server. This provides a self-managed deployment environment and
        allows the application to remain accessible to its intended users.
      </p>

      <p>
        In addition to the web application, I have been developing a companion
        iOS application using Swift. This introduces a native mobile experience
        for the cookbook and workout tracker while allowing me to explore
        development and deployment outside of the web ecosystem.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>

      <p>
        <a
            href="https://temple.bobgurt.net"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-window-desktop"></i>
          Visit the Application
        </a>
      </p>

      <p>
        <a
            href="https://github.com/robertwood68/roommate-recipes"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-github"></i>
          GitHub Repository for Web Application
        </a>
      </p>

      <p>
        <a
            href="https://gitea.bobgurt.net/b0bgurt/Temple-App"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-git"></i>
          Gitea Repository for iOS Application
        </a>
      </p>
    </section>
  </ProjectModal>
</template>