<script setup>
  // TODO Mouv'Enfants : header à construire d'après la maquette
  // (sur Nordique : UponHeader + MainHeader avec logo, menu et recherche)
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
  <header id="base-header">
    <SIWrapper tag="nav" justify-content="space-between">
      <SILink path="/" title="Mouv'Enfants" />
      <ul v-if="menus?.['primary-menu']?.length" class="menu">
        <li v-for="(item, i) in menus['primary-menu']" :key="i">
          <SILink
            :path="item.url"
            :title="item.title"
            :target="item.target || '_self'"
          />
        </li>
      </ul>
    </SIWrapper>
  </header>
</template>

<style scoped lang="scss">
  #base-header {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: var(--headerHeight);
    display: flex;
    align-items: center;
    background-color: var(--white-100);
    z-index: 101;
    .menu {
      display: flex;
      gap: 1.2rem;
    }
  }
</style>
