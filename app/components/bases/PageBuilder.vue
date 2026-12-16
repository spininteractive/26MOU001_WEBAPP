<script setup>
  defineOptions({ inheritAttrs: false })
  defineProps({
    items: {
      type: Array,
      required: true,
    },
    options: {
      type: Object,
      required: true,
    },
  })
</script>

<template>
  <component
    v-bind="$attrs"
    :is="item.acf_fc_layout"
    v-for="(item, i) in items"
    :id="`${item.acf_fc_layout}-${i}`"
    :key="i"
    :content="item"
    :options="options"
  />
</template>
