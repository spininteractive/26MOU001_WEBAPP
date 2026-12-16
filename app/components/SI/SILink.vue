<script setup>
  import jsCore from '@spin-interactive/js-core'
  import NuxtLink from '#app/components/nuxt-link.js'

  const props = defineProps({
    // Balise du composant (a, p...)
    tag: {
      type: String,
      required: false,
      default: 'p',
    },
    // Url du lien
    path: {
      type: String,
      required: false,
      default: null,
    },
    // Titre du lien
    title: {
      type: String,
      required: false,
      default: null,
    },
    // Si c'est un NuxtLink, le nom du lien
    name: {
      type: String,
      required: false,
      default: null,
    },
    // Si c'est un NuxtLink, les paramètres du lien
    params: {
      type: Object,
      required: false,
      default: () => ({}),
    },
    // Est-ce qu'on force le composant à être le tag qu'on lui définit ?
    isPrevent: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Target du lien (_blank, _self, _parent...)
    target: {
      type: String,
      required: false,
      default: '_self',
    },
    // Fond de couleur
    backgroundColor: {
      type: String,
      required: false,
      default: null,
    },
    // Couleur du lien
    color: {
      type: String,
      required: false,
      default: null,
    },
    // Est-ce que c'est un bouton ?
    isBtn: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Est-ce que c'est un lien ?
    isLink: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Nom de l'icône
    icon: {
      type: String,
      required: false,
      default: null,
    },
    // La couleur de l'icône
    iconColor: {
      type: String,
      required: false,
      default: null,
    },
    // Est-ce que la position de l'icône est à gauche ?
    hasIconPositionLeft: {
      type: Boolean,
      required: false,
    },
    // La rotation de l'icône
    iconRotation: {
      type: Number,
      required: false,
      default: 0,
    },
    // La taille de l'icône
    iconSize: {
      type: String,
      required: false,
      default: 'm',
    },
    // Est-ce qu'on inverse le style ?
    isReversed: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Design du bouton
    design: {
      type: String,
      required: false,
      default: null,
    },
    // Est-ce que l'état est en mode survolé ?
    isHovered: {
      type: Boolean,
      required: false,
      default: null,
    },
    // Est-ce que l'état est en mode désactivé ?
    isDisabled: {
      type: Boolean,
      required: false,
      default: false,
    },
  })

  const {
    path,
    params,
    name,
    target,
    isDisabled,
    isPrevent,
    backgroundColor,
    design,
    isHovered,
    isReversed,
    isBtn,
    isLink,
    icon,
    tag,
    iconRotation,
    iconColor,
    hasIconPositionLeft,
    iconSize,
    title,
  } = toRefs(props)

  const { scrollTo } = jsCore

  /**
   * Normalise le chemin en le rendant relatif à la racine du site
   * @type {ComputedRef<string>}
   * @private
   */
  const _path = useSILinkPath(path)

  /**
   * On définit si le lien est externe
   * @type {ComputedRef<boolean|string|boolean>}
   */
  const isExternal = useSILinkExternal(_path, name)

  /**
   * Défini les paramètres du "to" dans le NuxtLink
   * @type {ComputedRef<null|{value: string}|*>}
   */
  const to = useSILinkTo(_path, name, isExternal, params)

  /**
   * Défini la target du lien
   * @type {ComputedRef<string>}
   * @private
   */
  const _target = target.value === null ? 'self' : target

  /**
   * Vérifie si le lien est une ancre
   * @type {ComputedRef<*>}
   */
  const isAnchor = useSILinkAnchor(to)

  /**
   * Vérifie si l'url du lien est contenu dans l'url dans la page
   * @type {ComputedRef<string|boolean>}
   */
  const isActive = useSILinkActive(to)

  /**
   * Vérifie si l'url du lien est exactement l'url de la page
   * @type {ComputedRef<string|boolean>}
   */
  const isExactActive = useSILinkExactActive(to)

  const classNames = computed(() => {
    return [
      'si-link',
      design.value,
      {
        // Le type du composant est forcement le tag souhaité
        'is-prevent': isPrevent.value,
        // L'état est en mode survole
        'is-hovered': isHovered.value,
        // Le style est inversé
        'is-reversed': isReversed.value,
        // L'état est en mode désactivé
        'is-disabled': isDisabled.value,
        // C'est un lien
        'is-link': !isBtn.value && isLink.value,
        // C'est un bouton
        'is-btn': isBtn.value && !isLink.value,
        // Il y a seulement l'icône d'affiché
        'only-icon': icon.value && !title.value,
        // La balise du composant est forcement le tag souhaité et l'url du lien est contenu dans l'url dans la page
        'nuxt-link-active': isPrevent.value && isActive.value,
        // La balise du composant est forcement le tag souhaité et l'url du lien est exactement l'url de la page
        'nuxt-link-exact-active': isPrevent.value && isExactActive.value,
      },
    ]
  })

  /**
   * Définit les attributs en commun peu importe la balise du composant
   * @type {object}
   */
  const commonAttribute = computed(() => {
    return { class: classNames.value }
  })

  /**
   * Les attributs qu'on passe à notre composant
   * @type {Ref<UnwrapRef<T>>}
   */
  const attributes = ref(commonAttribute.value)

  /**
   * La balise qu'est le composant
   * @type {Ref<UnwrapRef<String>>}
   */
  const typeComponent = ref(tag.value)

  /**
   * Défini la balise du composant et ses attributs
   */
  const defineComponent = () => {
    // Si le "to" a une valeur et qu'on ne force pas le type du composant
    if (to.value && !isPrevent.value) {
      // Le composant est un NuxtLink
      typeComponent.value = markRaw(NuxtLink)
      attributes.value = {
        ...commonAttribute.value,
        to: to.value,
        target: _target.value,
      }
      // Si c'est une ancre
      if (isAnchor.value) attributes.value = { ...attributes.value, event: '' }
    } else {
      attributes.value = { ...commonAttribute.value }
    }
  }

  /**
   * Permet de récupérer les attributs pour le SIIcon
   * @returns {{size: string, rotation: number, name: string}}
   */
  const getIconAttributes = () => ({
    name: icon.value,
    rotation: iconRotation.value,
    size: iconSize.value,
    color: iconColor.value,
  })

  /**
   * Au click, permet de scroller vers l'ancre voulue
   * @param {Event} e
   * @returns {boolean}
   */
  const onClick = e => {
    if (!isAnchor.value) return false
    const { hash } = to.value
    // Empêche le comportement par défaut du lien
    e.preventDefault()

    // Défilement à l'ancre
    scrollTo(hash, {
      toVar: {
        duration: 1,
      },
    })
  }

  // A chaque modification du "to" on redéfini le composant
  watch(
    () => to.value,
    () => {
      // Défini le composant
      defineComponent()
    },
    { immediate: true }
  )
