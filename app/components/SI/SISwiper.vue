<script setup>
  import { ref, onMounted, watch, toRefs } from 'vue'

  import 'swiper/swiper-bundle.css'

  let Swiper
  let Navigation, Pagination, Scrollbar, Autoplay, FreeMode

  const props = defineProps({
    tag: {
      type: String,
      default: 'div',
    },
    tagWrapper: {
      type: String,
      default: 'ul',
    },
    swiperVars: {
      type: Object,
      default: () => ({}),
    },
  })

  const { swiperVars } = toRefs(props)

  const swiperSlides = ref(0)
  const swiperEl = ref()
  const prevEl = ref()
  const nextEl = ref()
  const paginationEl = ref()
  const scrollbarEl = ref()
  const swiper = ref(null)

  const swiperVarsDefault = {
    slidesPerView: 'auto',
    grabCursor: true,
    enabled: true,
  }

  onMounted(async () => {
    const module = await import('swiper')
    Swiper = module.Swiper || module.default

    const modules = await import('swiper/modules')
    Navigation = modules.Navigation
    Pagination = modules.Pagination
    Scrollbar = modules.Scrollbar
    Autoplay = modules.Autoplay
    FreeMode = modules.FreeMode

    initializeSwiper()
  })

  const initializeSwiper = () => {
    const modules = []
    const config = {
      ...swiperVarsDefault,
      ...unref(swiperVars),
    }

    // Navigation
    if (config.navigation?.enabled) {
      config.navigation = {
        prevEl: prevEl.value?.$el || prevEl.value,
        nextEl: nextEl.value?.$el || nextEl.value,
      }
      modules.push(Navigation)
    }

    // Pagination
    if (config.pagination?.enabled) {
      config.pagination = { el: paginationEl.value, clickable: true }
      modules.push(Pagination)
    }

    // Scrollbar
    if (config.scrollbar?.enabled) {
      config.scrollbar = { el: scrollbarEl.value }
      modules.push(Scrollbar)
    }

    // Modules supplémentaires
    if (config.autoplay) modules.push(Autoplay)
    if (config.freeMode) modules.push(FreeMode)

    config.modules = modules

    if (swiperEl.value) {
      swiper.value = new Swiper(swiperEl.value, config)
      swiperSlides.value = swiper.value.slides.length
    }
  }

  // Détruire Swiper
  const destroySwiper = () => {
    swiper.value?.destroy(true, true)
    swiper.value = null
  }

  // Réinitialiser Swiper
  const resetSwiper = () => {
    destroySwiper()
    initializeSwiper()
  }

  watch(swiperVars, resetSwiper, { deep: true })

  defineExpose({ swiper, destroy: destroySwiper, reset: resetSwiper })
</script>

<template>
  <client-only>
    <component :is="tag" ref="swiperEl" class="si-swiper swiper">
      <component :is="tagWrapper" class="swiper-wrapper">
        <slot />
      </component>

      <div class="si-swiper-controls">
        <template v-if="swiperVars.navigation?.enabled">
          <SILink
            v-show="swiperSlides > 1"
            ref="prevEl"
            class="si-swiper-prev"
            icon="arrow-left"
          />
        </template>
        <div
          v-if="swiperVars.pagination?.enabled"
          ref="paginationEl"
          class="si-swiper-pagination"
        />
        <div
          v-if="swiperVars.scrollbar?.enabled"
          ref="scrollbarEl"
          class="si-swiper-scrollbar"
        />

        <template v-if="swiperVars.navigation?.enabled">
          <SILink
            v-show="swiperSlides > 1"
            ref="nextEl"
            class="si-swiper-next"
            icon="arrow-right"
          />
        </template>
      </div>
    </component>
  </client-only>
</template>

<style scoped lang="scss">
  .si-swiper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    .si-swiper-controls {
      width: fit-content;
      gap: 0.8rem;
      margin-top: 1.2rem;
      display: flex;
      .si-swiper-prev,
      .si-swiper-next {
        transition: all 0.3s var(--cubicBezier);
        &:hover {
          cursor: pointer;
          transform: scale(1.2);
        }
      }
      .si-swiper-pagination {
        bottom: 1.8rem;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.8rem;
        :deep(.swiper-pagination-bullet) {
          width: 0.4rem;
          height: 0.4rem;
          background-color: transparent;
          border: 0.5px solid var(--black-700);
          transition: all 0.3s var(--cubicBezier);
          opacity: 1;
          .b-black-900 & {
            border-color: var(--white-100);
          }
          &:hover {
            cursor: pointer;
            transform: scale(1.2);
          }
          &.swiper-pagination-bullet-active {
            background-color: var(--black-700);
            .b-black-900 & {
              background-color: var(--white-100);
            }
            &:hover {
              cursor: initial;
              transform: scale(1);
            }
          }
        }
      }
    }
  }
</style>
