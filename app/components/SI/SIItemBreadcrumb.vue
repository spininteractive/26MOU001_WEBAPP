<script setup>
  defineProps({
    // Lien
    path: {
      type: [String, Boolean],
      required: false,
      default: null,
    },
    // Nom
    label: {
      type: String,
      required: true,
    },
    // Position
    position: {
      type: Number,
      required: true,
    },
    // Est-ce que l'état est en mode désactivé ?
    isDisabled: {
      type: Boolean,
      required: true,
    },
    // Séparateur
    separator: {
      type: String,
      required: false,
      default: '>',
    },
  })
</script>

<template>
  <li
    class="si-item-breadcrumb"
    itemscope
    itemprop="itemListElement"
    itemtype="https://schema.org/ListItem"
  >
    <SILink
      :path="path"
      :is-disabled="isDisabled"
      :prevent="`${$route.path}/` === path"
      itemprop="item"
    >
      <span class="separator">{{ separator }}</span>
      <span itemprop="name" class="name">{{ label }}</span>
      <meta itemprop="position" :content="position.toString()" />
    </SILink>
  </li>
</template>

<style scoped lang="scss">
  .si-item-breadcrumb {
    display: flex;
    flex-direction: row;
    gap: 0;
    :deep(a.si-link) {
      .name {
        @extend %underlineAnimated;
        &::after {
          height: 1px;
        }
        &:hover,
        &.hover {
          @extend %underlineAnimatedHover;
        }
      }
    }
    .separator {
      margin-left: 0.2rem;
      font-weight: normal;
    }
    &:first-child {
      .si-link {
        .separator {
          display: none;
        }
      }
    }
  }
</style>
