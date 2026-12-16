
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Jimmy's Pizzeria"
      logo="/images/jimmy.png"
      logo-link="https://github.com/robertwood68/JimmysPizzaria"
      logo-class="darker-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About Jimmy's Pizzeria</h2>

      <p>
        Jimmy's Pizzeria is a 2D, Flash-style game that I developed in Unity
        during York College's annual YCP Hacks hackathon in November 2024.
        With only two days to develop the project, the goal was not to create
        a fully polished game, but rather to establish a playable foundation
        while leaning into the humor behind the concept. A significant amount
        of online image editing went into creating the game's visuals, and I
        had no prior experience with game development or Unity before the
        event. By the time of the final presentation, however, the game loop
        was complete, and the game could be played from beginning to end.
        Jimmy's Pizzeria ultimately won the Hacker's Choice category, an award
        voted on by fellow participants rather than the judges.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        The idea behind Jimmy's Pizzeria came from conversations I had with
        one of my computer science professors at York College, James Moscola.
        We would often talk about different pizzas he made, including dough
        and sauce recipes. He eventually shared his pizza sauce recipe with
        me, which sparked my own interest in making homemade pizza.
      </p>

      <p>
        During the Fall 2024 semester, James broke his arm in a fall while
        changing a light bulb at home. Since he would be unable to make pizzas
        himself for a while, I came up with the idea of creating a simulator
        that would let him make pizzas without actually having to use his
        injured arm. When YCP Hacks arrived, I was looking for a project idea
        to enter into the competition, and the concept of Jimmy's Pizzeria
        quickly became the clear choice. The rest was history!
      </p>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>

      <p>
        <a
            href="https://github.com/robertwood68/JimmysPizzaria"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-github"></i>
          GitHub Repository
        </a>
      </p>

      <p>
        <a
            href="https://devpost.com/software/jimmy-s-pizzaria"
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
