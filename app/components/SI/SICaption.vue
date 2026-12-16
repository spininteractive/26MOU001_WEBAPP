<script setup>
  defineProps({
    // Texte
    text: {
      type: String,
      required: true,
    },
    // Balise du composant (div, p...)
    tag: {
      type: String,
      required: false,
      default: 'figcaption',
    },
  })
</script>

<template>
  <component :is="tag" class="si-caption">{{ text }}</component>
</template>

<style scoped lang="scss">
  .si-caption {
    position: absolute;
    left: 0.8rem;
    bottom: 1.2rem;
    color: var(--white-300);
  }
</style>
