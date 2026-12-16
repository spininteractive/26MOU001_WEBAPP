<template>
  <main class="si-main">
    <slot />
  </main>
</template>

<style scoped lang="scss">
  .si-main {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    min-height: calc(100vh - var(--headerHeight) - var(--footerHeight));
    box-sizing: border-box;
    position: relative;
    margin-top: var(--headerHeight);
    overflow: hidden;
    &:has(.hero-home-page) {
      --headerHeight: 0rem;
    }
    &:has(#upon-header) {
      --headerHeight: calc(var(--headerHeight) + var(--uponHeaderHeight));
      &:has(.hero-home-page) {
        --headerHeight: --uponHeaderHeight;
      }
    }
  }
</style>
