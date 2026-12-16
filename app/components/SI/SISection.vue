<script setup>
  defineProps({
    // Fond de couleur
    backgroundColor: {
      type: String,
      required: false,
      default: null,
    },
    // Image
    image: {
      type: String,
      required: false,
      default: null,
    },
  })
</script>

<template>
  <section v-si-background-color="backgroundColor">
    <SIImage v-if="image" :src="image" is-background object-fit="contain" />
    <slot />
  </section>
</template>

<style scoped lang="scss">
  section {
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    z-index: 1;
  }
</style>
