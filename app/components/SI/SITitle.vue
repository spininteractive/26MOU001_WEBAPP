<script setup>
  const props = defineProps({
    // Titre
    title: {
      type: [String, Number],
      required: true,
    },
    // Est-ce que c'est centré ?
    isCenter: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre principal ?
    h1: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre secondaire ?
    h2: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre tertiaire ?
    h3: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre quaternaire ?
    h4: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre quinquénaire ?
    h5: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un titre sénaire ?
    h6: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Couleur
    color: {
      type: String,
      required: false,
      default: null,
    },
    // Design
    design: {
      type: String,
      required: false,
      default: null,
    },
  })

  const { isCenter, design } = toRefs(props)

  /**
   * Défini le design
   * @type {ComputedRef<string>}
   * @private
   */
  const _design = computed(() => {
    return design.value || tag.value
  })

  /**
   * Défini la balise du titre
   * @type {ComputedRef<string>}
   */
  const tag = computed(() => {
    const tags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    return tags.find(tag => props[tag]) || 'p'
  })

  /**
   * Les classes du titre
   * @type {ComputedRef<[]>}
   */
  const classNames = computed(() => {
    return ['si-title', { 'text-center': isCenter.value }, _design.value]
  })
</script>

<template>
  <component :is="tag" v-si-color="color" v-thtml="title" :class="classNames" />
</template>

<style lang="scss">
  .si-title {
    width: 100%;
    &.text-center {
      text-align: center;
    }
  }
</style>
