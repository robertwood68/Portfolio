<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="3D Top-Down Pac-Man"
      logo="/images/pacman.png"
      logo-class="light-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About the Project</h2>

      <p>
        3D Top-Down Pac-Man was my first project using Unreal Engine and my
        introduction to game development. At the time, a group of friends and I
        were planning to develop a game together using Unreal Engine. As a way to
        prepare for that project, I decided to recreate Pac-Man while learning
        the engine and getting my first hands-on experience with game design.
      </p>

      <p>
        I primarily used Unreal Engine's Blueprint system to familiarize myself
        with its development tools, gameplay systems, and overall workflow.
        After getting the game to a playable state, including implementing ghost
        AI that actively chases the player, I felt I had accomplished what I
        originally set out to learn.
      </p>

      <p>
        The project is currently on hold. Our group ultimately decided to use
        Godot for our upcoming game, and I have also become more interested in
        pursuing code-focused game development. I plan to revisit Pac-Man in
        the future, but for now, it served as a valuable introduction to Unreal
        Engine and the fundamentals of game development.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        Built in Unreal Engine 5.8, the project recreates the classic Pac-Man
        gameplay in a 3D, top-down environment. I used Blueprints to implement
        the primary gameplay systems, focusing on learning how Unreal Engine
        handles player input, character behavior, game logic, and AI.
      </p>

      <p>
        Some of the main features include:
      </p>

      <ul>
        <li>Player-controlled Pac-Man character with directional movement.</li>
        <li>Ghost characters with AI behavior that pursues the player.</li>
        <li>Grid-based maze layout and movement logic.</li>
        <li>Warp tunnels that allow characters to travel between opposite sides of the maze.</li>
        <li>Custom Blueprint functions and gameplay structures to organize game logic.</li>
      </ul>

      <p>
        The project gave me practical experience working with Unreal Engine's
        Blueprint visual scripting system and helped establish a foundation
        for approaching larger game development projects.
      </p>

      <p>
        Although development is currently paused, the project remains a
        reference point for my early experience with Unreal Engine and game
        development.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>

      <div class="project-links">
        <a
            href="https://gitea.bobgurt.net/b0bgurt/3D-PacMan"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-git"></i>
          Gitea Repository
        </a>
      </div>
    </section>
  </ProjectModal>
</template>