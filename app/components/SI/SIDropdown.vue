<script setup>
  import { gsap } from 'gsap'
  import { useSIComputedGetterSetter } from '~/composables/use-s-i-computed-getter-setter.js'
  import { useMerge } from '~/composables/use-merge.js'

  const props = defineProps({
    // Titre
    title: {
      type: String,
      required: false,
      default: null,
    },
    // Est-ce que l'état est en mode ouvert ?
    isOpen: {
      type: Boolean,
      required: false,
      default: null,
    },
    // Nom de l'icône
    icon: {
      type: String,
      required: false,
      default: 'arrow-small-left',
    },
    // Balise du composant (div, p...)
    tag: {
      type: String,
      required: false,
      default: 'div',
    },
    // Paramètres pour la fonction to de gsap
    // https://gsap.com/docs/v3/GSAP/gsap.to()/#special-properties
    gsapToVars: {
      type: Object,
      required: false,
      default: () => {},
    },
  })

  /**
   * Définit les évènements qu'émet le composant
   * @type {EmitFn<(string)[]>}
   */
  const emits = defineEmits([
    'animation:complete',
    'click:header',
    'updated:isOpen',
  ])

  const { isOpen, gsapToVars } = toRefs(props)

  /**
   * Élement HTML contenant le contenu à afficher
   * @type {Ref<HTMLElement>}
   */
  const content = ref()

  /**
   * Est-ce que le dropdown est ouvert ou fermé ?
   * @type {WritableComputedRef<boolean>}
   * @private
   */
  const _isOpen = useSIComputedGetterSetter(isOpen)

  /**
   * Les classes de notre élément root
   * @type {ComputedRef<array>}
   */
  const classNames = computed(() => {
    return ['si-dropdown', { 'is-open': _isOpen.value }]
  })

  /**
   * Rotation du picto
   * @type {ComputedRef<number>}
   */
  const iconRotation = computed(() => {
    return _isOpen.value ? 90 : 270
  })

  /**
   * Permet de basculer l'ouverture et la fermeture du Dropdown
   */
  const toggleOpen = () => {
    _isOpen.value = !_isOpen.value
  }

  /**
   * Au click sur le header
   */
  const onClickHeader = () => {
    toggleOpen()
    emits('click:header', { value: _isOpen })
  }

  /**
   * Affiche le contenu ou non
   * @param {boolean} animated Est-ce qu'on anime ?
   */
  const displayContent = (animated = true) => {
    // On définit nos valeurs par défaut pour gsap
    const gsapToVarsDefault = {
      height: _isOpen.value ? 'auto' : 0,
      duration: animated ? 0.4 : 0,
      ease: 'cubic',
    }
    gsap.to(content.value, useMerge(gsapToVarsDefault, gsapToVars.value))
  }

  // Quand isOpen est trigger
  watch(_isOpen, () => {
    emits('updated:isOpen', { value: _isOpen })
    // On affiche le contenu ou non
    displayContent()
  })

  // Lorsque le contenu est chargé, on affiche le contenu si besoin
  onMounted(() => {
    displayContent(false)
  })
</script>

<template>
  <component :is="tag" :class="classNames">
    <div class="si-dropdown-header" @click="onClickHeader">
      <div class="si-dropdown-header-container">
        <slot name="headerBeforeTitle" />
        <SITitle
          v-if="title"
          h3
          class="si-dropdown-header-title"
          :title="title"
        />
        <slot name="headerAfterTitle" />
      </div>
      <SIIcon
        v-if="icon"
        class="si-dropdown-header-arrow"
        :name="icon"
        :rotation="iconRotation"
      />
      <slot v-else name="headerCaret" />
    </div>
    <div v-if="$slots.default" ref="content" class="si-dropdown-content">
      <div class="si-dropdown-content-container">
        <slot />
      </div>
    </div>
  </component>
</template>

<style scoped lang="scss">
  .si-dropdown {
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: var(--white-300);
    color: var(--black-900);
    padding: 0.4rem 1.2rem;
    box-sizing: border-box;
    .si-dropdown-header {
      display: flex;
      align-items: center;
      cursor: pointer;
      min-height: 2.4rem;
      .si-dropdown-header-container {
        display: flex;
        width: 95%;
        .si-dropdown-header-title {
          font-size: 1.2rem;
          font-weight: 500;
        }
      }
      .si-dropdown-header-arrow {
        margin-left: auto;
        transition: all 0.3s var(--cubicBezier);
        font-size: 1.2rem;
      }
    }
    .si-dropdown-content {
      display: flex;
      width: 100%;
      height: 0;
      overflow: hidden;
      .si-dropdown-content-container {
        display: flex;
        flex-direction: column;
        padding: 0.8rem 0;
        width: 100%;
      }
    }
  }
</style>
