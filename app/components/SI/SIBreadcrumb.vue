<script setup>
  defineProps({
    // Liste des liens
    items: {
      type: Array,
      required: true,
    },
    // Nom du lien
    itemLabel: {
      type: String,
      required: false,
      default: 'label',
    },
    // Url du lien
    itemPath: {
      type: String,
      required: false,
      default: 'path',
    },
    // Séparateur entre les liens
    separator: {
      type: String,
      required: false,
      default: '>',
    },
  })
</script>

<template>
  <ol
    v-if="items.length > 1"
    class="si-breadcrumb"
    itemscope
    itemtype="https://schema.org/BreadcrumbList"
  >
    <SIItemBreadcrumb
      v-for="(item, position) in items"
      :key="item[itemPath]"
      :path="item[itemPath]"
      :label="item[itemLabel]"
      :position="position"
      :is-disabled="position === items.length - 1"
      :separator="separator"
    />
  </ol>
</template>

<style scoped lang="scss">
  .si-breadcrumb {
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 3.5rem;
    font-size: 0.7rem;
    gap: 0.5rem 0;
  }
</style>
