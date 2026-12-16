
<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="BeatBuddy - Music Bot"
      logo="/images/BB.png"
      logo-link="https://beatbuddy.robertwood.dev"
      logo-class="darker-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About BeatBuddy</h2>

      <p>
        BeatBuddy is a
        <a href="https://www.discord.com/" target="_blank" rel="noopener noreferrer">
          Discord
        </a>
        bot application that provides music from different sources to the voice
        channel that a user is currently in. The bot takes text-commands from a
        user, such as "//play rick astley", and performs the corresponding action
        to the command given. The bot can play music that is requested by a user
        in the voice channel that the user is currently in, and everyone else in
        that voice channel is able to listen to the music simultaneously. BeatBuddy
        can play music from
        <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
        keywords and video links,
        <a href="https://www.spotify.com/" target="_blank" rel="noopener noreferrer">
          Spotify
        </a>
        links, and
        <a href="https://www.soundcloud.com/" target="_blank" rel="noopener noreferrer">
          SoundCloud
        </a>
        links, and it also has full playlist link support from each of these
        sources. Furthermore, the bot also has plenty of commands, ranging from
        "//help", which provides everything a user needs to know in order to use
        the bot, all the way to "//skipto (integer)", which skips to the song in
        the queue at the number given in the command. BeatBuddy is available to
        use anytime, anywhere thanks to it being hosted on a VPS. Though the bot
        is open for the public to use, there are still more enhancement updates
        being rolled out to improve the bot and add new commands. At this time,
        the bot is currently being used in 22 different servers across Discord.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Background</h2>

      <p>
        Originally, BeatBuddy was developed in December of 2021 as a locally
        hosted
        <a href="https://www.python.org/" target="_blank" rel="noopener noreferrer">
          Python
        </a>
        application with simple commands and only had support for YouTube links.
        However, in February of 2022, I enrolled in a software engineering class
        at York College of Pennsylvania in which I was required to complete an
        "individual project" throughout the semester. So, I decided to trash the
        Python code for the bot and teach myself how to program in
        <a href="https://nodejs.org/en/" target="_blank" rel="noopener noreferrer">
          Node.js
        </a>
        throughout the development process, and with the help of a few
        dependencies (
        <a href="https://discord.js.org/#/" target="_blank" rel="noopener noreferrer">
          Discord.js
        </a>,
        <a href="https://www.npmjs.com/package/ytdl-core" target="_blank" rel="noopener noreferrer">
          ytdl-core
        </a>,
        <a href="https://www.npmjs.com/package/soundcloud-scraper" target="_blank" rel="noopener noreferrer">
          soundcloud-scraper
        </a>,
        etc.), I developed the bot from scratch over the next month and a half.
        After having significantly improved the bot's abilities, I developed a
        website for it while simultaneously teaching myself how to utilize HTML,
        CSS, and JavaScript, which can be found at
        <a href="https://beatbuddy.robertwood.dev" target="_blank" rel="noopener noreferrer">
          beatbuddy.robertwood.dev
        </a>.
        Finally, I decided to deploy the code for the application to a VPS
        (Virtual Private Server) through
        <a href="https://www.vultr.com/" target="_blank" rel="noopener noreferrer">
          Vultr
        </a>
        in order to provide the bot with 24/7 uptime. Though I have finished the
        semester and made the bot fully functional, I have since added (and am
        still adding) new features and improvements periodically. To view the
        source code, simply go to the
        <a
            href="https://github.com/robertwood68/BeatBuddy_Music_Bot"
            target="_blank"
            rel="noopener noreferrer"
        >
          GitHub repository
        </a>.
      </p>
    </section>

    <section class="project-section">
      <h2>Project Links</h2>

      <p>
        <a
            href="https://beatbuddy.robertwood.dev"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-window-desktop"></i>
          Visit the Application
        </a>
      </p>

      <p>
        <a
            href="https://github.com/robertwood68/BeatBuddy_Music_Bot"
            target="_blank"
            rel="noopener noreferrer"
        >
          <i class="bi bi-github"></i>
          GitHub Repository
        </a>
      </p>
    </section>
  </ProjectModal>
</template>
