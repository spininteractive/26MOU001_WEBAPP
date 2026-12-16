<script setup>
  defineProps({
    // Ordre de la position du calque
    zIndex: {
      type: Number,
      required: false,
      default: 0,
    },
    // Opacité
    opacity: {
      type: Number,
      required: false,
      default: 0.5,
    },
    // Fond de couleur
    backgroundColor: {
      type: String,
      required: false,
      default: 'black-900',
    },
  })
</script>

<template>
  <div
    v-si-background-color="backgroundColor"
    class="si-layer"
    :style="{ opacity, 'z-index': zIndex }"
  />
</template>

<style scoped lang="scss">
  .si-layer {
    display: flex;
    position: absolute;
    inset: 0;
  }
</style>
