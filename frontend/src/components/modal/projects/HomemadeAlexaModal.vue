<script setup>
import ProjectModal from '../ProjectModal.vue'

defineEmits(['close'])
</script>

<template>
  <ProjectModal
      title="Homemade Alexa"
      logo="/images/raspPi.jpg"
      logo-class="light-bg-project-image"
      @close="$emit('close')"
  >
    <section class="project-section">
      <h2>About Homemade Alexa</h2>

      <p>
        My "Homemade Alexa" runs on a Raspberry Pi 5 through Home Assistant. I originally
        set up Home Assistant to bring all of our home's IoT devices, which are restricted
        to a guest network, together in one place. This allows my roommates and me to
        control our smart devices through a single interface instead of relying on
        multiple applications.
      </p>

      <p>
        Before setting it up, my partner had spoken with me about concerns surrounding
        Amazon's Alexa devices and the collection and use of user data for AI model
        training. Because of this, we had stopped using our Alexas and kept them
        unplugged for several months. We had discussed building our own voice assistant
        eventually, but never found the time to pursue it.
      </p>

      <p>
        Once I had Home Assistant running on the Raspberry Pi, I decided it was a good
        opportunity to experiment with building one. Although its capabilities are
        somewhat limited by the Raspberry Pi's processing power, it can respond to
        wake-word activation, listen for voice commands, control smart devices
        throughout the home, add items to lists, and perform other basic tasks.
      </p>

      <p>
        This project was primarily a fun experiment, and although we do not use it
         often anymore, it remains connected and running whenever we want
        to use it.
      </p>
    </section>
  </ProjectModal>
</template>