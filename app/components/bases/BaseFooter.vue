<script setup>
  // TODO Mouv'Enfants : footer à construire d'après la maquette
  // (sur Nordique : MainFooter + SubFooter)
  defineProps({
    menus: {
      type: [Object, Array],
      default: () => ({}),
    },
    content: {
      type: Object,
      default: () => ({}),
    },
  })
</script>

<template>
  <footer id="base-footer">
    <SIWrapper justify-content="space-between">
      <ul v-if="menus?.['footer-menu']?.length" class="menu">
        <li v-for="(item, i) in menus['footer-menu']" :key="i">
          <SILink
            :path="item.url"
            :title="item.title"
            :target="item.target || '_self'"
          />
        </li>
      </ul>
      <ul v-if="menus?.['subfooter-menu']?.length" class="menu">
        <li v-for="(item, i) in menus['subfooter-menu']" :key="i">
          <SILink
            :path="item.url"
            :title="item.title"
            :target="item.target || '_self'"
          />
        </li>
      </ul>
    </SIWrapper>
  </footer>
</template>

<style scoped lang="scss">
  #base-footer {
    min-height: var(--footerHeight);
    background-color: var(--black-900);
    color: var(--white-300);
    .menu {
      display: flex;
      gap: 1.2rem;
    }
  }
</style>
