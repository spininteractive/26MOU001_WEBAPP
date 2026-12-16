<script setup>
  defineProps({
    // Balise du composant (div, p...)
    tag: {
      type: String,
      default: 'div',
      required: false,
    },
    // Direction
    flexDirection: {
      type: String,
      default: null,
      required: false,
    },
    // Gestion de l'espace dans le wrapper
    justifyContent: {
      type: String,
      default: 'flex-start',
      required: false,
    },
    // Alignement
    alignItems: {
      type: String,
      default: 'center',
      required: false,
    },
    // Gestion des éléments flexibles
    flexWrap: {
      type: String,
      default: null,
      required: false,
    },
    // Ordre de la position du wrapper
    zIndex: {
      type: String,
      default: null,
      required: false,
    },
    // Gestion du dépassement du contenu
    overflow: {
      type: String,
      default: 'hidden',
      required: false,
    },
  })
</script>

<template>
  <component
    :is="tag"
    class="si-wrapper"
    :style="{
      flexDirection,
      alignItems,
      justifyContent,
      zIndex,
      flexWrap,
      overflow,
    }"
  >
    <slot />
  </component>
</template>

<style scoped lang="scss">
  .si-wrapper {
    display: flex;
    width: 100%;
    padding: var(--wrapperPaddingVertical) var(--wrapperPaddingHorizontal);
    margin: 0 auto;
    box-sizing: border-box;
    position: relative;
    max-width: var(--wrapper);
  }
</style>