</script>

<template>
  <component
    :is="typeComponent"
    v-bind="attributes"
    v-si-background-color="backgroundColor"
    @click.capture="onClick"
  >
    <SIIcon v-if="icon && hasIconPositionLeft" v-bind="getIconAttributes()" />
    <span v-if="title" v-si-color="color" class="si-link-title">
      {{ title }}
    </span>
    <slot />
    <SIIcon v-if="icon && !hasIconPositionLeft" v-bind="getIconAttributes()" />
  </component>
</template>

<style scoped lang="scss">
  .si-link {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    :deep(.si-icon) {
      display: flex;
      align-items: center;
      font-size: 1.2rem;
      width: 1.2rem;
      height: 1.2rem;
    }
    &.is-btn {
      @extend %btn;
      &.only-icon {
        align-items: center;
        justify-content: center;
        width: 1.2rem;
        height: 1.2em;
        font-size: 1.2rem;
        padding: 0;
        transition: all 0.6s var(--cubicBezier);
      }
      &:hover {
        cursor: pointer;
        @include parent-has-class('.b-beige-300') {
          background-color: var(--black-900);
          color: var(--white-300);
          border: 1px var(--white-300) solid;
        }
        @include parent-has-class('.b-white-300') {
          background-color: var(--black-900);
          color: var(--white-300);
          border: 1px var(--white-300) solid;
        }
        @include parent-has-class('.b-white-100') {
          background-color: var(--black-900);
          color: var(--white-300);
          border: 1px var(--white-300) solid;
        }
        @include parent-has-class('.b-black-900') {
          background-color: var(--white-300);
          color: var(--black-900);
          border: 1px var(--black-900) solid;
        }
      }
      &.is-disabled {
        background: var(--grey-300);
        border-color: var(--grey-300);
        color: var(--grey-500);
        pointer-events: none;
      }
    }
    &.is-link {
      font-weight: 700;
      font-size: 0.8rem;
      line-height: 1rem;
    }
  }
  a.si-link {
    cursor: pointer;
    &.is-link {
      @extend %underlineAnimated;
      &:hover,
      &.hover {
        @extend %underlineAnimatedHover;
      }
    }
  }
</style>
