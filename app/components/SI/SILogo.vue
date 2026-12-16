<script setup>
  const props = defineProps({
    // Source de l'image
    src: {
      type: String,
      required: true,
    },
    // Description du logo
    alt: {
      type: String,
      required: false,
      default: null,
    },
    // Est-ce qu'il y a le lien vers la page d'accueil ?
    hasPath: {
      type: Boolean,
      required: false,
      default: true,
    },
    // Est-ce que l'image se charge seulement lors de son apparition à l'écran ?
    hasLazy: {
      type: Boolean,
      required: false,
      default: false,
    },
  })

  const { hasPath } = toRefs(props)

  /**
   * Les attributs du lien
   * @type {ComputedRef<{}>}
   */
  const attrs = computed(() => {
    if (!hasPath.value) return {}
    return {
      path: '/',
    }
  })
</script>

<template>
  <SILink class="si-logo" v-bind="attrs">
    <SIImage
      :src="src"
      :alt="alt"
      :has-lazy="hasLazy"
      :is-use-nuxt-image="false"
    />
  </SILink>
</template>

<style scoped lang="scss">
  .si-logo {
    max-width: 10.2rem;
    flex-shrink: 0;
    width: 100%;
    height: fit-content;
    @media screen and (max-width: 1100px) {
      max-width: 9.25rem;
    }
    @media screen and (max-width: 400px) {
      max-width: 7.25rem;
    }
    img {
      object-fit: contain;
    }
  }
</style>
