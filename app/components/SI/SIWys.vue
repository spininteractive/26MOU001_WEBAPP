<script setup>
  import { ref, computed, onMounted } from 'vue'

  const props = defineProps({
    content: {
      type: String,
      required: true,
    },
  })

  const container = ref(null)

  // Always strip iframe src so SSR and client v-html are identical (prevents hydration mismatch).
  // After mount, restore real src directly in the DOM so iframes load with the correct origin.
  const renderedContent = computed(
    () =>
      props.content?.replace(/(<iframe\b[^>]*?)\ssrc=/gi, '$1 data-src=') ?? ''
  )

  onMounted(() => {
    if (!container.value) return
    container.value.querySelectorAll('iframe[data-src]').forEach(iframe => {
      iframe.setAttribute('src', iframe.getAttribute('data-src'))
      iframe.removeAttribute('data-src')
    })
  })
</script>

<template>
  <div ref="container" class="si-wys" v-html="renderedContent" />
</template>

<style lang="scss">
  .si-wys {
    box-sizing: border-box;
    font-weight: 400;
    * ~ * {
      margin: 0.8rem 0 0;
    }
    p,
    li {
      line-height: 1.2rem;
    }
    p:has(.aligncenter) {
      display: flex;
      justify-content: center;
    }
    em {
      font-style: italic;
    }
    a {
      font-weight: 700;
      line-height: 1rem;
      cursor: pointer;
      @extend %underlineAnimated;
      &:hover {
        @extend %underlineAnimatedHover;
      }

      &.is-btn {
        @extend %btn;
        display: initial;
        &::after {
          display: none;
        }
        &:hover {
          cursor: pointer;
          &.b-white-100 {
            background-color: var(--black-900);
            color: var(--white-300);
            border: 1px var(--white-300) solid;
          }
          &.b-black-900 {
            background-color: var(--white-300);
            color: var(--black-900);
            border: 1px var(--black-900) solid;
          }
        }
      }
    }
    ol {
      list-style: inside;
      li {
        list-style-type: decimal;
        margin-bottom: 0.25rem;
      }
    }
    ul {
      list-style: inside;
      li {
        list-style-type: disc;
        margin-bottom: 0.25rem;
      }
    }
    img {
      max-width: 100%;
      height: auto;
    }
  }
</style>
