<script setup>
  const props = defineProps({
    // Source
    src: {
      type: [String, Boolean],
      required: false,
      default: null,
    },
    // Description
    alt: {
      type: String,
      required: false,
      default: null,
    },
    // Largeur
    width: {
      type: [String, Number],
      required: false,
      default: null,
    },
    // Hauteur
    height: {
      type: [String, Number],
      required: false,
      default: null,
    },
    // Placement de l'image par rapport à son conteneur
    objectFit: {
      type: String,
      required: false,
      default: 'cover',
    },
    // Liste des sources
    sources: {
      type: Array,
      required: false,
      default: null,
    },
    // Est-ce que l'image se charge seulement lors de son apparition à l'écran ?
    hasLazy: {
      type: Boolean,
      required: false,
      default: true,
    },
    // Est-ce qu'il est possible de déplacer l'image ?
    isDraggable: {
      type: Boolean,
      required: false,
      default: false,
    },
    // L'opacité du calque
    layerOpacity: {
      type: Number,
      required: false,
      default: 0,
    },
    // La couleur du calque
    layerBackgroundColor: {
      type: String,
      required: false,
      default: 'black-900',
    },
    // Est-ce que l'image est un fond ?
    isBackground: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce qu'on utilise NuxtImage ?
    isUseNuxtImage: {
      type: Boolean,
      required: false,
      default: true,
    },
    // Format
    format: {
      type: String,
      required: false,
      default: 'webp,svg',
    },
  })

  const {
    src,
    alt,
    width,
    height,
    hasLazy,
    isDraggable,
    isBackground,
    objectFit,
    format,
  } = toRefs(props)

  const defaultImg = '/img/default-img.webp'

  /**
   * Permet de retourner les attributs pour les images
   * @type {ComputedRef<{src: *, width: *, alt: *, loading: string|null, height: *}>}
   */
  const attrs = computed(() => ({
    src: src.value || defaultImg,
    alt: alt.value,
    width: width.value,
    height: height.value,
    draggable: isDraggable.value,
    loading: hasLazy.value ? 'lazy' : null,
    style: _style.value,
    format: format.value,
  }))

  /**
   * Les classes de l'image
   * @type {ComputedRef<[string,{background: Boolean}]>}
   */
  const classNames = computed(() => [
    'si-image',
    { background: isBackground.value },
  ])

  /**
   * Le style de l'image
   * @type {ComputedRef<{objectFit: *}>}
   * @private
   */
  const _style = computed(() => {
    return {
      objectFit: objectFit.value,
    }
  })
</script>

<template>
  <figure :class="classNames">
    <SILayer :opacity="layerOpacity" :background-color="layerBackgroundColor" />
    <picture v-if="sources">
      <source
        v-for="(source, i) in sources"
        :key="`image-source-${i}`"
        :media="source.media"
        :srcset="source.srcset"
        :type="source.type"
      />
      <NuxtImg v-if="isUseNuxtImage" v-bind="attrs" :format="format" />
      <img v-else v-bind="attrs" />
    </picture>

    <NuxtImg v-else-if="isUseNuxtImage" v-bind="attrs" :format="format" />
    <img v-else v-bind="attrs" />

    <slot />
  </figure>
</template>

<style scoped lang="scss">
  .si-image {
    display: flex;
    position: relative;
    overflow: hidden;
    width: 100%;
    &.background {
      position: absolute;
      inset: 0;
      z-index: -1;
    }
    picture {
      display: flex;
      width: 100%;
    }
    img,
    :deep(img) {
      max-width: 100%;
      max-height: 100%;
      width: 100%;
      height: auto;
    }
    .si-layer {
      pointer-events: none;
    }
  }
</style>
