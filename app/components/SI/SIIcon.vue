<script setup>
  const props = defineProps({
    // Nom
    name: {
      type: String,
      required: true,
    },
    // Balise
    tag: {
      type: String,
      required: false,
      default: 'span',
    },
    // Taille
    size: {
      type: String,
      required: false,
      default: null,
    },
    // Couleur
    color: {
      type: String,
      required: false,
      default: null,
    },
    // Rotation
    rotation: {
      type: Number,
      required: false,
      default: 0,
    },
  })

  const { name, tag, size, rotation } = toRefs(props)

  /**
   * Les classes de notre icône
   * @type {ComputedRef<[string,string,String]>}
   */
  const classNames = computed(() => [
    'si-icon',
    `icon-${name.value}`,
    size.value,
  ])

  /**
   * Le style de notre icône
   * @type {ComputedRef<{transform: string|undefined}>}
   */
  const style = computed(() => ({
    transform: rotation.value ? `rotate(${rotation.value}deg)` : undefined,
  }))
</script>

<template>
  <component :is="tag" v-si-color="color" :class="classNames" :style="style" />
</template>

<style scoped lang="scss">
  .si-icon {
    font-size: 0.9rem;
    font-family: var(--iconsFont), sans-serif;
    line-height: 1em;
    &.xxs {
      font-size: 0.6rem;
    }
    &.xs {
      font-size: 0.7rem;
    }
    &.s {
      font-size: 0.8rem;
    }
    &.m {
      font-size: 1rem;
    }
    &.l {
      font-size: 1rem;
    }
    &.lg {
      font-size: 1.1rem;
    }
    &.xl {
      font-size: 1.2rem;
    }
    &.xxl {
      font-size: 1.5rem;
    }
    &.xxxl {
      font-size: 1.7rem;
    }
  }
  .icon-store:before {
    content: '\e900';
  }
  .icon-feather:before {
    content: '\e901';
  }
  .icon-people:before {
    content: '\e902';
  }
  .icon-house:before {
    content: '\e903';
  }
  .icon-glass:before {
    content: '\e904';
  }
  .icon-curve:before {
    content: '\e905';
  }
  .icon-cross:before {
    content: '\e906';
  }
  .icon-export:before {
    content: '\e907';
  }
  .icon-glass-zoom:before {
    content: '\e908';
  }
  .icon-enveloppe:before {
    content: '\e909';
  }
  .icon-hanger:before {
    content: '\e90a';
  }
  .icon-burger:before {
    content: '\e90b';
  }
  .icon-arrow-small-up:before {
    content: '\e90c';
  }
  .icon-arrow-small-right:before {
    content: '\e90d';
  }
  .icon-arrow-small-left:before {
    content: '\e90e';
  }
  .icon-arrow-small-down:before {
    content: '\e90f';
  }
  .icon-arrow-right:before {
    content: '\e910';
  }
  .icon-arrow-left:before {
    content: '\e911';
  }
  .icon-material:before {
    content: '\e912';
  }
  .icon-phone:before {
    content: '\e913';
  }
  .icon-pins:before {
    content: '\e914';
  }
</style>
